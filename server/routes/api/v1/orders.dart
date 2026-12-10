import 'dart:convert';
import 'dart:math';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/site_resolver.dart';
import '../../../services/voucher_calculator.dart';

const _uuid = Uuid();
const allowedOrderStatuses = {
  'pending',
  'confirmed',
  'paid',
  'fulfilled',
  'cancelled',
  'refunded',
};

class _CheckoutException implements Exception {
  const _CheckoutException(this.code, this.message, this.statusCode);
  final String code;
  final String message;
  final int statusCode;
}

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
    if (!hasPermission(context, 'commerce.manage')) {
      return errorResponse(
        'forbidden',
        'commerce.manage permission required',
        403,
      );
    }
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: params['siteId'],
    );
    final status = stringValue(params['status']);
    final query = stringValue(params['q']);
    final limit = (int.tryParse(params['limit'] ?? '') ?? 100).clamp(1, 300);
    final filterStatus =
        status != null && status != 'all' && allowedOrderStatuses.contains(status);

    final rows = await db.execute(
      Sql.named('''
        SELECT o.id::text,
               o.site_id::text,
               o.customer_id::text,
               o.order_number,
               o.status,
               o.subtotal_minor,
               o.total_minor,
               trim(o.currency) AS currency,
               o.customer_snapshot,
               o.created_at,
               o.updated_at,
               COALESCE(
                 (
                   SELECT json_agg(
                     json_build_object(
                       'id', oi.id::text,
                       'productId', oi.product_id::text,
                       'name', oi.product_name_snapshot,
                       'quantity', oi.quantity,
                       'unitPriceMinor', oi.unit_price_minor,
                       'lineTotalMinor', oi.line_total_minor
                     )
                     ORDER BY oi.id ASC
                   )
                   FROM order_items oi
                   WHERE oi.tenant_id = o.tenant_id
                     AND oi.site_id = o.site_id
                     AND oi.order_id = o.id
                 ),
                 '[]'::json
               ) AS items
        FROM orders o
        WHERE o.tenant_id = @tenant
          AND o.site_id = @site
          AND (@filterStatus::boolean = false OR o.status = @status)
          AND (
            @filterQuery::boolean = false
            OR o.order_number ILIKE @pattern
            OR COALESCE(o.customer_snapshot->>'fullName', '') ILIKE @pattern
            OR COALESCE(o.customer_snapshot->>'phone', '') ILIKE @pattern
            OR COALESCE(o.customer_snapshot->>'email', '') ILIKE @pattern
          )
        ORDER BY o.created_at DESC
        LIMIT @limit
      '''),
      parameters: {
        'tenant': tenant,
        'site': site.uuid,
        'filterStatus': filterStatus,
        'status': status ?? '',
        'filterQuery': query != null,
        'pattern': '%${query ?? ''}%',
        'limit': limit,
      },
    );

    final orders = rows.map(normalizeOrderRow).toList();
    return jsonResponse({'siteId': site.id, 'orders': orders});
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
  final hasExplicitItems = body?['items'] is List;
  final rawItems = hasExplicitItems
      ? SiteResolver.decodeMapList(body?['items'])
      : SiteResolver.decodeMapList(userCart['items']);

  if (rawItems.isEmpty) {
    return errorResponse(
      'empty_cart',
      'Giỏ hàng đang trống. Vui lòng thêm sản phẩm trước khi thanh toán.',
      400,
    );
  }

  final customerMap = SiteResolver.decodeMap(body?['customer']);
  final fullName =
      stringValue(customerMap['fullName']) ??
      stringValue(body?['fullName']) ??
      'Khách mua hàng';
  final email = stringValue(customerMap['email']) ?? stringValue(body?['email']);
  final phone = stringValue(customerMap['phone']) ?? stringValue(body?['phone']);
  final address =
      stringValue(customerMap['address']) ?? stringValue(body?['address']);
  final notes = stringValue(customerMap['notes']) ?? stringValue(body?['notes']);

  final explicitVoucher = body?.containsKey('voucherCode') == true
      ? (body?['voucherCode']?.toString().trim() ?? '')
      : (stringValue(userCart['voucherCode']) ?? '');

  late String createdOrderId;

  try {
    await db.runTx((tx) async {
      final preparedLines = <({
        UuidValue productId,
        String snapshotName,
        int quantity,
        int unitPrice,
        int lineTotal,
      })>[];

      final qtyByProduct = <String, int>{};
      for (final raw in rawItems) {
        final pid = raw['productId']?.toString() ?? '';
        final qty = ((raw['quantity'] as num?)?.toInt() ?? 1).clamp(1, 999);
        if (pid.isNotEmpty) {
          qtyByProduct[pid] = (qtyByProduct[pid] ?? 0) + qty;
        }
      }

      var subtotalMinor = 0;
      var currency = 'VND';

      for (final raw in rawItems) {
        final prodIdStr = stringValue(raw['productId']);
        final prodUuid = SiteResolver.tryUuid(prodIdStr);
        if (prodUuid == null) {
          throw const _CheckoutException(
            'invalid_item',
            'Sản phẩm trong giỏ hàng không hợp lệ.',
            400,
          );
        }
        final pkgIdStr = stringValue(raw['packageId']);
        final pkgUuid = SiteResolver.tryUuid(pkgIdStr);
        final qty = ((raw['quantity'] as num?)?.toInt() ?? 1).clamp(1, 999);

        final prodRows = await tx.execute(
          Sql.named('''
            SELECT id::text, name, price_minor, trim(currency) AS currency,
                   status, inventory_quantity
            FROM products
            WHERE tenant_id = @tenant AND site_id = @site AND id = @id
            LIMIT 1
            FOR UPDATE
          '''),
          parameters: {'tenant': tenant, 'site': site.uuid, 'id': prodUuid},
        );
        if (prodRows.isEmpty) {
          throw const _CheckoutException(
            'product_not_found',
            'Một sản phẩm trong đơn không còn tồn tại.',
            404,
          );
        }
        final pCol = prodRows.first.toColumnMap();
        final prodName = pCol['name']?.toString() ?? 'Sản phẩm';
        if (pCol['status'] != 'active') {
          throw _CheckoutException(
            'product_unavailable',
            'Sản phẩm "$prodName" hiện hết hàng hoặc ngừng bán.',
            409,
          );
        }

        final totalNeededForProd = qtyByProduct[prodIdStr!] ?? qty;
        final inv = (pCol['inventory_quantity'] as num?)?.toInt();
        if (inv != null && totalNeededForProd > inv) {
          throw _CheckoutException(
            'insufficient_stock',
            'Sản phẩm "$prodName" chỉ còn $inv sản phẩm trong kho.',
            409,
          );
        }

        var unitPrice = (pCol['price_minor'] as num?)?.toInt() ?? 0;
        currency = pCol['currency']?.toString().trim() ?? 'VND';
        var snapshotName = prodName;

        if (pkgUuid != null) {
          final pkgRows = await tx.execute(
            Sql.named('''
              SELECT name, price_minor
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
              'product': prodUuid,
              'pkg': pkgUuid,
            },
          );
          if (pkgRows.isEmpty) {
            throw _CheckoutException(
              'package_not_found',
              'Gói dịch vụ của "$prodName" không còn khả dụng.',
              404,
            );
          }
          final pkgCol = pkgRows.first.toColumnMap();
          final pkgName = pkgCol['name']?.toString() ?? '';
          unitPrice = (pkgCol['price_minor'] as num?)?.toInt() ?? unitPrice;
          if (pkgName.isNotEmpty) {
            snapshotName = '$prodName ($pkgName)';
          }
        }

        final lineTotal = unitPrice * qty;
        subtotalMinor += lineTotal;
        preparedLines.add((
          productId: prodUuid,
          snapshotName: snapshotName,
          quantity: qty,
          unitPrice: unitPrice,
          lineTotal: lineTotal,
        ));
      }

      for (final entry in qtyByProduct.entries) {
        final prodUuid = SiteResolver.tryUuid(entry.key);
        if (prodUuid == null) continue;
        await tx.execute(
          Sql.named('''
            UPDATE products
            SET inventory_quantity = CASE
                  WHEN inventory_quantity IS NULL THEN NULL
                  ELSE GREATEST(0, inventory_quantity - @qty)
                END,
                status = CASE
                  WHEN inventory_quantity IS NOT NULL AND (inventory_quantity - @qty) <= 0
                  THEN 'out_of_stock'
                  ELSE status
                END,
                updated_at = now()
            WHERE tenant_id = @tenant AND site_id = @site AND id = @id
          '''),
          parameters: {
            'tenant': tenant,
            'site': site.uuid,
            'id': prodUuid,
            'qty': entry.value,
          },
        );
      }

      var discountMinor = 0;
      String? appliedVoucherCode;
      if (explicitVoucher.isNotEmpty) {
        final eval = await VoucherCalculator.evaluateCode(
          tx,
          tenant: tenant,
          site: site.uuid,
          siteSettings: site.settings,
          code: explicitVoucher,
          subtotalMinor: subtotalMinor,
          forUpdate: true,
        );
        if (!eval.valid) {
          throw _CheckoutException(
            'invalid_voucher',
            eval.errorMessage ?? 'Mã giảm giá không hợp lệ.',
            400,
          );
        }
        discountMinor = eval.discountMinor;
        appliedVoucherCode = eval.voucher?['code']?.toString() ??
            explicitVoucher.toUpperCase();
        final voucherId = SiteResolver.tryUuid(
          eval.voucher?['id']?.toString(),
        );
        if (voucherId != null) {
          await tx.execute(
            Sql.named('''
              UPDATE vouchers
              SET usage_count = usage_count + 1
              WHERE tenant_id = @tenant AND site_id = @site AND id = @id
            '''),
            parameters: {
              'tenant': tenant,
              'site': site.uuid,
              'id': voucherId,
            },
          );
        }
      }

      final totalMinor =
          (subtotalMinor - discountMinor).clamp(0, subtotalMinor);

      final upsertedCustomer = await SiteResolver.upsertCustomer(
        tx,
        tenant: tenant,
        site: site.uuid,
        fullName: fullName,
        email: email,
        phone: phone,
        address: address,
        notes: notes,
      );

      final customerSnapshot = <String, dynamic>{
        ...upsertedCustomer.snapshot,
        if (appliedVoucherCode != null) 'voucherCode': appliedVoucherCode,
        'discountMinor': discountMinor,
      };

      final orderNumber = _generateOrderNumber();
      createdOrderId = _uuid.v4();
      final orderUuid = UuidValue.fromString(createdOrderId);

      await tx.execute(
        Sql.named('''
          INSERT INTO orders(
            id, tenant_id, site_id, customer_id, order_number, status,
            subtotal_minor, total_minor, currency, customer_snapshot
          )
          VALUES (
            @id, @tenant, @site, @customer, @orderNumber, 'pending',
            @subtotal, @total, @currency, @snapshot::jsonb
          )
        '''),
        parameters: {
          'id': orderUuid,
          'tenant': tenant,
          'site': site.uuid,
          'customer': UuidValue.fromString(upsertedCustomer.customerId),
          'orderNumber': orderNumber,
          'subtotal': subtotalMinor,
          'total': totalMinor,
          'currency': currency,
          'snapshot': jsonEncode(customerSnapshot),
        },
      );

      for (final line in preparedLines) {
        await tx.execute(
          Sql.named('''
            INSERT INTO order_items(
              id, tenant_id, site_id, order_id, product_id,
              product_name_snapshot, quantity, unit_price_minor, line_total_minor
            )
            VALUES (
              @id, @tenant, @site, @order, @product,
              @name, @qty, @unitPrice, @lineTotal
            )
          '''),
          parameters: {
            'id': UuidValue.fromString(_uuid.v4()),
            'tenant': tenant,
            'site': site.uuid,
            'order': orderUuid,
            'product': line.productId,
            'name': line.snapshotName,
            'qty': line.quantity,
            'unitPrice': line.unitPrice,
            'lineTotal': line.lineTotal,
          },
        );
      }

      if (body?['clearCart'] != false) {
        allCarts[userId] = <String, dynamic>{
          'items': const <Map<String, dynamic>>[],
          'voucherCode': '',
          'updatedAt': DateTime.now().toUtc().toIso8601String(),
        };
        await SiteResolver.patchSettingsKey(
          tx,
          tenant: tenant,
          site: site.uuid,
          key: 'activeCarts',
          value: allCarts,
        );
      }
    });
  } on _CheckoutException catch (err) {
    return errorResponse(err.code, err.message, err.statusCode);
  }

  final createdRows = await db.execute(
    Sql.named('''
      SELECT o.id::text, o.site_id::text, o.customer_id::text, o.order_number,
             o.status, o.subtotal_minor, o.total_minor, trim(o.currency) AS currency,
             o.customer_snapshot, o.created_at, o.updated_at,
             COALESCE(
               (
                 SELECT json_agg(
                   json_build_object(
                     'id', oi.id::text,
                     'productId', oi.product_id::text,
                     'name', oi.product_name_snapshot,
                     'quantity', oi.quantity,
                     'unitPriceMinor', oi.unit_price_minor,
                     'lineTotalMinor', oi.line_total_minor
                   )
                   ORDER BY oi.id ASC
                 )
                 FROM order_items oi
                 WHERE oi.tenant_id = o.tenant_id
                   AND oi.site_id = o.site_id
                   AND oi.order_id = o.id
               ),
               '[]'::json
             ) AS items
      FROM orders o
      WHERE o.id = @id AND o.tenant_id = @tenant
    '''),
    parameters: {
      'id': UuidValue.fromString(createdOrderId),
      'tenant': tenant,
    },
  );

  return jsonResponse(
    {'siteId': site.id, 'order': normalizeOrderRow(createdRows.first)},
    statusCode: 201,
  );
}

String _generateOrderNumber() {
  final now = DateTime.now().toUtc();
  final y = now.year.toString().padLeft(4, '0');
  final m = now.month.toString().padLeft(2, '0');
  final d = now.day.toString().padLeft(2, '0');
  final rand = (1000 + Random.secure().nextInt(9000)).toString();
  return 'ORD-$y$m$d-$rand';
}

Map<String, dynamic> normalizeOrderRow(ResultRow row) {
  final col = row.toColumnMap();
  final snapshot = SiteResolver.decodeMap(col['customer_snapshot']);
  final subtotalMinor = (col['subtotal_minor'] as num?)?.toInt() ?? 0;
  final totalMinor = (col['total_minor'] as num?)?.toInt() ?? 0;
  final discountMinor =
      (snapshot['discountMinor'] as num?)?.toInt() ??
      (subtotalMinor - totalMinor).clamp(0, subtotalMinor);
  final items = SiteResolver.decodeMapList(col['items']);

  return <String, dynamic>{
    'id': col['id']?.toString() ?? '',
    'siteId': col['site_id']?.toString() ?? '',
    'customerId': col['customer_id']?.toString(),
    'orderNumber': col['order_number']?.toString() ?? '',
    'status': col['status']?.toString() ?? 'pending',
    'subtotalMinor': subtotalMinor,
    'discountMinor': discountMinor,
    'totalMinor': totalMinor,
    'currency': col['currency']?.toString().trim() ?? 'VND',
    'voucherCode': snapshot['voucherCode']?.toString() ?? '',
    'customer': <String, dynamic>{
      'fullName': snapshot['fullName']?.toString() ?? 'Khách lẻ',
      'email': snapshot['email']?.toString() ?? '',
      'phone': snapshot['phone']?.toString() ?? '',
      'address': snapshot['address']?.toString() ?? '',
      'notes': snapshot['notes']?.toString() ?? '',
    },
    'items': items,
    'createdAt': SiteResolver.isoOrNull(col['created_at']),
    'updatedAt': SiteResolver.isoOrNull(col['updated_at']),
  };
}
