import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/booking_config_helper.dart';
import '../../../../services/site_resolver.dart';
import '../bookings.dart' show allowedBookingStatuses, normalizeBookingRow;

Future<Response> onRequest(RequestContext context, String bookingId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final bookingUuid = SiteResolver.tryUuid(bookingId);
  if (bookingUuid == null) {
    return errorResponse('invalid_id', 'bookingId không hợp lệ.', 400);
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'PUT required', 405);
  }
  if (!hasPermission(context, 'booking.manage')) {
    return errorResponse(
      'forbidden',
      'booking.manage permission required',
      403,
    );
  }

  final db = context.read<Connection>();
  final body = await readJson(context);
  final nextStatus = stringValue(body?['status']);
  if (nextStatus != null && !allowedBookingStatuses.contains(nextStatus)) {
    return errorResponse(
      'invalid_status',
      'Trạng thái lịch hẹn không hợp lệ.',
      400,
    );
  }

  String? conflictMessage;
  var found = true;

  await db.runTx((tx) async {
    final rows = await tx.execute(
      Sql.named('''
        SELECT id::text, site_id::text, starts_at, ends_at, status, notes
        FROM bookings
        WHERE tenant_id = @tenant AND id = @id
        LIMIT 1
        FOR UPDATE
      '''),
      parameters: {'tenant': tenant, 'id': bookingUuid},
    );
    if (rows.isEmpty) {
      found = false;
      return;
    }

    final col = rows.first.toColumnMap();
    final siteIdStr = col['site_id'].toString();
    final siteUuid = UuidValue.fromString(siteIdStr);
    final prevStatus = col['status']?.toString() ?? 'pending';
    final targetStatus = nextStatus ?? prevStatus;
    final targetNotes = body?.containsKey('notes') == true
        ? (body?['notes']?.toString().trim() ?? '')
        : (col['notes']?.toString() ?? '');

    final wasInactive = prevStatus == 'cancelled' || prevStatus == 'no_show';
    final willBeActive =
        targetStatus == 'pending' || targetStatus == 'confirmed';

    if (wasInactive && willBeActive) {
      final site = await SiteResolver.resolve(
        tx,
        tenantId: tenantId,
        requestedSiteId: siteIdStr,
      );
      final config = BookingConfigHelper.parse(site.settings);
      final startsAt = (col['starts_at'] as DateTime).toUtc();
      final endsAt = (col['ends_at'] as DateTime).toUtc();

      final overlapping = await tx.execute(
        Sql.named('''
          SELECT id::text
          FROM bookings
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND id <> @id
            AND status IN ('pending', 'confirmed')
            AND starts_at < @endsAt
            AND ends_at > @startsAt
          FOR UPDATE
        '''),
        parameters: {
          'tenant': tenant,
          'site': siteUuid,
          'id': bookingUuid,
          'startsAt': startsAt,
          'endsAt': endsAt,
        },
      );
      if (overlapping.length >= config.maxConcurrentBookings) {
        conflictMessage =
            'Khung giờ này đã có lịch hẹn khác chiếm chỗ, không thể khôi phục.';
        return;
      }
    }

    await tx.execute(
      Sql.named('''
        UPDATE bookings
        SET status = @status,
            notes = @notes
        WHERE tenant_id = @tenant AND id = @id
      '''),
      parameters: {
        'tenant': tenant,
        'id': bookingUuid,
        'status': targetStatus,
        'notes': targetNotes,
      },
    );
  });

  if (!found) {
    return errorResponse('not_found', 'Không tìm thấy lịch hẹn.', 404);
  }
  if (conflictMessage != null) {
    return errorResponse('slot_unavailable', conflictMessage!, 409);
  }

  final updated = await db.execute(
    Sql.named('''
      SELECT id::text, site_id::text, customer_id::text, service_name,
             starts_at, ends_at, status, notes, customer_snapshot, created_at
      FROM bookings
      WHERE tenant_id = @tenant AND id = @id
      LIMIT 1
    '''),
    parameters: {'tenant': tenant, 'id': bookingUuid},
  );
  return jsonResponse({'booking': normalizeBookingRow(updated.first)});
}
