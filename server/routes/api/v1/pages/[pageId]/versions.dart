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
  final page = SiteResolver.tryUuid(pageId);
  if (page == null) {
    return errorResponse('invalid_id', 'pageId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final namedOnly = context.request.uri.queryParameters['namedOnly'] == 'true';
    final rows = await db.execute(
      Sql.named('''
        SELECT pv.id::text,
               pv.version_number,
               pv.state,
               pv.schema_version,
               pv.document,
               pv.created_at,
               COALESCE(u.display_name, 'Hệ thống') AS author_name
        FROM page_versions pv
        LEFT JOIN users u ON u.id = pv.created_by
        WHERE pv.tenant_id = @tenant AND pv.page_id = @page
        ORDER BY pv.version_number DESC
        LIMIT 120
      '''),
      parameters: {'tenant': tenant, 'page': page},
    );

    final versions = rows
        .map(normalizePageVersionRow)
        .where((v) => !namedOnly || v['isNamed'] == true || v['state'] == 'published')
        .toList();

    return jsonResponse({'versions': versions});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final body = await readJson(context);
  final versionName = stringValue(body?['name']);
  if (versionName == null) {
    return errorResponse(
      'invalid_input',
      'Vui lòng nhập tên phiên bản (VD: Bản duyệt khách lần 1).',
      400,
    );
  }
  final note = body?['note']?.toString().trim() ?? '';

  try {
    final createdRow = await db.runTx((tx) async {
      final pageRows = await tx.execute(
        Sql.named('''
          SELECT site_id::text, title, slug, status, is_home, sort_order, seo
          FROM pages
          WHERE id = @page AND tenant_id = @tenant
          FOR UPDATE
        '''),
        parameters: {'page': page, 'tenant': tenant},
      );
      if (pageRows.isEmpty) throw const _PageNotFound();
      final pageCol = pageRows.first.toColumnMap();

      Map<String, dynamic> baseDoc;
      if (body?['document'] is Map) {
        baseDoc = Map<String, dynamic>.from(body!['document'] as Map);
      } else {
        final draftRows = await tx.execute(
          Sql.named('''
            SELECT document
            FROM page_versions
            WHERE tenant_id = @tenant AND page_id = @page AND state = 'draft'
            ORDER BY version_number DESC
            LIMIT 1
          '''),
          parameters: {'tenant': tenant, 'page': page},
        );
        baseDoc = draftRows.isNotEmpty
            ? SiteResolver.decodeMap(draftRows.first.toColumnMap()['document'])
            : <String, dynamic>{
                'id': pageId,
                'tenantId': tenantId,
                'siteId': pageCol['site_id'].toString(),
                'sections': const <Map<String, dynamic>>[],
                'settings': const <String, dynamic>{},
              };
      }

      baseDoc
        ..['id'] = pageId
        ..['tenantId'] = tenantId
        ..['siteId'] = pageCol['site_id'].toString()
        ..['title'] = pageCol['title']
        ..['slug'] = pageCol['slug']
        ..['status'] = pageCol['status']
        ..['isHome'] = pageCol['is_home']
        ..['sortOrder'] = pageCol['sort_order']
        ..['seo'] = <String, dynamic>{
          ...SiteResolver.decodeMap(baseDoc['seo']),
          ...SiteResolver.decodeMap(pageCol['seo']),
        }
        ..['_versionMeta'] = <String, dynamic>{
          'name': versionName,
          'note': note,
          'isNamed': true,
        };

      final maxRows = await tx.execute(
        Sql.named('''
          SELECT COALESCE(max(version_number), 0) AS max_ver
          FROM page_versions
          WHERE tenant_id = @tenant AND page_id = @page
        '''),
        parameters: {'tenant': tenant, 'page': page},
      );
      final nextVersion =
          ((maxRows.first.toColumnMap()['max_ver'] as num?)?.toInt() ?? 0) + 1;
      final schemaVersion =
          (baseDoc['schemaVersion'] as num?)?.toInt() ?? 1;
      final userId = UuidValue.fromString(claims['sub'] as String);

      final inserted = await tx.execute(
        Sql.named('''
          INSERT INTO page_versions(
            tenant_id, site_id, page_id, version_number, state,
            schema_version, document, created_by
          )
          VALUES (
            @tenant, @site, @page, @ver, 'draft',
            @schema, @doc::jsonb, @user
          )
          RETURNING id::text, version_number, state, schema_version, document, created_at,
                    (SELECT display_name FROM users WHERE id = @user) AS author_name
        '''),
        parameters: {
          'tenant': tenant,
          'site': UuidValue.fromString(pageCol['site_id'].toString()),
          'page': page,
          'ver': nextVersion,
          'schema': schemaVersion,
          'doc': jsonEncode(baseDoc),
          'user': userId,
        },
      );
      return inserted.first;
    });

    final normalized = normalizePageVersionRow(createdRow);
    return jsonResponse(
      {
        'created': true,
        'versionNumber': normalized['versionNumber'],
        'version': normalized,
      },
      statusCode: 201,
    );
  } on _PageNotFound {
    return errorResponse('not_found', 'Không tìm thấy trang.', 404);
  }
}

Map<String, dynamic> normalizePageVersionRow(ResultRow row) {
  final col = row.toColumnMap();
  final doc = SiteResolver.decodeMap(col['document']);
  final meta = SiteResolver.decodeMap(doc['_versionMeta']);
  final versionNumber = (col['version_number'] as num?)?.toInt() ?? 1;
  final state = col['state']?.toString() ?? 'draft';

  final sections = SiteResolver.decodeMapList(doc['sections']);
  var blockCount = 0;
  for (final sec in sections) {
    final children = sec['children'];
    if (children is List) blockCount += children.length;
  }

  final rawName = stringValue(meta['name']);
  final isNamed = meta['isNamed'] == true || rawName != null;
  final displayName = rawName ??
      (state == 'published'
          ? 'Bản xuất bản công khai #$versionNumber'
          : 'Bản lưu tự động #$versionNumber');
  final createdAt = SiteResolver.isoOrNull(col['created_at']);

  final cleanDoc = Map<String, dynamic>.from(doc)..remove('_versionMeta');

  return <String, dynamic>{
    'id': col['id']?.toString() ?? '',
    'versionNumber': versionNumber,
    'version_number': versionNumber,
    'state': state,
    'schemaVersion': (col['schema_version'] as num?)?.toInt() ?? 1,
    'versionName': displayName,
    'note': meta['note']?.toString() ?? '',
    'isNamed': isNamed,
    'restoredFromVersion': (meta['restoredFromVersion'] as num?)?.toInt(),
    'authorName': col['author_name']?.toString() ?? 'Hệ thống',
    'sectionCount': sections.length,
    'blockCount': blockCount,
    'createdAt': createdAt,
    'created_at': createdAt,
    'document': cleanDoc,
  };
}

class _PageNotFound implements Exception {
  const _PageNotFound();
}
