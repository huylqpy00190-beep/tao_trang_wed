import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String pageId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final pageUuid = SiteResolver.tryUuid(pageId);
  if (pageUuid == null) {
    return errorResponse('invalid_id', 'pageId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT id::text, site_id::text, title, slug, status, is_home, sort_order, seo, updated_at
        FROM pages
        WHERE id = @page AND tenant_id = @tenant
        LIMIT 1
      '''),
      parameters: {'page': pageUuid, 'tenant': tenant},
    );
    if (rows.isEmpty) {
      return errorResponse('not_found', 'Không tìm thấy trang.', 404);
    }
    final col = rows.first.toColumnMap();
    return jsonResponse({
      'pageMeta': {
        'id': col['id'].toString(),
        'siteId': col['site_id'].toString(),
        'title': col['title']?.toString() ?? '',
        'slug': col['slug']?.toString() ?? '',
        'status': col['status']?.toString() ?? 'draft',
        'isHome': col['is_home'] == true,
        'sortOrder': (col['sort_order'] as num?)?.toInt() ?? 0,
        'seo': SiteResolver.decodeMap(col['seo']),
        'updatedAt': SiteResolver.isoOrNull(col['updated_at']),
      },
    });
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'GET or PUT required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final body = await readJson(context);
  if (body == null) {
    return errorResponse('invalid_input', 'Dữ liệu JSON không hợp lệ.', 400);
  }

  try {
    final updatedMeta = await db.runTx((tx) async {
      final rows = await tx.execute(
        Sql.named('''
          SELECT id::text, site_id::text, title, slug, status, is_home, sort_order, seo
          FROM pages
          WHERE id = @page AND tenant_id = @tenant
          FOR UPDATE
        '''),
        parameters: {'page': pageUuid, 'tenant': tenant},
      );
      if (rows.isEmpty) throw const _MetaException('not_found', 'Không tìm thấy trang.', 404);
      final col = rows.first.toColumnMap();
      final siteUuid = UuidValue.fromString(col['site_id'].toString());

      final nextTitle = stringValue(body['title']) ?? col['title'].toString();
      final nextIsHome = (body.containsKey('isHome'))
          ? (body['isHome'] == true)
          : (col['is_home'] == true);

      String nextSlug;
      if (body.containsKey('slug')) {
        final rawSlug = body['slug']?.toString().trim().toLowerCase() ?? '';
        nextSlug = rawSlug.startsWith('/') ? rawSlug.substring(1) : rawSlug;
      } else {
        nextSlug = col['slug']?.toString() ?? '';
      }

      if (!nextIsHome && nextSlug.isEmpty) {
        nextSlug = SiteResolver.slugify(nextTitle);
      }
      if (nextSlug.isNotEmpty &&
          !RegExp(r'^[a-z0-9]+(?:-[a-z0-9]+)*$').hasMatch(nextSlug)) {
        throw const _MetaException(
          'invalid_slug',
          'Slug chỉ được chứa chữ thường a-z, số 0-9 và dấu gạch ngang (-).',
          400,
        );
      }

      final slugConflict = await tx.execute(
        Sql.named('''
          SELECT 1
          FROM pages
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND id <> @page
            AND slug = @slug
          LIMIT 1
        '''),
        parameters: {
          'tenant': tenant,
          'site': siteUuid,
          'page': pageUuid,
          'slug': nextSlug,
        },
      );
      if (slugConflict.isNotEmpty) {
        throw _MetaException(
          'slug_conflict',
          'Đường dẫn "/$nextSlug" đã được sử dụng bởi một trang khác trong website.',
          409,
        );
      }

      if (nextIsHome && col['is_home'] != true) {
        await tx.execute(
          Sql.named('''
            UPDATE pages
            SET is_home = false,
                slug = CASE
                  WHEN slug = '' THEN 'trang-' || substr(id::text, 1, 6)
                  ELSE slug
                END,
                updated_at = now()
            WHERE tenant_id = @tenant
              AND site_id = @site
              AND id <> @page
              AND is_home = true
          '''),
          parameters: {'tenant': tenant, 'site': siteUuid, 'page': pageUuid},
        );
      }

      final prevSeo = SiteResolver.decodeMap(col['seo']);
      final incomingSeo = SiteResolver.decodeMap(body['seo']);
      final nextSeo = <String, dynamic>{
        ...prevSeo,
        if (incomingSeo.containsKey('title'))
          'title': incomingSeo['title']?.toString().trim(),
        if (incomingSeo.containsKey('description'))
          'description': incomingSeo['description']?.toString().trim(),
        if (incomingSeo.containsKey('canonicalUrl'))
          'canonicalUrl': incomingSeo['canonicalUrl']?.toString().trim(),
        if (incomingSeo.containsKey('ogImage'))
          'ogImage': incomingSeo['ogImage']?.toString().trim(),
        if (incomingSeo.containsKey('noIndex'))
          'noIndex': incomingSeo['noIndex'] == true,
        if (incomingSeo['keywords'] is List)
          'keywords': (incomingSeo['keywords'] as List<dynamic>)
              .map((e) => e.toString().trim())
              .where((e) => e.isNotEmpty)
              .toList(),
      };

      await tx.execute(
        Sql.named('''
          UPDATE pages
          SET title = @title,
              slug = @slug,
              is_home = @isHome,
              seo = @seo::jsonb,
              updated_at = now()
          WHERE id = @page AND tenant_id = @tenant
        '''),
        parameters: {
          'page': pageUuid,
          'tenant': tenant,
          'title': nextTitle,
          'slug': nextSlug,
          'isHome': nextIsHome,
          'seo': jsonEncode(nextSeo),
        },
      );

      final draftRows = await tx.execute(
        Sql.named('''
          SELECT id, document
          FROM page_versions
          WHERE tenant_id = @tenant AND page_id = @page AND state = 'draft'
          ORDER BY version_number DESC
          LIMIT 1
          FOR UPDATE
        '''),
        parameters: {'tenant': tenant, 'page': pageUuid},
      );
      if (draftRows.isNotEmpty) {
        final dCol = draftRows.first.toColumnMap();
        final doc = SiteResolver.decodeMap(dCol['document'])
          ..['title'] = nextTitle
          ..['slug'] = nextSlug
          ..['isHome'] = nextIsHome
          ..['seo'] = nextSeo;
        await tx.execute(
          Sql.named('''
            UPDATE page_versions
            SET document = @doc::jsonb
            WHERE id = @id AND tenant_id = @tenant
          '''),
          parameters: {
            'id': dCol['id'],
            'tenant': tenant,
            'doc': jsonEncode(doc),
          },
        );
      }

      return <String, dynamic>{
        'id': pageId,
        'siteId': col['site_id'].toString(),
        'title': nextTitle,
        'slug': nextSlug,
        'isHome': nextIsHome,
        'seo': nextSeo,
      };
    });

    return jsonResponse({'saved': true, 'pageMeta': updatedMeta});
  } on _MetaException catch (err) {
    return errorResponse(err.code, err.message, err.statusCode);
  }
}

class _MetaException implements Exception {
  const _MetaException(this.code, this.message, this.statusCode);
  final String code;
  final String message;
  final int statusCode;
}
