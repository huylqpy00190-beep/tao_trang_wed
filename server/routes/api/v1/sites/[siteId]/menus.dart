import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/template_seeds.dart';

const _uuid = Uuid();

Future<Response> onRequest(RequestContext context, String siteId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final site = _tryParseUuid(siteId);
  if (site == null) {
    return errorResponse('invalid_input', 'siteId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  final siteExists = await db.execute(
    Sql.named('SELECT 1 FROM sites WHERE id = @site AND tenant_id = @tenant'),
    parameters: {'site': site, 'tenant': tenant},
  );
  if (siteExists.isEmpty) {
    return errorResponse('not_found', 'Không tìm thấy website.', 404);
  }

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT id::text, name, items, status, created_at
        FROM navigation_menus
        WHERE tenant_id = @tenant AND site_id = @site AND status = 'active'
        ORDER BY created_at DESC
        LIMIT 1
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );

    if (rows.isNotEmpty) {
      return jsonResponse({
        'menu': _normalizeMenuRow(rows.first, siteId: siteId),
      });
    }

    final pageRows = await db.execute(
      Sql.named('''
        SELECT id::text, title, slug, is_home
        FROM pages
        WHERE tenant_id = @tenant AND site_id = @site
        ORDER BY sort_order, created_at
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );

    final List<Map<String, dynamic>> initialItems;
    if (pageRows.length > 1) {
      initialItems = pageRows.map((row) {
        final col = row.toColumnMap();
        final slug = col['slug']?.toString() ?? '';
        final isHome = col['is_home'] == true;
        return <String, dynamic>{
          'id': _uuid.v4(),
          'label': col['title']?.toString() ?? 'Trang',
          'url': isHome || slug.isEmpty ? '/' : '/$slug',
          'pageId': col['id']?.toString(),
          'openInNewTab': false,
          'visible': true,
          'children': <Map<String, dynamic>>[],
        };
      }).toList();
    } else {
      final homePageId = pageRows.isNotEmpty
          ? pageRows.first.toColumnMap()['id']?.toString()
          : null;
      initialItems = TemplateSeeds.defaultNavigationItems(
        homePageId: homePageId,
      );
    }

    final menuId = _uuid.v4();
    final inserted = await db.execute(
      Sql.named('''
        INSERT INTO navigation_menus(id, tenant_id, site_id, name, items, status)
        VALUES (@id, @tenant, @site, 'Menu chính', @items::jsonb, 'active')
        RETURNING id::text, name, items, status, created_at
      '''),
      parameters: {
        'id': UuidValue.fromString(menuId),
        'tenant': tenant,
        'site': site,
        'items': jsonEncode(initialItems),
      },
    );
    return jsonResponse({
      'menu': _normalizeMenuRow(inserted.first, siteId: siteId),
    });
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'GET or PUT required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final body = await readJson(context);
  final rawItems = body?['items'];
  if (rawItems is! List) {
    return errorResponse('invalid_input', 'Danh sách items là bắt buộc.', 400);
  }
  final menuName = stringValue(body?['name']) ?? 'Menu chính';
  final sanitizedItems = _sanitizeMenuItems(rawItems, depth: 0);

  final savedRow = await db.runTx((tx) async {
    final existing = await tx.execute(
      Sql.named('''
        SELECT id FROM navigation_menus
        WHERE tenant_id = @tenant AND site_id = @site AND status = 'active'
        ORDER BY created_at DESC
        LIMIT 1
        FOR UPDATE
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );

    if (existing.isNotEmpty) {
      final existingId = existing.first.toColumnMap()['id'] as Object;
      final idParam = existingId is UuidValue
          ? existingId
          : UuidValue.fromString(existingId.toString());
      final updated = await tx.execute(
        Sql.named('''
          UPDATE navigation_menus
          SET name = @name, items = @items::jsonb
          WHERE id = @id AND tenant_id = @tenant
          RETURNING id::text, name, items, status, created_at
        '''),
        parameters: {
          'id': idParam,
          'tenant': tenant,
          'name': menuName,
          'items': jsonEncode(sanitizedItems),
        },
      );
      return updated.first;
    }

    final inserted = await tx.execute(
      Sql.named('''
        INSERT INTO navigation_menus(id, tenant_id, site_id, name, items, status)
        VALUES (@id, @tenant, @site, @name, @items::jsonb, 'active')
        RETURNING id::text, name, items, status, created_at
      '''),
      parameters: {
        'id': UuidValue.fromString(_uuid.v4()),
        'tenant': tenant,
        'site': site,
        'name': menuName,
        'items': jsonEncode(sanitizedItems),
      },
    );
    return inserted.first;
  });

  return jsonResponse({
    'saved': true,
    'menu': _normalizeMenuRow(savedRow, siteId: siteId),
  });
}

List<Map<String, dynamic>> _sanitizeMenuItems(
  List<dynamic> rawList, {
  required int depth,
}) {
  if (depth > 3) return <Map<String, dynamic>>[];
  final result = <Map<String, dynamic>>[];
  for (final entry in rawList) {
    if (entry is! Map) continue;
    final map = Map<String, dynamic>.from(entry);
    final label = stringValue(map['label']) ?? 'Mục menu';
    final url = stringValue(map['url']) ?? '/';
    final id = stringValue(map['id']) ?? _uuid.v4();
    final pageId = stringValue(map['pageId']);
    final children = map['children'] is List
        ? _sanitizeMenuItems(map['children'] as List<dynamic>, depth: depth + 1)
        : <Map<String, dynamic>>[];
    result.add(<String, dynamic>{
      'id': id,
      'label': label,
      'url': url,
      'pageId': pageId,
      'openInNewTab': map['openInNewTab'] == true,
      'visible': map['visible'] != false,
      'children': children,
    });
  }
  return result;
}

Map<String, dynamic> _normalizeMenuRow(
  ResultRow row, {
  required String siteId,
}) {
  final map = row.toColumnMap();
  final rawItems = map['items'];
  final items = rawItems is List
      ? rawItems
      : (rawItems is String && rawItems.isNotEmpty
            ? jsonDecode(rawItems) as List<dynamic>
            : <dynamic>[]);
  final createdAt = map['created_at'];
  return <String, dynamic>{
    'id': map['id']?.toString() ?? '',
    'siteId': siteId,
    'name': map['name']?.toString() ?? 'Menu chính',
    'status': map['status']?.toString() ?? 'active',
    'items': items,
    if (createdAt is DateTime)
      'createdAt': createdAt.toUtc().toIso8601String()
    else if (createdAt != null)
      'createdAt': createdAt.toString(),
  };
}

UuidValue? _tryParseUuid(String value) {
  try {
    return UuidValue.fromString(value);
  } on Object {
    return null;
  }
}
