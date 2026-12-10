import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';

const _uuid = Uuid();

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  if (context.request.method == HttpMethod.get) {
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: params['siteId'],
    );
    final categories = SiteResolver.decodeMapList(
      site.settings['shopCategories'],
    );
    final countRows = await db.execute(
      Sql.named('''
        SELECT COALESCE(metadata->>'categoryId', '') AS category_id,
               COUNT(*)::int AS total
        FROM products
        WHERE tenant_id = @tenant AND site_id = @site AND status <> 'archived'
        GROUP BY COALESCE(metadata->>'categoryId', '')
      '''),
      parameters: {'tenant': tenant, 'site': site.uuid},
    );
    final counts = <String, int>{};
    for (final row in countRows) {
      final col = row.toColumnMap();
      counts[col['category_id']?.toString() ?? ''] =
          (col['total'] as num?)?.toInt() ?? 0;
    }

    final enriched = categories
        .map(
          (cat) => <String, dynamic>{
            ...cat,
            'productCount': counts[cat['id']?.toString() ?? ''] ?? 0,
          },
        )
        .toList();
    return jsonResponse({'siteId': site.id, 'categories': enriched});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'commerce.manage')) {
    return errorResponse(
      'forbidden',
      'commerce.manage permission required',
      403,
    );
  }

  final body = await readJson(context);
  final name = stringValue(body?['name']);
  if (name == null) {
    return errorResponse('invalid_input', 'Tên danh mục là bắt buộc.', 400);
  }
  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: stringValue(body?['siteId']) ?? params['siteId'],
  );

  final categories = SiteResolver.decodeMapList(
    site.settings['shopCategories'],
  );
  final slug = SiteResolver.slugify(stringValue(body?['slug']) ?? name);
  final newCategory = <String, dynamic>{
    'id': _uuid.v4(),
    'name': name,
    'slug': slug,
    'description': stringValue(body?['description']) ?? '',
    'sortOrder': categories.length,
    'createdAt': DateTime.now().toUtc().toIso8601String(),
  };
  final updated = [...categories, newCategory];
  await SiteResolver.patchSettingsKey(
    db,
    tenant: tenant,
    site: site.uuid,
    key: 'shopCategories',
    value: updated,
  );

  return jsonResponse(
    {
      'siteId': site.id,
      'category': <String, dynamic>{...newCategory, 'productCount': 0},
    },
    statusCode: 201,
  );
}
