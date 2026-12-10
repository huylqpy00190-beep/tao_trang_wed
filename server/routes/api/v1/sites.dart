import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT id::text,name,slug,status,environment,created_at,updated_at
        FROM sites WHERE tenant_id=@tenant AND status <> 'archived'
        ORDER BY updated_at DESC
      '''),
      parameters: {'tenant': UuidValue.fromString(tenantId)},
    );
    return jsonResponse(
        {'sites': rows.map((row) => row.toColumnMap()).toList()});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }
  final body = await readJson(context);
  final name = stringValue(body?['name']);
  final slug = stringValue(body?['slug']);
  if (name == null || slug == null || !_validSlug(slug)) {
    return errorResponse(
        'invalid_input', 'A name and URL-safe slug are required', 400);
  }

  final siteId = const Uuid().v4();
  final pageId = const Uuid().v4();
  final tenant = UuidValue.fromString(tenantId);
  try {
    await db.runTx((tx) async {
      await tx.execute(
        Sql.named(
            "INSERT INTO sites(id,tenant_id,name,slug,status,environment) VALUES(@id,@tenant,@name,@slug,'draft','production')"),
        parameters: {
          'id': UuidValue.fromString(siteId),
          'tenant': tenant,
          'name': name,
          'slug': slug,
        },
      );
      final document = {
        'id': pageId,
        'tenantId': tenantId,
        'siteId': siteId,
        'title': 'Home',
        'slug': '',
        'status': 'draft',
        'isHome': true,
        'sortOrder': 0,
        'schemaVersion': 1,
        'sections': <Map<String, dynamic>>[],
        'seo': <String, dynamic>{},
        'settings': <String, dynamic>{},
      };
      await tx.execute(
        Sql.named(
            "INSERT INTO pages(id,tenant_id,site_id,title,slug,status,is_home) VALUES(@id,@tenant,@site,'Home','','draft',true)"),
        parameters: {
          'id': UuidValue.fromString(pageId),
          'tenant': tenant,
          'site': UuidValue.fromString(siteId),
        },
      );
      await tx.execute(
        Sql.named(
            "INSERT INTO page_versions(tenant_id,site_id,page_id,version_number,state,schema_version,document) VALUES(@tenant,@site,@page,1,'draft',1,@document::jsonb)"),
        parameters: {
          'tenant': tenant,
          'site': UuidValue.fromString(siteId),
          'page': UuidValue.fromString(pageId),
          'document': jsonEncode(document),
        },
      );
    });
  } on Object {
    return errorResponse('site_create_failed',
        'Could not create site; its slug may already be in use', 409);
  }
  return jsonResponse(
      {'id': siteId, 'name': name, 'slug': slug, 'homePageId': pageId},
      statusCode: 201);
}

bool _validSlug(String value) =>
    RegExp(r'^[a-z0-9]+(?:-[a-z0-9]+)*$').hasMatch(value);
