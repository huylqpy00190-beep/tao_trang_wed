import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/site_resolver.dart';
import '../../../services/voucher_calculator.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final userId = claims['sub'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  if (context.request.method == HttpMethod.get) {
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: params['siteId'],
    );
    final hydrated = await buildHydratedCart(
      db,
      tenant: tenant,
      site: site,
      userId: userId,
    );
    return jsonResponse({'siteId': site.id, 'cart': hydrated});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }

  final body = await readJson(context);
  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: stringValue(body?['siteId']) ?? params['siteId'],
  );

  final allCarts = SiteResolver.decodeMap(site.settings['activeCarts']);
  final userCart = SiteResolver.decodeMap(allCarts[userId]);
  final rawItems = SiteResolver.decodeMapList(userCart['items']);
  var voucherCode = stringValue(userCart['voucherCode']) ?? '';

  final action = (stringValue(body?['action']) ?? 'add').toLowerCase();

  if (action == 'clear') {
    rawItems.clear();
    voucherCode = '';
  } else if (action == 'remove') {
    final itemKey = stringValue(body?['itemKey']);
    if (itemKey != null) {
      rawItems.removeWhere((item) => item['itemKey']?.toString() == itemKey);
    }
  } else if (action == 'update') {
    final itemKey = stringValue(body?['itemKey']);
    final quantity = (body?['quantity'] as num?)?.toInt() ?? 0;
    if (itemKey == null) {
      return errorResponse('invalid_input', 'Thiếu itemKey cần cập nhật.', 400);
    }
    if (quantity <= 0) {
      rawItems.removeWhere((item) => item['itemKey']?.toString() == itemKey);
    } else {
      final index = rawItems.indexWhere(
        (item) => item['itemKey']?.toString() == itemKey,
      );
      if (index != -1) {
        final target = rawItems[index];
        final prodUuid = SiteResolver.tryUuid(target['productId']?.toString());
        if (prodUuid != null) {
          final invCheck = await _checkInventory(
            db,
            tenant: tenant,
            site: site.uuid,
            productId: prodUuid,
            requestedQty: quantity,
          );
          if (invCheck != null) {
            return errorResponse('insufficient_stock', invCheck, 409);
          }
        }
        rawItems[index] = <String, dynamic>{
          ...target,
          'quantity': quantity.clamp(1, 999),
        };
      }
    }
  } else if (action == 'apply_voucher') {
    final codeInput = body?['voucherCode']?.toString().trim() ?? '';
    if (codeInput.isEmpty) {
      voucherCode = '';
    } else {
      final previewCart = await _hydrateItemsOnly(
        db,
        tenant: tenant,
        site: site.uuid,
        rawItems: rawItems,
      );
      final eval = await VoucherCalculator.evaluateCode(
        db,
        tenant: tenant,
        site: site.uuid,
        siteSettings: site.settings,
        code: codeInput,
        subtotalMinor: previewCart.subtotal,
      );
      if (!eval.valid) {
        return errorResponse(
          'invalid_voucher',
          eval.errorMessage ?? 'Mã giảm giá không hợp lệ.',
          400,
        );
      }
      voucherCode = codeInput.toUpperCase();
    }
  } else if (action == 'add') {
    final productIdStr = stringValue(body?['productId']);
    final productUuid = SiteResolver.tryUuid(productIdStr);
    if (productUuid == null) {
      return errorResponse('invalid_input', 'productId không hợp lệ.', 400);
    }
    final packageIdStr = stringValue(body?['packageId']);
    final packageUuid = SiteResolver.tryUuid(packageIdStr);
    final addQty = ((body?['quantity'] as num?)?.toInt() ?? 1).clamp(1, 999);

    final productRows = await db.execute(
      Sql.named('''
        SELECT id::text, name, status, inventory_quantity
        FROM products
        WHERE tenant_id = @tenant AND site_id = @site AND id = @id
        LIMIT 1
      '''),
      parameters: {'tenant': tenant, 'site': site.uuid, 'id': productUuid},
    );
    if (productRows.isEmpty) {
      return errorResponse('not_found', 'Không tìm thấy sản phẩm.', 404);
    }
    final pCol = productRows.first.toColumnMap();
    if (pCol['status'] != 'active') {
      return errorResponse(
        'unavailable',
        'Sản phẩm hiện không khả dụng để đặt mua.',
        409,
      );
    }

    if (packageUuid != null) {
      final pkgRows = await db.execute(
        Sql.named('''
          SELECT id::text
          FROM product_packages
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND product_id = @product
            AND id = @pkg
            AND status = 'active'
          LIMIT 1
        '''),
        parameters: {
          'tenant': tenant,
          'site': site.uuid,
          'product': productUuid,
          'pkg': packageUuid,
        },
      );
      if (pkgRows.isEmpty) {
        return errorResponse('not_found', 'Gói dịch vụ không tồn tại.', 404);
      }
    }

    final itemKey = packageIdStr != null
        ? '$productIdStr::$packageIdStr'
        : productIdStr!;
    final existingIndex = rawItems.indexWhere(
      (item) => item['itemKey']?.toString() == itemKey,
    );
    final currentQty = existingIndex == -1
        ? 0
        : ((rawItems[existingIndex]['quantity'] as num?)?.toInt() ?? 0);
    final newQty = (currentQty + addQty).clamp(1, 999);

    final totalProductQty = rawItems
            .where((item) =>
                item['productId']?.toString() == productIdStr &&
                item['itemKey']?.toString() != itemKey)
            .fold<int>(
              0,
              (sum, item) => sum + ((item['quantity'] as num?)?.toInt() ?? 0),
            ) +
        newQty;

    final invError = await _checkInventory(
      db,
      tenant: tenant,
      site: site.uuid,
      productId: productUuid,
      requestedQty: totalProductQty,
    );
    if (invError != null) {
      return errorResponse('insufficient_stock', invError, 409);
    }

    final entry = <String, dynamic>{
      'itemKey': itemKey,
      'productId': productIdStr,
      if (packageIdStr != null) 'packageId': packageIdStr,
      'quantity': newQty,
    };
    if (existingIndex == -1) {
      rawItems.add(entry);
    } else {
      rawItems[existingIndex] = entry;
    }
  } else {
    return errorResponse('invalid_action', 'Hành động giỏ hàng không hợp lệ.', 400);
  }

  allCarts[userId] = <String, dynamic>{
    'items': rawItems,
    'voucherCode': voucherCode,
    'updatedAt': DateTime.now().toUtc().toIso8601String(),
  };
  await SiteResolver.patchSettingsKey(
    db,
    tenant: tenant,
    site: site.uuid,
    key: 'activeCarts',
    value: allCarts,
  );

  final updatedSite = ResolvedSite(
    id: site.id,
    uuid: site.uuid,
    name: site.name,
    settings: <String, dynamic>{...site.settings, 'activeCarts': allCarts},
  );
  final hydrated = await buildHydratedCart(
    db,
    tenant: tenant,
    site: updatedSite,
    userId: userId,
  );
  return jsonResponse({'siteId': site.id, 'cart': hydrated});
}

Future<String?> _checkInventory(
  Session db, {
  required UuidValue tenant,
  required UuidValue site,
  required UuidValue productId,
  required int requestedQty,
}) async {
  final rows = await db.execute(
    Sql.named('''
      SELECT name, status, inventory_quantity
      FROM products
      WHERE tenant_id = @tenant AND site_id = @site AND id = @id
      LIMIT 1
    '''),
    parameters: {'tenant': tenant, 'site': site, 'id': productId},
  );
  if (rows.isEmpty) return 'Không tìm thấy sản phẩm.';
  final col = rows.first.toColumnMap();
  if (col['status'] != 'active') {
    return 'Sản phẩm "${col['name']}" hiện hết hàng hoặc ngừng bán.';
  }
  final inv = (col['inventory_quantity'] as num?)?.toInt();
  if (inv != null && requestedQty > inv) {
    return 'Sản phẩm "${col['name']}" chỉ còn $inv sản phẩm trong kho.';
  }
  return null;
}

Future<({List<Map<String, dynamic>> items, int subtotal, String currency})>
    _hydrateItemsOnly(
  Session db, {
  required UuidValue tenant,
  required UuidValue site,
  required List<Map<String, dynamic>> rawItems,
}) async {
  final hydratedItems = <Map<String, dynamic>>[];
  var subtotal = 0;
  var currency = 'VND';

  for (final raw in rawItems) {
    final prodIdStr = raw['productId']?.toString();
    final prodUuid = SiteResolver.tryUuid(prodIdStr);
    if (prodUuid == null) continue;
    final pkgIdStr = stringValue(raw['packageId']);
    final pkgUuid = SiteResolver.tryUuid(pkgIdStr);
    final qty = ((raw['quantity'] as num?)?.toInt() ?? 1).clamp(1, 999);

    final prodRows = await db.execute(
      Sql.named('''
        SELECT id::text, name, price_minor, trim(currency) AS currency,
               status, inventory_quantity, metadata
        FROM products
        WHERE tenant_id = @tenant AND site_id = @site AND id = @id
        LIMIT 1
      '''),
      parameters: {'tenant': tenant, 'site': site, 'id': prodUuid},
    );
    if (prodRows.isEmpty) continue;
    final pCol = prodRows.first.toColumnMap();
    if (pCol['status'] == 'archived') continue;

    var unitPrice = (pCol['price_minor'] as num?)?.toInt() ?? 0;
    final itemCurrency = pCol['currency']?.toString().trim() ?? 'VND';
    currency = itemCurrency;
    final baseName = pCol['name']?.toString() ?? 'Sản phẩm';
    var displayName = baseName;
    String? packageName;

    if (pkgUuid != null) {
      final pkgRows = await db.execute(
        Sql.named('''
          SELECT id::text, name, price_minor
          FROM product_packages
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND product_id = @product
            AND id = @pkg
            AND status = 'active'
          LIMIT 1
        '''),
        parameters: {
          'tenant': tenant,
          'site': site,
          'product': prodUuid,
          'pkg': pkgUuid,
        },
      );
      if (pkgRows.isEmpty) continue;
      final pkgCol = pkgRows.first.toColumnMap();
      packageName = pkgCol['name']?.toString();
      unitPrice = (pkgCol['price_minor'] as num?)?.toInt() ?? unitPrice;
      if (packageName != null && packageName.isNotEmpty) {
        displayName = '$baseName ($packageName)';
      }
    }

    final meta = SiteResolver.decodeMap(pCol['metadata']);
    final lineTotal = unitPrice * qty;
    subtotal += lineTotal;
    final itemKey =
        pkgIdStr != null ? '$prodIdStr::$pkgIdStr' : prodIdStr!;

    hydratedItems.add(<String, dynamic>{
      'itemKey': itemKey,
      'productId': prodIdStr,
      if (pkgIdStr != null) 'packageId': pkgIdStr,
      'name': displayName,
      'productName': baseName,
      if (packageName != null) 'packageName': packageName,
      'imageId': meta['imageId']?.toString() ?? '',
      'quantity': qty,
      'unitPrice': unitPrice,
      'lineTotal': lineTotal,
      'currency': itemCurrency,
      'status': pCol['status']?.toString() ?? 'active',
      'inventoryQuantity': (pCol['inventory_quantity'] as num?)?.toInt(),
    });
  }

  return (items: hydratedItems, subtotal: subtotal, currency: currency);
}

Future<Map<String, dynamic>> buildHydratedCart(
  Session db, {
  required UuidValue tenant,
  required ResolvedSite site,
  required String userId,
}) async {
  final allCarts = SiteResolver.decodeMap(site.settings['activeCarts']);
  final userCart = SiteResolver.decodeMap(allCarts[userId]);
  final rawItems = SiteResolver.decodeMapList(userCart['items']);
  final voucherCode = stringValue(userCart['voucherCode']) ?? '';

  final hydrated = await _hydrateItemsOnly(
    db,
    tenant: tenant,
    site: site.uuid,
    rawItems: rawItems,
  );

  var discount = 0;
  var voucherValid = false;
  String? voucherMessage;
  if (voucherCode.isNotEmpty && hydrated.items.isNotEmpty) {
    final eval = await VoucherCalculator.evaluateCode(
      db,
      tenant: tenant,
      site: site.uuid,
      siteSettings: site.settings,
      code: voucherCode,
      subtotalMinor: hydrated.subtotal,
    );
    if (eval.valid) {
      discount = eval.discountMinor;
      voucherValid = true;
    } else {
      voucherMessage = eval.errorMessage;
    }
  }

  final total = (hydrated.subtotal - discount).clamp(0, hydrated.subtotal);
  final itemCount = hydrated.items.fold<int>(
    0,
    (sum, item) => sum + ((item['quantity'] as num?)?.toInt() ?? 0),
  );

  return <String, dynamic>{
    'items': hydrated.items,
    'itemCount': itemCount,
    'subtotal': hydrated.subtotal,
    'discount': discount,
    'voucherCode': voucherCode,
    'voucherValid': voucherValid,
    if (voucherMessage != null) 'voucherMessage': voucherMessage,
    'total': total,
    'currency': hydrated.currency,
  };
}
