import 'dart:convert';
import 'dart:math';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../../core/http.dart';
import '../../../../../../services/public_site_lookup.dart';
import '../../../../../../services/site_resolver.dart';
import '../../../../../../services/voucher_calculator.dart';

const _uuid = Uuid();

Future<Response> onRequest(RequestContext context, String siteSlug) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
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

  final body = await readJson(context);
  final rawItems = SiteResolver.decodeMapList(body?['items']);
  if (rawItems.isEmpty) {
    return errorResponse(
      'empty_cart',
      'Giỏ hàng đang trống. Vui lòng chọn sản phẩm hoặc gói dịch vụ.',
      400,
    );
  }

  final customerMap = SiteResolver.decodeMap(body?['customer']);
  final fullName =
      stringValue(customerMap['fullName']) ??
      stringValue(body?['fullName']) ??
      '';
  final phone =
      stringValue(customerMap['phone']) ?? stringValue(body?['phone']);
  final email =
      stringValue(customerMap['email']) ?? stringValue(body?['email']);
  final address =
      stringValue(customerMap['address']) ?? stringValue(body?['address']);
  final notes =
      stringValue(customerMap['notes']) ?? stringValue(body?['notes']);
  final voucherCode = stringValue(body?['voucherCode']) ?? '';

  if (fullName.isEmpty) {
    return errorResponse(
      'invalid_customer',
      'Vui lòng nhập họ tên người nhận hàng.',
      400,
    );
  }
  if ((phone == null || phone.isEmpty) && (email == null || email.isEmpty)) {
    return errorResponse(
      'invalid_customer',
      'Vui lòng cung cấp số điện thoại hoặc email liên hệ.',
      400,
    );
  }

  late Map<String, dynamic> createdOrderPayload;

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
          throw const _PublicOrderException(
            'invalid_item',
            'Sản phẩm trong giỏ hàng không hợp lệ.',
            400,
          );
        }
        final pkgUuid = SiteResolver.tryUuid(stringValue(raw['packageId']));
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
          parameters: {
            'tenant': site.tenantUuid,
            'site': site.siteUuid,
            'id': prodUuid,
          },
        );
        if (prodRows.isEmpty) {
          throw const _PublicOrderException(
            'product_not_found',
            'Một sản phẩm trong giỏ hàng không còn tồn tại.',
            404,
          );
        }
        final pCol = prodRows.first.toColumnMap();
        final prodName = pCol['name']?.toString() ?? 'Sản phẩm';
        if (pCol['status'] != 'active') {
          throw _PublicOrderException(
            'product_unavailable',
            'Sản phẩm "$prodName" hiện đã hết hàng.',
            409,
          );
        }

        final totalNeeded = qtyByProduct[prodIdStr!] ?? qty;
        final inv = (pCol['inventory_quantity'] as num?)?.toInt();
        if (inv != null && totalNeeded > inv) {
          throw _PublicOrderException(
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
              'tenant': site.tenantUuid,
              'site': site.siteUuid,
              'product': prodUuid,
              'pkg': pkgUuid,
            },
          );
          if (pkgRows.isEmpty) {
            throw _PublicOrderException(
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
            'tenant': site.tenantUuid,
            'site': site.siteUuid,
            'id': prodUuid,
            'qty': entry.value,
          },
        );
      }

      var discountMinor = 0;
      String? appliedVoucherCode;
      if (voucherCode.isNotEmpty) {
        final eval = await VoucherCalculator.evaluateCode(
          tx,
          tenant: site.tenantUuid,
          site: site.siteUuid,
          siteSettings: site.allSettings,
          code: voucherCode,
          subtotalMinor: subtotalMinor,
          forUpdate: true,
        );
        if (!eval.valid) {
          throw _PublicOrderException(
            'invalid_voucher',
            eval.errorMessage ?? 'Mã giảm giá không hợp lệ.',
            400,
          );
        }
        discountMinor = eval.discountMinor;
        appliedVoucherCode = eval.voucher?['code']?.toString() ??
            voucherCode.toUpperCase();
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
              'tenant': site.tenantUuid,
              'site': site.siteUuid,
              'id': voucherId,
            },
          );
        }
      }

      final totalMinor =
          (subtotalMinor - discountMinor).clamp(0, subtotalMinor);

      final upsertedCustomer = await SiteResolver.upsertCustomer(
        tx,
        tenant: site.tenantUuid,
        site: site.siteUuid,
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
        'source': 'public_website',
      };

      final orderNumber = _generateOrderNumber();
      final orderId = _uuid.v4();
      final orderUuid = UuidValue.fromString(orderId);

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
          'tenant': site.tenantUuid,
          'site': site.siteUuid,
          'customer': UuidValue.fromString(upsertedCustomer.customerId),
          'orderNumber': orderNumber,
          'subtotal': subtotalMinor,
          'total': totalMinor,
          'currency': currency,
          'snapshot': jsonEncode(customerSnapshot),
        },
      );

      final lineMaps = <Map<String, dynamic>>[];
      for (final line in preparedLines) {
        final lineId = _uuid.v4();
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
            'id': UuidValue.fromString(lineId),
            'tenant': site.tenantUuid,
            'site': site.siteUuid,
            'order': orderUuid,
            'product': line.productId,
            'name': line.snapshotName,
            'qty': line.quantity,
            'unitPrice': line.unitPrice,
            'lineTotal': line.lineTotal,
          },
        );
        lineMaps.add(<String, dynamic>{
          'id': lineId,
          'productId': line.productId.toString(),
          'productName': line.snapshotName,
          'quantity': line.quantity,
          'unitPriceMinor': line.unitPrice,
          'lineTotalMinor': line.lineTotal,
        });
      }

      createdOrderPayload = <String, dynamic>{
        'id': orderId,
        'orderNumber': orderNumber,
        'status': 'pending',
        'subtotalMinor': subtotalMinor,
        'discountMinor': discountMinor,
        'totalMinor': totalMinor,
        'currency': currency,
        if (appliedVoucherCode != null) 'voucherCode': appliedVoucherCode,
        'customer': customerSnapshot,
        'items': lineMaps,
        'createdAt': DateTime.now().toUtc().toIso8601String(),
      };
    });
  } on _PublicOrderException catch (err) {
    return errorResponse(err.code, err.message, err.statusCode);
  }

  return jsonResponse({'order': createdOrderPayload}, statusCode: 201);
}

String _generateOrderNumber() {
  final now = DateTime.now().toUtc();
  final y = (now.year % 100).toString().padLeft(2, '0');
  final m = now.month.toString().padLeft(2, '0');
  final d = now.day.toString().padLeft(2, '0');
  final rnd = (1000 + Random().nextInt(9000)).toString();
  return 'ORD-$y$m$d-$rnd';
}

class _PublicOrderException implements Exception {
  const _PublicOrderException(this.code, this.message, this.statusCode);

  final String code;
  final String message;
  final int statusCode;
}
