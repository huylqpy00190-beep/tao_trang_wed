import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../../../core/http.dart';
import '../../../../../../services/public_site_lookup.dart';
import '../../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String siteSlug) async {
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }

  final db = context.read<Connection>();
  final site = await PublicSiteLookup.resolveBySlug(db, siteSlug);
  if (site == null) {
    return errorResponse(
      'site_not_published',
      'Website chưa được xuất bản.',
      404,
    );
  }

  final params = context.request.uri.queryParameters;
  final categoryId = stringValue(params['categoryId']);
  final query = stringValue(params['q']);

  final categories = SiteResolver.decodeMapList(
    site.allSettings['productCategories'],
  );

  final rows = await db.execute(
    Sql.named('''
      SELECT
        p.id::text AS id,
        p.site_id::text AS site_id,
        p.name,
        p.slug,
        p.description,
        p.price_minor,
        trim(p.currency) AS currency,
        p.status,
        p.inventory_quantity,
        p.metadata,
        p.created_at,
        p.updated_at,
        COALESCE(
          (
            SELECT json_agg(
              json_build_object(
                'id', pp.id::text,
                'productId', pp.product_id::text,
                'name', pp.name,
                'priceMinor', pp.price_minor,
                'currency', trim(pp.currency),
                'status', pp.status,
                'metadata', pp.metadata
              )
              ORDER BY pp.price_minor ASC
            )
            FROM product_packages pp
            WHERE pp.tenant_id = p.tenant_id
              AND pp.site_id = p.site_id
              AND pp.product_id = p.id
              AND pp.status = 'active'
          ),
          '[]'::json
        ) AS packages
      FROM products p
      WHERE p.tenant_id = @tenant
        AND p.site_id = @site
        AND p.status IN ('active', 'out_of_stock')
        AND (@filterCategory::boolean = false OR p.metadata->>'categoryId' = @categoryId)
        AND (
          @filterQuery::boolean = false
          OR p.name ILIKE @pattern
          OR p.description ILIKE @pattern
          OR p.slug ILIKE @pattern
        )
      ORDER BY p.status ASC, p.updated_at DESC, p.created_at DESC
      LIMIT 150
    '''),
    parameters: {
      'tenant': site.tenantUuid,
      'site': site.siteUuid,
      'filterCategory': categoryId != null,
      'categoryId': categoryId ?? '',
      'filterQuery': query != null,
      'pattern': '%${query ?? ''}%',
    },
  );

  final categoryNameById = <String, String>{
    for (final cat in categories)
      if (cat['id'] != null)
        cat['id'].toString(): cat['name']?.toString() ?? 'Danh mục',
  };

  final products = rows.map((row) {
    final col = row.toColumnMap();
    final meta = SiteResolver.decodeMap(col['metadata']);
    final catId = meta['categoryId']?.toString();
    final imageMediaId = meta['imageMediaId']?.toString() ?? '';
    var imageUrl = meta['imageUrl']?.toString() ?? '';
    if (imageUrl.isEmpty && imageMediaId.isNotEmpty) {
      imageUrl = '/api/v1/public/media/$imageMediaId';
    } else if (imageUrl.contains('/api/v1/media/')) {
      imageUrl = imageUrl.replaceAllMapped(
        RegExp(r'/api/v1/media/([0-9a-fA-F-]{36})/file'),
        (m) => '/api/v1/public/media/${m.group(1)}',
      );
    }

    return <String, dynamic>{
      'id': col['id']?.toString() ?? '',
      'siteId': col['site_id']?.toString() ?? '',
      'name': col['name']?.toString() ?? '',
      'slug': col['slug']?.toString() ?? '',
      'description': col['description']?.toString() ?? '',
      'priceMinor': (col['price_minor'] as num?)?.toInt() ?? 0,
      'compareAtPriceMinor': (meta['compareAtPriceMinor'] as num?)?.toInt(),
      'currency': col['currency']?.toString().trim() ?? 'VND',
      'status': col['status']?.toString() ?? 'active',
      'inventoryQuantity': (col['inventory_quantity'] as num?)?.toInt(),
      'categoryId': catId,
      'categoryName': catId != null ? categoryNameById[catId] : null,
      'itemType': meta['itemType']?.toString() ?? 'product',
      'imageUrl': imageUrl,
      'badge': meta['badge']?.toString() ?? '',
      'features': (meta['features'] is List)
          ? (meta['features'] as List<dynamic>)
              .map((e) => e.toString())
              .toList()
          : const <String>[],
      'packages': SiteResolver.decodeMapList(col['packages']),
      'createdAt': SiteResolver.isoOrNull(col['created_at']),
      'updatedAt': SiteResolver.isoOrNull(col['updated_at']),
    };
  }).toList();

  return jsonResponse({
    'siteId': site.siteId,
    'siteSlug': site.slug,
    'categories': categories,
    'products': products,
  });
}
