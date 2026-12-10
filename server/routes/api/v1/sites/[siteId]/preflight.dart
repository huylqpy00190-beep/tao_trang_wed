import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/preflight_checker.dart';
import '../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String siteId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }
  if (!hasPermission(context, 'site.manage') &&
      !hasPermission(context, 'content.publish')) {
    return errorResponse(
      'forbidden',
      'site.manage or content.publish permission required',
      403,
    );
  }

  final claims = authClaims(context)!;
  final tenant = UuidValue.fromString(claims['tid'] as String);
  final site = SiteResolver.tryUuid(siteId);
  if (site == null) {
    return errorResponse('invalid_input', 'siteId không hợp lệ.', 400);
  }

  final db = context.read<Connection>();
  final report = await PreflightChecker.inspectSite(
    db,
    tenant: tenant,
    site: site,
  );
  if (report == null) {
    return errorResponse('not_found', 'Không tìm thấy website.', 404);
  }

  return jsonResponse({'preflight': report.toJson()});
}
