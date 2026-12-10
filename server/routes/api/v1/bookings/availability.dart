import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/booking_config_helper.dart';
import '../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }

  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: params['siteId'],
  );
  final config = BookingConfigHelper.parse(site.settings);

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
      'siteId': site.id,
      'date': dateYmd,
      'isWorkingDay': false,
      'durationMinutes': durationMinutes,
      'maxConcurrentBookings': config.maxConcurrentBookings,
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
      'tenant': tenant,
      'site': site.uuid,
      'windowStart': windowStart,
      'windowEnd': windowEnd,
    },
  );

  final existingIntervals = activeBookings.map((row) {
    final col = row.toColumnMap();
    final s = (col['starts_at'] as DateTime).toUtc();
    final e = (col['ends_at'] as DateTime).toUtc();
    return (startsAt: s, endsAt: e);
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
    final remaining =
        (config.maxConcurrentBookings - bookedCount).clamp(0, config.maxConcurrentBookings);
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
    'siteId': site.id,
    'date': dateYmd,
    'isWorkingDay': true,
    'durationMinutes': durationMinutes,
    'maxConcurrentBookings': config.maxConcurrentBookings,
    'slots': slotsJson,
  });
}
