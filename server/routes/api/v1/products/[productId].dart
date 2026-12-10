import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';
import '../products.dart' show normalizeProductRow;

const _uuid = Uuid();
const _allowedStatuses = {'draft', 'active', 'out_of_stock', 'archived'};

Future<Response> onRequest(RequestContext context, String productId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final productUuid = SiteResolver.tryUuid(productId);
  if (productUuid == null) {
    return errorResponse('invalid_input', 'productId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final row = await _loadProduct(db, tenant: tenant, productId: productUuid);
    if (row == null) {
      return errorResponse('not_found', 'Không tìm thấy sản phẩm.', 404);
    }
    return jsonResponse({'product': normalizeProductRow(row)});
  }

  if (!hasPermission(context, 'commerce.manage')) {
    return errorResponse(
      'forbidden',
      'commerce.manage permission required',
      403,
    );
  }

  if (context.request.method == HttpMethod.delete) {
    final updated = await db.runTx((tx) async {
      final rows = await tx.execute(
        Sql.named('''
          UPDATE products
          SET status = 'archived', updated_at = now()
          WHERE id = @id AND tenant_id = @tenant AND status <> 'archived'
          RETURNING site_id
        '''),
        parameters: {'id': productUuid, 'tenant': tenant},
      );
      if (rows.isEmpty) return false;
      await tx.execute(
        Sql.named('''
          UPDATE product_packages
          SET status = 'archived'
          WHERE product_id = @id AND tenant_id = @tenant
        '''),
        parameters: {'id': productUuid, 'tenant': tenant},
      );
      return true;
    });
    if (!updated) {
      return errorResponse('not_found', 'Không tìm thấy sản phẩm.', 404);
    }
    return jsonResponse({'deleted': true, 'id': productId});
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse(
      'method_not_allowed',
      'GET, PUT or DELETE required',
      405,
    );
  }

  final existingRow = await _loadProduct(
    db,
    tenant: tenant,
    productId: productUuid,
  );
  if (existingRow == null) {
    return errorResponse('not_found', 'Không tìm thấy sản phẩm.', 404);
  }
  final existingMap = existingRow.toColumnMap();
  final siteIdStr = existingMap['site_id'].toString();
  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: siteIdStr,
  );

  final body = await readJson(context);
  final name = stringValue(body?['name']) ?? existingMap['name'].toString();
  final description =
      body?['description']?.toString().trim() ??
      existingMap['description']?.toString() ??
      '';
  final priceMinor = (body?.containsKey('priceMinor') ?? false)
      ? _parseMinor(body?['priceMinor'])
      : ((existingMap['price_minor'] as num?)?.toInt() ?? 0);
  if (priceMinor < 0) {
    return errorResponse('invalid_input', 'Giá không được âm.', 400);
  }
  final currencyRaw =
      (stringValue(body?['currency']) ??
              existingMap['currency']?.toString() ??
              'VND')
          .toUpperCase();
  final currency = currencyRaw == 'USD' ? 'USD' : 'VND';
  final statusRaw =
      stringValue(body?['status']) ?? existingMap['status']?.toString() ?? 'active';
  final status = _allowedStatuses.contains(statusRaw) ? statusRaw : 'active';
  final inventory = (body?.containsKey('inventoryQuantity') ?? false)
      ? _parseNullableInt(body?['inventoryQuantity'])
      : (existingMap['inventory_quantity'] as num?)?.toInt();

  final oldMeta = SiteResolver.decodeMap(existingMap['metadata']);
  final categories = SiteResolver.decodeMapList(
    site.settings['shopCategories'],
  );
  final categoryId = (body?.containsKey('categoryId') ?? false)
      ? stringValue(body?['categoryId'])
      : stringValue(oldMeta['categoryId']);
  final matchedCategory = categoryId == null
      ? null
      : categories
            .where((c) => c['id']?.toString() == categoryId)
            .firstOrNull;
  final imageId = (body?.containsKey('imageId') ?? false)
      ? stringValue(body?['imageId'])
      : stringValue(oldMeta['imageId']);
  final isFeatured = (body?.containsKey('isFeatured') ?? false)
      ? (body?['isFeatured'] == true)
      : (oldMeta['isFeatured'] == true);
  final itemKind =
      stringValue(body?['itemKind']) ??
      stringValue(oldMeta['itemKind']) ??
      'product';

  final nextMeta = <String, dynamic>{
    ...oldMeta,
    'itemKind': itemKind,
    'isFeatured': isFeatured,
  };
  if (categoryId != null) {
    nextMeta['categoryId'] = categoryId;
    nextMeta['categoryName'] = matchedCategory?['name'] ?? '';
  } else {
    nextMeta
      ..remove('categoryId')
      ..remove('categoryName');
  }
  if (imageId != null) {
    nextMeta['imageId'] = imageId;
  } else {
    nextMeta.remove('imageId');
  }

  await db.runTx((tx) async {
    await tx.execute(
      Sql.named('''
        UPDATE products
        SET name = @name,
            description = @description,
            price_minor = @price,
            currency = @currency,
            status = @status,
            inventory_quantity = @inventory,
            metadata = @metadata::jsonb,
            updated_at = now()
        WHERE id = @id AND tenant_id = @tenant
      '''),
      parameters: {
        'id': productUuid,
        'tenant': tenant,
        'name': name,
        'description': description,
        'price': priceMinor,
        'currency': currency,
        'status': status,
        'inventory': inventory,
        'metadata': jsonEncode(nextMeta),
      },
    );

    if (body?['packages'] is List) {
      final rawPackages = body!['packages'] as List<dynamic>;
      await tx.execute(
        Sql.named('''
          UPDATE product_packages
          SET status = 'archived'
          WHERE tenant_id = @tenant AND site_id = @site AND product_id = @product
        '''),
        parameters: {
          'tenant': tenant,
          'site': site.uuid,
          'product': productUuid,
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
        final existingPkgUuid = SiteResolver.tryUuid(
          stringValue(rawPkg['id']),
        );
        if (existingPkgUuid != null) {
          final restored = await tx.execute(
            Sql.named('''
              UPDATE product_packages
              SET name = @name,
                  price_minor = @price,
                  currency = @currency,
                  status = 'active',
                  metadata = @meta::jsonb
              WHERE id = @id
                AND tenant_id = @tenant
                AND site_id = @site
                AND product_id = @product
              RETURNING id
            '''),
            parameters: {
              'id': existingPkgUuid,
              'tenant': tenant,
              'site': site.uuid,
              'product': productUuid,
              'name': pkgName,
              'price': pkgPrice < 0 ? 0 : pkgPrice,
              'currency': currency,
              'meta': jsonEncode(pkgMeta),
            },
          );
          if (restored.isNotEmpty) continue;
        }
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
            'product': productUuid,
            'name': pkgName,
            'price': pkgPrice < 0 ? 0 : pkgPrice,
            'currency': currency,
            'meta': jsonEncode(pkgMeta),
          },
        );
      }
    }
  });

  final refreshed = await _loadProduct(
    db,
    tenant: tenant,
    productId: productUuid,
  );
  return jsonResponse({'saved': true, 'product': normalizeProductRow(refreshed!)});
}

Future<ResultRow?> _loadProduct(
  Connection db, {
  required UuidValue tenant,
  required UuidValue productId,
}) async {
  final rows = await db.execute(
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
      WHERE p.id = @id AND p.tenant_id = @tenant AND p.status <> 'archived'
    '''),
    parameters: {'id': productId, 'tenant': tenant},
  );
  return rows.isEmpty ? null : rows.first;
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
