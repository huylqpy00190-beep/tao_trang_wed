import 'dart:convert';
import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';

class _GlobalSlugConflict implements Exception {
  const _GlobalSlugConflict();
}

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final db = context.read<Connection>();
  final baseDomain =
      Platform.environment['PUBLIC_BASE_DOMAIN'] ?? 'studiosandbox.site';

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT
          s.id::text,
          s.name,
          s.slug,
          s.status,
          s.environment,
          s.published_version_id::text AS published_version_id,
          s.settings->'publishedSnapshot'->>'publishedAt' AS last_published_at,
          s.created_at,
          s.updated_at,
          (
            SELECT d.hostname
            FROM domains d
            WHERE d.tenant_id = s.tenant_id
              AND d.site_id = s.id
              AND d.status = 'active'
            ORDER BY d.is_primary DESC, d.created_at ASC
            LIMIT 1
          ) AS primary_domain
        FROM sites s
        WHERE s.tenant_id = @tenant AND s.status <> 'archived'
        ORDER BY s.updated_at DESC
      '''),
      parameters: {'tenant': UuidValue.fromString(tenantId)},
    );

    final sites = rows.map((row) {
      final map = row.toColumnMap();
      final slug = map['slug']?.toString() ?? '';
      return <String, dynamic>{
        'id': map['id']?.toString() ?? '',
        'name': map['name']?.toString() ?? 'Website',
        'slug': slug,
        'status': map['status']?.toString() ?? 'draft',
        'environment': map['environment']?.toString() ?? 'production',
        'publishedVersionId': map['published_version_id']?.toString(),
        'lastPublishedAt': map['last_published_at']?.toString(),
        'primaryDomain': map['primary_domain']?.toString(),
        'subdomainHost': slug.isEmpty ? null : '$slug.$baseDomain',
        'publicPath': slug.isEmpty ? null : '/s/$slug',
        'created_at': _iso(map['created_at']),
        'updated_at': _iso(map['updated_at']),
      };
    }).toList();

    return jsonResponse({'sites': sites, 'baseDomain': baseDomain});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }
  final body = await readJson(context);
  final name = stringValue(body?['name']);
  final slug = stringValue(body?['slug'])?.toLowerCase();
  if (name == null || slug == null || !_validSlug(slug)) {
    return errorResponse(
      'invalid_input',
      'A name and URL-safe slug are required',
      400,
    );
  }

  final siteId = const Uuid().v4();
  final pageId = const Uuid().v4();
  final tenant = UuidValue.fromString(tenantId);
  try {
    await db.runTx((tx) async {
      await tx.execute(
        Sql.named('SELECT pg_advisory_xact_lock(hashtext(@slug))'),
        parameters: {'slug': 'site_slug:$slug'},
      );
      final taken = await tx.execute(
        Sql.named('''
          SELECT 1 FROM sites
          WHERE lower(slug) = @slug AND status <> 'archived'
          LIMIT 1
        '''),
        parameters: {'slug': slug},
      );
      if (taken.isNotEmpty) {
        throw const _GlobalSlugConflict();
      }

      await tx.execute(
        Sql.named(
          "INSERT INTO sites(id,tenant_id,name,slug,status,environment) VALUES(@id,@tenant,@name,@slug,'draft','production')",
        ),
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
        'seo': <String, dynamic>{
          'title': name,
          'description': 'Chào mừng bạn đến với website chính thức của $name.',
        },
        'settings': <String, dynamic>{},
      };
      await tx.execute(
        Sql.named(
          "INSERT INTO pages(id,tenant_id,site_id,title,slug,status,is_home,seo) VALUES(@id,@tenant,@site,'Home','','draft',true,@seo::jsonb)",
        ),
        parameters: {
          'id': UuidValue.fromString(pageId),
          'tenant': tenant,
          'site': UuidValue.fromString(siteId),
          'seo': jsonEncode(document['seo']),
        },
      );
      await tx.execute(
        Sql.named(
          "INSERT INTO page_versions(tenant_id,site_id,page_id,version_number,state,schema_version,document) VALUES(@tenant,@site,@page,1,'draft',1,@document::jsonb)",
        ),
        parameters: {
          'tenant': tenant,
          'site': UuidValue.fromString(siteId),
          'page': UuidValue.fromString(pageId),
          'document': jsonEncode(document),
        },
      );
    });
  } on _GlobalSlugConflict {
    return errorResponse(
      'slug_conflict',
      'Subdomain/Slug "$slug" đã được sử dụng trên hệ thống. Vui lòng chọn slug khác.',
      409,
    );
  } on Object {
    return errorResponse(
      'site_create_failed',
      'Could not create site; its slug may already be in use',
      409,
    );
  }
  return jsonResponse(
    {'id': siteId, 'name': name, 'slug': slug, 'homePageId': pageId},
    statusCode: 201,
  );
}

bool _validSlug(String value) =>
    RegExp(r'^[a-z0-9]+(?:-[a-z0-9]+)*$').hasMatch(value);

String? _iso(Object? value) {
  if (value == null) return null;
  if (value is DateTime) return value.toUtc().toIso8601String();
  return value.toString();
}
