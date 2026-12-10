import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String pageId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final page = SiteResolver.tryUuid(pageId);
  if (page == null) {
    return errorResponse('invalid_id', 'pageId không hợp lệ', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT p.id::text, p.tenant_id::text, p.site_id::text, p.title, p.slug, p.status,
               p.is_home, p.sort_order, p.seo,
               v.id::text AS version_id, v.version_number, v.document
        FROM pages p
        LEFT JOIN LATERAL (
          SELECT id, version_number, document
          FROM page_versions
          WHERE tenant_id = p.tenant_id AND page_id = p.id AND state = 'draft'
          ORDER BY version_number DESC
          LIMIT 1
        ) v ON true
        WHERE p.id = @page AND p.tenant_id = @tenant
      '''),
      parameters: {'page': page, 'tenant': tenant},
    );
    if (rows.isEmpty) return errorResponse('not_found', 'Page not found', 404);
    final row = rows.first.toColumnMap();
    final pageSeo = SiteResolver.decodeMap(row['seo']);

    if (row['document'] == null) {
      final initial = <String, dynamic>{
        'id': pageId,
        'tenantId': tenantId,
        'siteId': row['site_id'].toString(),
        'title': row['title'],
        'slug': row['slug'],
        'status': row['status'],
        'isHome': row['is_home'],
        'sortOrder': row['sort_order'],
        'schemaVersion': 1,
        'sections': <Map<String, dynamic>>[],
        'seo': pageSeo,
        'settings': <String, dynamic>{},
      };
      final maxRows = await db.execute(
        Sql.named('''
          SELECT COALESCE(max(version_number), 0) AS max_ver
          FROM page_versions
          WHERE tenant_id = @tenant AND page_id = @page
        '''),
        parameters: {'tenant': tenant, 'page': page},
      );
      final nextVer =
          ((maxRows.first.toColumnMap()['max_ver'] as num?)?.toInt() ?? 0) + 1;

      final version = await db.execute(
        Sql.named('''
          INSERT INTO page_versions(
            tenant_id, site_id, page_id, version_number, state, schema_version, document
          )
          VALUES (@tenant, @site, @page, @ver, 'draft', 1, @document::jsonb)
          RETURNING version_number
        '''),
        parameters: {
          'tenant': tenant,
          'site': UuidValue.fromString(row['site_id'].toString()),
          'page': page,
          'ver': nextVer,
          'document': jsonEncode(initial),
        },
      );
      return jsonResponse({
        'page': initial,
        'versionNumber': version.first.toColumnMap()['version_number'],
      });
    }

    final decodedDoc = SiteResolver.decodeMap(row['document'])
      ..remove('_versionMeta')
      ..['title'] = row['title']
      ..['slug'] = row['slug']
      ..['status'] = row['status']
      ..['isHome'] = row['is_home']
      ..['sortOrder'] = row['sort_order'];

    final docSeo = SiteResolver.decodeMap(decodedDoc['seo']);
    decodedDoc['seo'] = <String, dynamic>{...docSeo, ...pageSeo};

    return jsonResponse({
      'page': decodedDoc,
      'versionNumber': row['version_number'],
      'versionId': row['version_id'],
    });
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'GET or PUT required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final body = await readJson(context);
  final document = body?['document'];
  final expectedVersion = body?['expectedVersion'];
  if (document is! Map || expectedVersion is! int || expectedVersion < 1) {
    return errorResponse(
      'invalid_input',
      'document and expectedVersion are required',
      400,
    );
  }
  final normalized = Map<String, dynamic>.from(document)
    ..remove('_versionMeta');
  if (normalized['id'] != pageId || normalized['tenantId'] != tenantId) {
    return errorResponse(
      'invalid_document',
      'Page and tenant IDs cannot be changed',
      400,
    );
  }

  try {
    final saved = await db.runTx((tx) async {
      final pageRows = await tx.execute(
        Sql.named('''
          SELECT site_id::text, title, slug, status, is_home, sort_order, seo
          FROM pages
          WHERE id = @page AND tenant_id = @tenant
          FOR UPDATE
        '''),
        parameters: {'page': page, 'tenant': tenant},
      );
      if (pageRows.isEmpty) throw const _PageMissing();
      final pageRow = pageRows.first.toColumnMap();

      final verRows = await tx.execute(
        Sql.named('''
          SELECT
            COALESCE(max(version_number) FILTER (WHERE state = 'draft'), 0) AS latest_draft,
            COALESCE(max(version_number), 0) AS latest_any
          FROM page_versions
          WHERE tenant_id = @tenant AND page_id = @page
        '''),
        parameters: {'tenant': tenant, 'page': page},
      );
      final verCol = verRows.first.toColumnMap();
      final latestDraft = (verCol['latest_draft'] as num?)?.toInt() ?? 0;
      final latestAny = (verCol['latest_any'] as num?)?.toInt() ?? 0;

      if (latestDraft != expectedVersion) {
        throw _VersionConflict(latestDraft);
      }
      final nextVersion = latestAny + 1;

      final existingSeo = SiteResolver.decodeMap(pageRow['seo']);
      final incomingSeo = SiteResolver.decodeMap(normalized['seo']);
      final mergedSeo = incomingSeo.isNotEmpty
          ? <String, dynamic>{...existingSeo, ...incomingSeo}
          : existingSeo;

      normalized
        ..['siteId'] = pageRow['site_id'].toString()
        ..['title'] = pageRow['title']
        ..['slug'] = pageRow['slug']
        ..['status'] = pageRow['status']
        ..['isHome'] = pageRow['is_home']
        ..['sortOrder'] = pageRow['sort_order']
        ..['seo'] = mergedSeo
        ..['schemaVersion'] = normalized['schemaVersion'] is int
            ? normalized['schemaVersion']
            : 1;

      await tx.execute(
        Sql.named('''
          INSERT INTO page_versions(
            tenant_id, site_id, page_id, version_number, state, schema_version, document, created_by
          )
          VALUES (@tenant, @site, @page, @version, 'draft', @schema, @document::jsonb, @user)
        '''),
        parameters: {
          'tenant': tenant,
          'site': UuidValue.fromString(pageRow['site_id'].toString()),
          'page': page,
          'version': nextVersion,
          'schema': normalized['schemaVersion'],
          'document': jsonEncode(normalized),
          'user': UuidValue.fromString(authClaims(context)!['sub'] as String),
        },
      );

      await tx.execute(
        Sql.named('''
          UPDATE pages
          SET seo = @seo::jsonb,
              updated_at = now()
          WHERE id = @page AND tenant_id = @tenant
        '''),
        parameters: {
          'page': page,
          'tenant': tenant,
          'seo': jsonEncode(mergedSeo),
        },
      );
      return nextVersion;
    });

    return jsonResponse({
      'saved': true,
      'versionNumber': saved,
      'savedAt': DateTime.now().toUtc().toIso8601String(),
    });
  } on _PageMissing {
    return errorResponse('not_found', 'Page not found', 404);
  } on _VersionConflict catch (conflict) {
    return jsonResponse(
      {
        'error': {
          'code': 'version_conflict',
          'message': 'Draft changed in another editor',
        },
        'latestVersion': conflict.latest,
      },
      statusCode: 409,
    );
  }
}

class _PageMissing implements Exception {
  const _PageMissing();
}

class _VersionConflict implements Exception {
  const _VersionConflict(this.latest);
  final int latest;
}
