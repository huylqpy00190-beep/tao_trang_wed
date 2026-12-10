import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../../core/http.dart';
import '../../../../../../services/booking_config_helper.dart';
import '../../../../../../services/public_site_lookup.dart';
import '../../../../../../services/site_resolver.dart';

const _uuid = Uuid();

Future<Response> onRequest(RequestContext context, String siteSlug) async {
  final db = context.read<Connection>();
  final site = await PublicSiteLookup.resolveBySlug(db, siteSlug);
  if (site == null) {
    return errorResponse(
      'site_not_published',
      'Website chưa được xuất bản.',
      404,
    );
  }

  final config = BookingConfigHelper.parse(site.allSettings);

  // GET -> Return booking services config + slot availability for requested date
  if (context.request.method == HttpMethod.get) {
    final params = context.request.uri.queryParameters;
    final nowLocal = DateTime.now()
        .toUtc()
        .add(Duration(minutes: config.timezoneOffsetMinutes));
    final fallbackDate =
        '${nowLocal.year.toString().padLeft(4, '0')}-${nowLocal.month.toString().padLeft(2, '0')}-${nowLocal.day.toString().padLeft(2, '0')}';
    final dateYmd = stringValue(params['date']) ?? fallbackDate;
    if (!RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(dateYmd)) {
      return errorResponse(
        'invalid_date',
        'Định dạng ngày cần theo chuẩn YYYY-MM-DD.',
        400,
      );
    }

    final serviceName = stringValue(params['serviceName']);
    final durationMinutes = BookingConfigHelper.resolveDurationMinutes(
      config,
      serviceName,
    );
    final candidateSlots = BookingConfigHelper.generateSlotsForDate(
      config: config,
      dateYmd: dateYmd,
      durationMinutes: durationMinutes,
    );

    if (candidateSlots.isEmpty) {
      return jsonResponse({
        'siteId': site.siteId,
        'date': dateYmd,
        'isWorkingDay': false,
        'durationMinutes': durationMinutes,
        'config': config.toJson(),
        'slots': const <Map<String, dynamic>>[],
      });
    }

    final windowStart = candidateSlots.first.startsAtUtc;
    final windowEnd = candidateSlots.last.endsAtUtc;

    final activeBookings = await db.execute(
      Sql.named('''
        SELECT starts_at, ends_at
        FROM bookings
        WHERE tenant_id = @tenant
          AND site_id = @site
          AND status IN ('pending', 'confirmed')
          AND starts_at < @windowEnd
          AND ends_at > @windowStart
      '''),
      parameters: {
        'tenant': site.tenantUuid,
        'site': site.siteUuid,
        'windowStart': windowStart,
        'windowEnd': windowEnd,
      },
    );

    final existingIntervals = activeBookings.map((row) {
      final col = row.toColumnMap();
      return (
        startsAt: (col['starts_at'] as DateTime).toUtc(),
        endsAt: (col['ends_at'] as DateTime).toUtc(),
      );
    }).toList();

    final nowUtc = DateTime.now().toUtc();
    final slotsJson = candidateSlots.map((slot) {
      var bookedCount = 0;
      for (final b in existingIntervals) {
        if (b.startsAt.isBefore(slot.endsAtUtc) &&
            b.endsAt.isAfter(slot.startsAtUtc)) {
          bookedCount++;
        }
      }
      final remaining = (config.maxConcurrentBookings - bookedCount).clamp(
        0,
        config.maxConcurrentBookings,
      );
      final isPast = slot.startsAtUtc.isBefore(nowUtc);

      return <String, dynamic>{
        'startsAt': slot.startsAtUtc.toIso8601String(),
        'endsAt': slot.endsAtUtc.toIso8601String(),
        'label': slot.label,
        'bookedCount': bookedCount,
        'remainingCapacity': remaining,
        'isPast': isPast,
        'available': remaining > 0 && !isPast,
      };
    }).toList();

    return jsonResponse({
      'siteId': site.siteId,
      'date': dateYmd,
      'isWorkingDay': true,
      'durationMinutes': durationMinutes,
      'config': config.toJson(),
      'slots': slotsJson,
    });
  }

  // POST -> Book an appointment / table slot with anti-double-booking transaction lock
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }

  final body = await readJson(context);
  final serviceName = stringValue(body?['serviceName']) ??
      (config.services.isNotEmpty
          ? config.services.first['name'].toString()
          : 'Đặt lịch tư vấn');
  final startsAtRaw = stringValue(body?['startsAt']);
  final parsedStart =
      startsAtRaw == null ? null : DateTime.tryParse(startsAtRaw)?.toUtc();
  if (parsedStart == null) {
    return errorResponse(
      'invalid_input',
      'Vui lòng chọn ngày và khung giờ đặt lịch hợp lệ.',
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
  final phone =
      stringValue(customerMap['phone']) ?? stringValue(body?['phone']);
  final email =
      stringValue(customerMap['email']) ?? stringValue(body?['email']);
  final partySize =
      ((customerMap['partySize'] ?? body?['partySize']) as num?)?.toInt();
  final notes = body?['notes']?.toString().trim() ?? '';

  if (fullName.isEmpty) {
    return errorResponse(
      'invalid_input',
      'Vui lòng nhập họ và tên người đặt lịch.',
      400,
    );
  }
  if ((phone == null || phone.isEmpty) && (email == null || email.isEmpty)) {
    return errorResponse(
      'invalid_input',
      'Vui lòng nhập số điện thoại hoặc email để xác nhận lịch hẹn.',
      400,
    );
  }

  late Map<String, dynamic> createdBooking;

  try {
    await db.runTx((tx) async {
      // Lock parent site row to serialize concurrent bookings even when slot has 0 existing rows
      await tx.execute(
        Sql.named('''
          SELECT id FROM sites
          WHERE tenant_id = @tenant AND id = @site
          FOR UPDATE
        '''),
        parameters: {'tenant': site.tenantUuid, 'site': site.siteUuid},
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
          'tenant': site.tenantUuid,
          'site': site.siteUuid,
          'startsAt': parsedStart,
          'endsAt': parsedEnd,
        },
      );

      if (overlapping.length >= config.maxConcurrentBookings) {
        throw const _PublicBookingConflictException(
          'slot_unavailable',
          'Khung giờ này vừa kín chỗ. Vui lòng chọn khung giờ khác.',
          409,
        );
      }

      final upsertedCustomer = await SiteResolver.upsertCustomer(
        tx,
        tenant: site.tenantUuid,
        site: site.siteUuid,
        fullName: fullName,
        email: email,
        phone: phone,
        notes: notes,
      );

      final snapshot = <String, dynamic>{
        ...upsertedCustomer.snapshot,
        if (partySize != null && partySize > 0) 'partySize': partySize,
        'source': 'public_website',
      };

      final bookingId = _uuid.v4();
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
          'id': UuidValue.fromString(bookingId),
          'tenant': site.tenantUuid,
          'site': site.siteUuid,
          'customer': UuidValue.fromString(upsertedCustomer.customerId),
          'serviceName': serviceName,
          'startsAt': parsedStart,
          'endsAt': parsedEnd,
          'notes': notes,
          'snapshot': jsonEncode(snapshot),
        },
      );

      createdBooking = <String, dynamic>{
        'id': bookingId,
        'siteId': site.siteId,
        'serviceName': serviceName,
        'startsAt': parsedStart.toIso8601String(),
        'endsAt': parsedEnd.toIso8601String(),
        'status': 'pending',
        'notes': notes,
        'customer': snapshot,
        'createdAt': DateTime.now().toUtc().toIso8601String(),
      };
    });
  } on _PublicBookingConflictException catch (err) {
    return errorResponse(err.code, err.message, err.statusCode);
  }

  return jsonResponse({'booking': createdBooking}, statusCode: 201);
}

class _PublicBookingConflictException implements Exception {
  const _PublicBookingConflictException(
    this.code,
    this.message,
    this.statusCode,
  );

  final String code;
  final String message;
  final int statusCode;
}
