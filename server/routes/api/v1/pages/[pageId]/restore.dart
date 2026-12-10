import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';

Future<Response> onRequest(RequestContext context, String pageId) async {
  if (context.request.method != HttpMethod.post)
    return errorResponse('method_not_allowed', 'POST required', 405);
  final error = await requireAuth(context);
  if (error != null) return error;
  if (!hasPermission(context, 'site.manage'))
    return errorResponse('forbidden', 'site.manage permission required', 403);
  final tenantId = authClaims(context)!['tid'] as String;
  final versionId = stringValue((await readJson(context))?['versionId']);
  if (versionId == null)
    return errorResponse('invalid_input', 'versionId required', 400);
  final tenant = UuidValue.fromString(tenantId);
  final page = UuidValue.fromString(pageId);
  try {
    final result = await context.read<Connection>().runTx((tx) async {
      final source = await tx.execute(
          Sql.named(
              'SELECT document,schema_version FROM page_versions WHERE id=@version AND tenant_id=@tenant AND page_id=@page'),
          parameters: {
            'version': UuidValue.fromString(versionId),
            'tenant': tenant,
            'page': page
          });
      if (source.isEmpty) throw const _VersionMissing();
      final pageRows = await tx.execute(
          Sql.named(
              'SELECT site_id::text FROM pages WHERE id=@page AND tenant_id=@tenant FOR UPDATE'),
          parameters: {'page': page, 'tenant': tenant});
      if (pageRows.isEmpty) throw const _VersionMissing();
      final siteId = pageRows.first.toColumnMap()['site_id'].toString();
      final sourceDocument = source.first.toColumnMap()['document'];
      final restoredDocument = sourceDocument is String
          ? jsonDecode(sourceDocument)
          : sourceDocument;
      final latest = await tx.execute(
          Sql.named(
              'SELECT COALESCE(max(version_number),0) AS version FROM page_versions WHERE page_id=@page AND tenant_id=@tenant'),
          parameters: {'page': page, 'tenant': tenant});
      final next = (latest.first.toColumnMap()['version'] as int) + 1;
      await tx.execute(
          Sql.named(
              "INSERT INTO page_versions(tenant_id,site_id,page_id,version_number,state,schema_version,document,created_by) VALUES(@tenant,@site,@page,@version,'draft',@schema,@document::jsonb,@user)"),
          parameters: {
            'tenant': tenant,
            'site': UuidValue.fromString(siteId),
            'page': page,
            'version': next,
            'schema': source.first.toColumnMap()['schema_version'],
            'document': jsonEncode(restoredDocument),
            'user': UuidValue.fromString(authClaims(context)!['sub'] as String),
          });
      return next;
    });
    return jsonResponse({'restored': true, 'versionNumber': result});
  } on _VersionMissing {
    return errorResponse(
        'not_found', 'Page or version not found for this tenant', 404);
  }
}

class _VersionMissing implements Exception {
  const _VersionMissing();
}
