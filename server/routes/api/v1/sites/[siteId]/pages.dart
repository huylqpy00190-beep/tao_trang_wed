import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';

Future<Response> onRequest(RequestContext context, String siteId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final db = context.read<Connection>();
  final tenant = UuidValue.fromString(tenantId);
  final site = UuidValue.fromString(siteId);

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT p.id::text,p.title,p.slug,p.status,p.is_home,p.sort_order,
          v.version_number,v.document
        FROM pages p
        LEFT JOIN LATERAL (
          SELECT version_number,document FROM page_versions
          WHERE tenant_id=p.tenant_id AND page_id=p.id AND state='draft'
          ORDER BY version_number DESC LIMIT 1
        ) v ON true
        WHERE p.tenant_id=@tenant AND p.site_id=@site
        ORDER BY p.sort_order,p.created_at
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );
    return jsonResponse(
        {'pages': rows.map((row) => row.toColumnMap()).toList()});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }
  final body = await readJson(context);
  final title = stringValue(body?['title']);
  final slug = stringValue(body?['slug']);
  final pageType = stringValue(body?['pageType']) ?? 'blank';
  const allowedPageTypes = {'intro', 'home', 'shop', 'booking', 'blank'};
  if (title == null || slug == null || !allowedPageTypes.contains(pageType)) {
    return errorResponse(
        'invalid_input', 'Page title and slug are required', 400);
  }
  final pageId = const Uuid().v4();
  final sections =
      body?['sections'] is List ? body!['sections'] as List : const [];
  final document = <String, dynamic>{
    'id': pageId,
    'tenantId': tenantId,
    'siteId': siteId,
    'title': title,
    'slug': slug,
    'status': 'draft',
    'isHome': false,
    'sortOrder': 0,
    'schemaVersion': 1,
    'sections': sections,
    'seo': <String, dynamic>{},
    'settings': <String, dynamic>{
      'extra': <String, dynamic>{'pageType': pageType, 'studioMode': 'classic'},
    },
  };
  try {
    await db.runTx((tx) async {
      final siteExists = await tx.execute(
        Sql.named('SELECT 1 FROM sites WHERE id=@site AND tenant_id=@tenant'),
        parameters: {'site': site, 'tenant': tenant},
      );
      if (siteExists.isEmpty) throw const _SiteNotFound();
      await tx.execute(
        Sql.named(
            "INSERT INTO pages(id,tenant_id,site_id,title,slug,status,sort_order) VALUES(@id,@tenant,@site,@title,@slug,'draft',COALESCE((SELECT max(sort_order)+1 FROM pages WHERE tenant_id=@tenant AND site_id=@site),0))"),
        parameters: {
          'id': UuidValue.fromString(pageId),
          'tenant': tenant,
          'site': site,
          'title': title,
          'slug': slug,
        },
      );
      await tx.execute(
        Sql.named(
            "INSERT INTO page_versions(tenant_id,site_id,page_id,version_number,state,schema_version,document) VALUES(@tenant,@site,@page,1,'draft',1,@document::jsonb)"),
        parameters: {
          'tenant': tenant,
          'site': site,
          'page': UuidValue.fromString(pageId),
          'document': jsonEncode(document),
        },
      );
    });
  } on _SiteNotFound {
    return errorResponse('not_found', 'Site is not in this tenant', 404);
  } on Object {
    return errorResponse(
        'page_create_failed', 'Page slug may already exist', 409);
  }
  return jsonResponse({'page': document, 'versionNumber': 1}, statusCode: 201);
}

class _SiteNotFound implements Exception {
  const _SiteNotFound();
}
