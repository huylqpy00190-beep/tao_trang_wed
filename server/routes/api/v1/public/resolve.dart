import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../core/http.dart';
import '../../../../services/public_site_lookup.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }

  final params = context.request.uri.queryParameters;
  final siteSlug = stringValue(params['siteSlug']);
  final pageSlug = stringValue(params['pageSlug']);
  final host = stringValue(params['host']) ??
      context.request.headers['x-site-host'] ??
      context.request.headers['x-forwarded-host'] ??
      context.request.headers['host'];

  final db = context.read<Connection>();
  final site = await PublicSiteLookup.resolveByHostOrSlug(
    db,
    host: host,
    siteSlug: siteSlug,
  );
  if (site == null) {
    return errorResponse(
      'site_not_published',
      'Website chưa được xuất bản hoặc tên miền không tồn tại.',
      404,
    );
  }

  final payload = await PublicSiteLookup.buildPublicPagePayload(
    db,
    site: site,
    requestedPageSlug: pageSlug,
  );
  if (payload == null) {
    return errorResponse(
      'page_not_found',
      'Trang yêu cầu không tồn tại trên phiên bản đã xuất bản.',
      404,
    );
  }

  return jsonResponse(payload);
}
