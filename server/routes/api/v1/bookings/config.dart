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
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  if (context.request.method == HttpMethod.get) {
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: params['siteId'],
    );
    final config = BookingConfigHelper.parse(site.settings);
    return jsonResponse({'siteId': site.id, 'config': config.toJson()});
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'GET or PUT required', 405);
  }
  if (!hasPermission(context, 'booking.manage')) {
    return errorResponse(
      'forbidden',
      'booking.manage permission required',
      403,
    );
  }

  final body = await readJson(context);
  if (body == null) {
    return errorResponse('invalid_input', 'Dữ liệu cấu hình không hợp lệ.', 400);
  }

  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: stringValue(body['siteId']) ?? params['siteId'],
  );

  final candidatePayload = body['config'] is Map
      ? SiteResolver.decodeMap(body['config'])
      : body;
  final normalized = BookingConfigHelper.parse(
    <String, dynamic>{'bookingConfig': candidatePayload},
  );

  await SiteResolver.patchSettingsKey(
    db,
    tenant: tenant,
    site: site.uuid,
    key: 'bookingConfig',
    value: normalized.toJson(),
  );

  return jsonResponse({'siteId': site.id, 'config': normalized.toJson()});
}
