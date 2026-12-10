import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/booking_config_helper.dart';
import '../../../services/site_resolver.dart';

const _uuid = Uuid();
const allowedBookingStatuses = {
  'pending',
  'confirmed',
  'completed',
  'cancelled',
  'no_show',
};

class _BookingConflictException implements Exception {
  const _BookingConflictException(this.code, this.message, this.statusCode);
  final String code;
  final String message;
  final int statusCode;
}

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  if (context.request.method == HttpMethod.get) {
    if (!hasPermission(context, 'booking.manage')) {
      return errorResponse(
        'forbidden',
        'booking.manage permission required',
        403,
      );
    }
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: params['siteId'],
    );
    final config = BookingConfigHelper.parse(site.settings);
    final status = stringValue(params['status']);
    final query = stringValue(params['q']);
    final dateYmd = stringValue(params['date']);
    final limit = (int.tryParse(params['limit'] ?? '') ?? 100).clamp(1, 300);

    final filterStatus = status != null &&
        status != 'all' &&
        allowedBookingStatuses.contains(status);

    DateTime? dateStartUtc;
    DateTime? dateEndUtc;
    if (dateYmd != null && RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(dateYmd)) {
      final parts = dateYmd.split('-');
      final y = int.tryParse(parts[0]);
      final m = int.tryParse(parts[1]);
      final d = int.tryParse(parts[2]);
      if (y != null && m != null && d != null) {
        final offset = Duration(minutes: config.timezoneOffsetMinutes);
        dateStartUtc = DateTime.utc(y, m, d).subtract(offset);
        dateEndUtc = dateStartUtc.add(const Duration(days: 1));
      }
    }

    final rows = await db.execute(
      Sql.named('''
        SELECT id::text,
               site_id::text,
               customer_id::text,
               service_name,
               starts_at,
               ends_at,
               status,
               notes,
               customer_snapshot,
               created_at
        FROM bookings
        WHERE tenant_id = @tenant
          AND site_id = @site
          AND (@filterStatus::boolean = false OR status = @status)
          AND (
            @filterDate::boolean = false
            OR (starts_at >= @dateStart AND starts_at < @dateEnd)
          )
          AND (
            @filterQuery::boolean = false
            OR service_name ILIKE @pattern
            OR COALESCE(customer_snapshot->>'fullName', '') ILIKE @pattern
            OR COALESCE(customer_snapshot->>'phone', '') ILIKE @pattern
            OR COALESCE(customer_snapshot->>'email', '') ILIKE @pattern
          )
        ORDER BY starts_at DESC, created_at DESC
        LIMIT @limit
      '''),
      parameters: {
        'tenant': tenant,
        'site': site.uuid,
        'filterStatus': filterStatus,
        'status': status ?? '',
        'filterDate': dateStartUtc != null && dateEndUtc != null,
        'dateStart': dateStartUtc ?? DateTime.utc(1970),
        'dateEnd': dateEndUtc ?? DateTime.utc(2100),
        'filterQuery': query != null,
        'pattern': '%${query ?? ''}%',
        'limit': limit,
      },
    );

    final countRows = await db.execute(
      Sql.named('''
        SELECT status, COUNT(*)::int AS cnt
        FROM bookings
        WHERE tenant_id = @tenant AND site_id = @site
        GROUP BY status
      '''),
      parameters: {'tenant': tenant, 'site': site.uuid},
    );

    final countsByStatus = <String, int>{
      'pending': 0,
      'confirmed': 0,
      'completed': 0,
      'cancelled': 0,
      'no_show': 0,
    };
    for (final cRow in countRows) {
      final col = cRow.toColumnMap();
      final s = col['status']?.toString() ?? '';
      final c = (col['cnt'] as num?)?.toInt() ?? 0;
      if (countsByStatus.containsKey(s)) {
        countsByStatus[s] = c;
      }
    }

    return jsonResponse({
      'siteId': site.id,
      'pendingCount': countsByStatus['pending'] ?? 0,
      'countsByStatus': countsByStatus,
      'bookings': rows.map(normalizeBookingRow).toList(),
    });
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'booking.manage') &&
      !hasPermission(context, 'site.manage')) {
    return errorResponse(
      'forbidden',
      'booking.manage permission required',
      403,
    );
  }

  final body = await readJson(context);
  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: stringValue(body?['siteId']) ?? params['siteId'],
  );
  final config = BookingConfigHelper.parse(site.settings);

  final serviceName = stringValue(body?['serviceName']) ??
      (config.services.isNotEmpty
          ? config.services.first['name'].toString()
          : 'Tư vấn');
  final startsAtRaw = stringValue(body?['startsAt']);
  final parsedStart =
      startsAtRaw == null ? null : DateTime.tryParse(startsAtRaw)?.toUtc();
  if (parsedStart == null) {
    return errorResponse(
      'invalid_input',
      'Thời gian bắt đầu (startsAt) không hợp lệ.',
      400,
    );
  }

  final durationMins = BookingConfigHelper.resolveDurationMinutes(
    config,
    serviceName,
  );
  final endsAtRaw = stringValue(body?['endsAt']);
  final parsedEnd = endsAtRaw != null
      ? DateTime.tryParse(endsAtRaw)?.toUtc()
      : parsedStart.add(Duration(minutes: durationMins));
  if (parsedEnd == null || !parsedEnd.isAfter(parsedStart)) {
    return errorResponse(
      'invalid_input',
      'Thời gian kết thúc phải lớn hơn thời gian bắt đầu.',
      400,
    );
  }

  final windowError = BookingConfigHelper.validateBookingWindow(
    config: config,
    startsAtUtc: parsedStart,
    endsAtUtc: parsedEnd,
    enforceFuture: true,
  );
  if (windowError != null) {
    return errorResponse('invalid_booking_window', windowError, 400);
  }

  final customerMap = SiteResolver.decodeMap(body?['customer']);
  final fullName =
      stringValue(customerMap['fullName']) ??
      stringValue(body?['fullName']) ??
      '';
  if (fullName.isEmpty) {
    return errorResponse(
      'invalid_input',
      'Vui lòng nhập họ tên khách đặt lịch.',
      400,
    );
  }
  final email = stringValue(customerMap['email']) ?? stringValue(body?['email']);
  final phone = stringValue(customerMap['phone']) ?? stringValue(body?['phone']);
  final partySize =
      ((customerMap['partySize'] ?? body?['partySize']) as num?)?.toInt();
  final notes = body?['notes']?.toString().trim() ?? '';

  late String createdBookingId;

  try {
    await db.runTx((tx) async {
      // Lock parent site row so empty-slot concurrent inserts are strictly serialized
      await tx.execute(
        Sql.named('''
          SELECT id FROM sites
          WHERE tenant_id = @tenant AND id = @site
          FOR UPDATE
        '''),
        parameters: {'tenant': tenant, 'site': site.uuid},
      );

      final overlapping = await tx.execute(
        Sql.named('''
          SELECT id::text
          FROM bookings
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND status IN ('pending', 'confirmed')
            AND starts_at < @endsAt
            AND ends_at > @startsAt
          FOR UPDATE
        '''),
        parameters: {
          'tenant': tenant,
          'site': site.uuid,
          'startsAt': parsedStart,
          'endsAt': parsedEnd,
        },
      );

      if (overlapping.length >= config.maxConcurrentBookings) {
        throw const _BookingConflictException(
          'slot_unavailable',
          'Khung giờ này đã kín lịch hẹn. Vui lòng chọn khung giờ khác.',
          409,
        );
      }

      final upsertedCustomer = await SiteResolver.upsertCustomer(
        tx,
        tenant: tenant,
        site: site.uuid,
        fullName: fullName,
        email: email,
        phone: phone,
        notes: notes,
      );

      final snapshot = <String, dynamic>{
        ...upsertedCustomer.snapshot,
        if (partySize != null && partySize > 0) 'partySize': partySize,
      };

      createdBookingId = _uuid.v4();
      await tx.execute(
        Sql.named('''
          INSERT INTO bookings(
            id, tenant_id, site_id, customer_id, service_name,
            starts_at, ends_at, status, notes, customer_snapshot
          )
          VALUES (
            @id, @tenant, @site, @customer, @serviceName,
            @startsAt, @endsAt, 'pending', @notes, @snapshot::jsonb
          )
        '''),
        parameters: {
          'id': UuidValue.fromString(createdBookingId),
          'tenant': tenant,
          'site': site.uuid,
          'customer': UuidValue.fromString(upsertedCustomer.customerId),
          'serviceName': serviceName,
          'startsAt': parsedStart,
          'endsAt': parsedEnd,
          'notes': notes,
          'snapshot': jsonEncode(snapshot),
        },
      );
    });
  } on _BookingConflictException catch (err) {
    return errorResponse(err.code, err.message, err.statusCode);
  }

  final createdRows = await db.execute(
    Sql.named('''
      SELECT id::text, site_id::text, customer_id::text, service_name,
             starts_at, ends_at, status, notes, customer_snapshot, created_at
      FROM bookings
      WHERE id = @id AND tenant_id = @tenant
      LIMIT 1
    '''),
    parameters: {
      'id': UuidValue.fromString(createdBookingId),
      'tenant': tenant,
    },
  );

  return jsonResponse(
    {'siteId': site.id, 'booking': normalizeBookingRow(createdRows.first)},
    statusCode: 201,
  );
}

Map<String, dynamic> normalizeBookingRow(ResultRow row) {
  final col = row.toColumnMap();
  final snapshot = SiteResolver.decodeMap(col['customer_snapshot']);
  return <String, dynamic>{
    'id': col['id']?.toString() ?? '',
    'siteId': col['site_id']?.toString() ?? '',
    'customerId': col['customer_id']?.toString(),
    'serviceName': col['service_name']?.toString() ?? '',
    'startsAt': SiteResolver.isoOrNull(col['starts_at']),
    'endsAt': SiteResolver.isoOrNull(col['ends_at']),
    'status': col['status']?.toString() ?? 'pending',
    'notes': col['notes']?.toString() ?? '',
    'partySize': (snapshot['partySize'] as num?)?.toInt(),
    'customer': <String, dynamic>{
      'fullName': snapshot['fullName']?.toString() ?? 'Khách đặt lịch',
      'email': snapshot['email']?.toString() ?? '',
      'phone': snapshot['phone']?.toString() ?? '',
    },
    'createdAt': SiteResolver.isoOrNull(col['created_at']),
  };
}
