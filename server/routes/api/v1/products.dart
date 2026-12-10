import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/site_resolver.dart';

const _uuid = Uuid();
const _allowedStatuses = {'draft', 'active', 'out_of_stock', 'archived'};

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
    final categoryId = stringValue(params['categoryId']);
    final status = stringValue(params['status']);
    final query = stringValue(params['q']);
    final limit = (int.tryParse(params['limit'] ?? '') ?? 100).clamp(1, 300);

    final filterStatus =
        status != null && status != 'all' && _allowedStatuses.contains(status);

    final rows = await db.execute(
      Sql.named('''
        SELECT p.id::text,
               p.site_id::text,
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
          AND p.status <> 'archived'
          AND (@filterCategory::boolean = false OR p.metadata->>'categoryId' = @categoryId)
          AND (@filterStatus::boolean = false OR p.status = @status)
          AND (
            @filterQuery::boolean = false
            OR p.name ILIKE @pattern
            OR p.description ILIKE @pattern
            OR p.slug ILIKE @pattern
          )
        ORDER BY p.updated_at DESC, p.created_at DESC
        LIMIT @limit
      '''),
      parameters: {
        'tenant': tenant,
        'site': site.uuid,
        'filterCategory': categoryId != null,
        'categoryId': categoryId ?? '',
        'filterStatus': filterStatus,
        'status': status ?? '',
        'filterQuery': query != null,
        'pattern': '%${query ?? ''}%',
        'limit': limit,
      },
    );

    final products = rows.map(normalizeProductRow).toList();
    return jsonResponse({'siteId': site.id, 'products': products});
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
    return errorResponse('invalid_input', 'Tên sản phẩm/gói là bắt buộc.', 400);
  }
  final priceMinor = _parseMinor(body?['priceMinor'] ?? body?['price_minor']);
  if (priceMinor < 0) {
    return errorResponse('invalid_input', 'Giá không được âm.', 400);
  }

  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: stringValue(body?['siteId']) ?? params['siteId'],
  );

  final categories = SiteResolver.decodeMapList(
    site.settings['shopCategories'],
  );
  final categoryId = stringValue(body?['categoryId']);
  final matchedCategory = categoryId == null
      ? null
      : categories
            .where((c) => c['id']?.toString() == categoryId)
            .firstOrNull;

  final currencyRaw = (stringValue(body?['currency']) ?? 'VND').toUpperCase();
  final currency = currencyRaw == 'USD' ? 'USD' : 'VND';
  final statusRaw = stringValue(body?['status']) ?? 'active';
  final status = _allowedStatuses.contains(statusRaw) && statusRaw != 'archived'
      ? statusRaw
      : 'active';
  final inventory = _parseNullableInt(
    body?['inventoryQuantity'] ?? body?['inventory_quantity'],
  );
  final description = body?['description']?.toString().trim() ?? '';
  final imageId = stringValue(body?['imageId']);
  final isFeatured = body?['isFeatured'] == true;
  final itemKind = stringValue(body?['itemKind']) ?? 'product';

  final productId = _uuid.v4();
  var slug = SiteResolver.slugify(stringValue(body?['slug']) ?? name);
  final slugCheck = await db.execute(
    Sql.named(
      'SELECT 1 FROM products WHERE tenant_id = @tenant AND site_id = @site AND slug = @slug',
    ),
    parameters: {'tenant': tenant, 'site': site.uuid, 'slug': slug},
  );
  if (slugCheck.isNotEmpty) {
    slug = '$slug-${productId.substring(0, 6)}';
  }

  final metadata = <String, dynamic>{
    'itemKind': itemKind,
    'isFeatured': isFeatured,
    if (categoryId != null) 'categoryId': categoryId,
    if (matchedCategory != null) 'categoryName': matchedCategory['name'],
    if (imageId != null) 'imageId': imageId,
  };

  final rawPackages = body?['packages'] is List
      ? body!['packages'] as List<dynamic>
      : const <dynamic>[];

  await db.runTx((tx) async {
    await tx.execute(
      Sql.named('''
        INSERT INTO products(
          id, tenant_id, site_id, name, slug, description,
          price_minor, currency, status, inventory_quantity, metadata
        )
        VALUES (
          @id, @tenant, @site, @name, @slug, @description,
          @price, @currency, @status, @inventory, @metadata::jsonb
        )
      '''),
      parameters: {
        'id': UuidValue.fromString(productId),
        'tenant': tenant,
        'site': site.uuid,
        'name': name,
        'slug': slug,
        'description': description,
        'price': priceMinor,
        'currency': currency,
        'status': status,
        'inventory': inventory,
        'metadata': jsonEncode(metadata),
      },
    );

    for (final rawPkg in rawPackages) {
      if (rawPkg is! Map) continue;
      final pkgName = stringValue(rawPkg['name']);
      if (pkgName == null) continue;
      final pkgPrice = _parseMinor(rawPkg['priceMinor']);
      final pkgMeta = <String, dynamic>{
        'period': stringValue(rawPkg['period']) ?? '',
        'description': rawPkg['description']?.toString().trim() ?? '',
        'isPopular': rawPkg['isPopular'] == true,
        'features': rawPkg['features'] is List
            ? (rawPkg['features'] as List<dynamic>)
                  .map((e) => e.toString().trim())
                  .where((e) => e.isNotEmpty)
                  .toList()
            : const <String>[],
      };
      await tx.execute(
        Sql.named('''
          INSERT INTO product_packages(
            id, tenant_id, site_id, product_id, name, price_minor, currency, status, metadata
          )
          VALUES (
            @id, @tenant, @site, @product, @name, @price, @currency, 'active', @meta::jsonb
          )
        '''),
        parameters: {
          'id': UuidValue.fromString(_uuid.v4()),
          'tenant': tenant,
          'site': site.uuid,
          'product': UuidValue.fromString(productId),
          'name': pkgName,
          'price': pkgPrice < 0 ? 0 : pkgPrice,
          'currency': currency,
          'meta': jsonEncode(pkgMeta),
        },
      );
    }
  });

  final createdRows = await db.execute(
    Sql.named('''
      SELECT p.id::text, p.site_id::text, p.name, p.slug, p.description,
             p.price_minor, trim(p.currency) AS currency, p.status,
             p.inventory_quantity, p.metadata, p.created_at, p.updated_at,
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
      WHERE p.id = @id AND p.tenant_id = @tenant
    '''),
    parameters: {
      'id': UuidValue.fromString(productId),
      'tenant': tenant,
    },
  );

  return jsonResponse(
    {'siteId': site.id, 'product': normalizeProductRow(createdRows.first)},
    statusCode: 201,
  );
}

Map<String, dynamic> normalizeProductRow(ResultRow row) {
  final col = row.toColumnMap();
  final meta = SiteResolver.decodeMap(col['metadata']);
  final packages = SiteResolver.decodeMapList(col['packages'])
      .map((pkg) {
        final pkgMeta = SiteResolver.decodeMap(pkg['metadata']);
        return <String, dynamic>{
          ...pkg,
          'metadata': pkgMeta,
          'period': pkgMeta['period']?.toString() ?? '',
          'description': pkgMeta['description']?.toString() ?? '',
          'isPopular': pkgMeta['isPopular'] == true,
          'features': pkgMeta['features'] is List
              ? (pkgMeta['features'] as List<dynamic>)
                    .map((e) => e.toString())
                    .toList()
              : const <String>[],
        };
      })
      .toList();

  final priceMinor = (col['price_minor'] as num?)?.toInt() ?? 0;
  return <String, dynamic>{
    'id': col['id']?.toString() ?? '',
    'siteId': col['site_id']?.toString() ?? '',
    'name': col['name']?.toString() ?? '',
    'slug': col['slug']?.toString() ?? '',
    'description': col['description']?.toString() ?? '',
    'priceMinor': priceMinor,
    'price_minor': priceMinor,
    'price': priceMinor,
    'currency': col['currency']?.toString().trim() ?? 'VND',
    'status': col['status']?.toString() ?? 'active',
    'inventoryQuantity': (col['inventory_quantity'] as num?)?.toInt(),
    'categoryId': meta['categoryId']?.toString() ?? '',
    'categoryName': meta['categoryName']?.toString() ?? '',
    'imageId': meta['imageId']?.toString() ?? '',
    'isFeatured': meta['isFeatured'] == true,
    'itemKind': meta['itemKind']?.toString() ?? 'product',
    'metadata': meta,
    'packages': packages,
    'createdAt': SiteResolver.isoOrNull(col['created_at']),
    'updatedAt': SiteResolver.isoOrNull(col['updated_at']),
  };
}

int _parseMinor(Object? raw) {
  if (raw is int) return raw;
  if (raw is num) return raw.round();
  if (raw is String) return int.tryParse(raw.trim()) ?? 0;
  return 0;
}

int? _parseNullableInt(Object? raw) {
  if (raw == null) return null;
  if (raw is int) return raw;
  if (raw is num) return raw.round();
  if (raw is String && raw.trim().isNotEmpty) {
    return int.tryParse(raw.trim());
  }
  return null;
}
