import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String pageId) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }
  final error = await requireAuth(context);
  if (error != null) return error;
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final body = await readJson(context);
  final versionId = stringValue(body?['versionId']);
  final versionUuid = SiteResolver.tryUuid(versionId);
  final pageUuid = SiteResolver.tryUuid(pageId);
  if (versionUuid == null || pageUuid == null) {
    return errorResponse('invalid_input', 'versionId và pageId hợp lệ là bắt buộc', 400);
  }

  final tenant = UuidValue.fromString(tenantId);
  try {
    final result = await context.read<Connection>().runTx((tx) async {
      final source = await tx.execute(
        Sql.named('''
          SELECT version_number, document, schema_version
          FROM page_versions
          WHERE id = @version AND tenant_id = @tenant AND page_id = @page
        '''),
        parameters: {
          'version': versionUuid,
          'tenant': tenant,
          'page': pageUuid,
        },
      );
      if (source.isEmpty) throw const _VersionMissing();
      final sourceCol = source.first.toColumnMap();
      final sourceVerNum = (sourceCol['version_number'] as num?)?.toInt() ?? 1;
      final sourceDoc = SiteResolver.decodeMap(sourceCol['document']);
      final sourceMeta = SiteResolver.decodeMap(sourceDoc['_versionMeta']);
      final sourceLabel =
          stringValue(sourceMeta['name']) ?? 'v#$sourceVerNum';

      final pageRows = await tx.execute(
        Sql.named('''
          SELECT site_id::text, title, slug, status, is_home, sort_order
          FROM pages
          WHERE id = @page AND tenant_id = @tenant
          FOR UPDATE
        '''),
        parameters: {'page': pageUuid, 'tenant': tenant},
      );
      if (pageRows.isEmpty) throw const _VersionMissing();
      final pageCol = pageRows.first.toColumnMap();
      final siteId = pageCol['site_id'].toString();

      final restoredDoc = Map<String, dynamic>.from(sourceDoc)
        ..['id'] = pageId
        ..['tenantId'] = tenantId
        ..['siteId'] = siteId
        ..['title'] = pageCol['title']
        ..['slug'] = pageCol['slug']
        ..['status'] = pageCol['status']
        ..['isHome'] = pageCol['is_home']
        ..['sortOrder'] = pageCol['sort_order']
        ..['_versionMeta'] = <String, dynamic>{
          'name': 'Khôi phục từ $sourceLabel',
          'note': 'Khôi phục phiên bản #$sourceVerNum vào bản nháp',
          'isNamed': true,
          'restoredFromVersion': sourceVerNum,
        };

      final latest = await tx.execute(
        Sql.named('''
          SELECT COALESCE(max(version_number), 0) AS version
          FROM page_versions
          WHERE page_id = @page AND tenant_id = @tenant
        '''),
        parameters: {'page': pageUuid, 'tenant': tenant},
      );
      final next =
          ((latest.first.toColumnMap()['version'] as num?)?.toInt() ?? 0) + 1;

      final restoredSeo = SiteResolver.decodeMap(restoredDoc['seo']);

      await tx.execute(
        Sql.named('''
          INSERT INTO page_versions(
            tenant_id, site_id, page_id, version_number, state,
            schema_version, document, created_by
          )
          VALUES (
            @tenant, @site, @page, @version, 'draft',
            @schema, @document::jsonb, @user
          )
        '''),
        parameters: {
          'tenant': tenant,
          'site': UuidValue.fromString(siteId),
          'page': pageUuid,
          'version': next,
          'schema': sourceCol['schema_version'],
          'document': jsonEncode(restoredDoc),
          'user': UuidValue.fromString(claims['sub'] as String),
        },
      );

      await tx.execute(
        Sql.named('''
          UPDATE pages
          SET seo = CASE WHEN @hasSeo::boolean THEN @seo::jsonb ELSE seo END,
              updated_at = now()
          WHERE id = @page AND tenant_id = @tenant
        '''),
        parameters: {
          'page': pageUuid,
          'tenant': tenant,
          'hasSeo': restoredSeo.isNotEmpty,
          'seo': jsonEncode(restoredSeo),
        },
      );

      return next;
    });
    return jsonResponse({'restored': true, 'versionNumber': result});
  } on _VersionMissing {
    return errorResponse(
      'not_found',
      'Không tìm thấy trang hoặc phiên bản cần khôi phục.',
      404,
    );
  }
}

class _VersionMissing implements Exception {
  const _VersionMissing();
}
