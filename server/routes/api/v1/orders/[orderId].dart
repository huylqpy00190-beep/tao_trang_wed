import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';
import '../orders.dart' show allowedOrderStatuses, normalizeOrderRow;

class _OrderStateConflict implements Exception {
  const _OrderStateConflict(this.code, this.message, this.statusCode);
  final String code;
  final String message;
  final int statusCode;
}

Future<Response> onRequest(RequestContext context, String orderId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (!hasPermission(context, 'commerce.manage')) {
    return errorResponse(
      'forbidden',
      'commerce.manage permission required',
      403,
    );
  }
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final orderUuid = SiteResolver.tryUuid(orderId);
  if (orderUuid == null) {
    return errorResponse('invalid_id', 'orderId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final row = await _fetchOrder(db, tenant: tenant, orderUuid: orderUuid);
    if (row == null) {
      return errorResponse('not_found', 'Không tìm thấy đơn hàng.', 404);
    }
    return jsonResponse({'order': normalizeOrderRow(row)});
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'GET or PUT required', 405);
  }

  final body = await readJson(context);
  final nextStatus = stringValue(body?['status']);
  if (nextStatus == null || !allowedOrderStatuses.contains(nextStatus)) {
    return errorResponse(
      'invalid_status',
      'Trạng thái đơn hàng không hợp lệ.',
      400,
    );
  }

  var found = true;
  try {
    await db.runTx((tx) async {
      final existing = await tx.execute(
        Sql.named('''
          SELECT id::text, site_id::text, status, customer_snapshot
          FROM orders
          WHERE tenant_id = @tenant AND id = @id
          LIMIT 1
          FOR UPDATE
        '''),
        parameters: {'tenant': tenant, 'id': orderUuid},
      );
      if (existing.isEmpty) {
        found = false;
        return;
      }

      final col = existing.first.toColumnMap();
      final prevStatus = col['status']?.toString() ?? 'pending';
      final siteUuid = UuidValue.fromString(col['site_id'].toString());
      final customerSnap = SiteResolver.decodeMap(col['customer_snapshot']);
      final voucherCode = stringValue(customerSnap['voucherCode']);

      if (prevStatus != 'cancelled' && nextStatus == 'cancelled') {
        final itemRows = await tx.execute(
          Sql.named('''
            SELECT product_id::text, SUM(quantity)::int AS qty
            FROM order_items
            WHERE tenant_id = @tenant AND site_id = @site AND order_id = @order
            GROUP BY product_id
          '''),
          parameters: {'tenant': tenant, 'site': siteUuid, 'order': orderUuid},
        );
        for (final itemRow in itemRows) {
          final iCol = itemRow.toColumnMap();
          final prodUuid = SiteResolver.tryUuid(iCol['product_id']?.toString());
          final qty = (iCol['qty'] as num?)?.toInt() ?? 0;
          if (prodUuid != null && qty > 0) {
            await tx.execute(
              Sql.named('''
                UPDATE products
                SET inventory_quantity = CASE
                      WHEN inventory_quantity IS NULL THEN NULL
                      ELSE inventory_quantity + @qty
                    END,
                    status = CASE
                      WHEN status = 'out_of_stock'
                           AND inventory_quantity IS NOT NULL
                           AND (inventory_quantity + @qty) > 0
                      THEN 'active'
                      ELSE status
                    END,
                    updated_at = now()
                WHERE tenant_id = @tenant AND site_id = @site AND id = @id
              '''),
              parameters: {
                'tenant': tenant,
                'site': siteUuid,
                'id': prodUuid,
                'qty': qty,
              },
            );
          }
        }

        if (voucherCode != null) {
          await tx.execute(
            Sql.named('''
              UPDATE vouchers
              SET usage_count = GREATEST(0, usage_count - 1)
              WHERE tenant_id = @tenant
                AND site_id = @site
                AND upper(code) = @code
            '''),
            parameters: {
              'tenant': tenant,
              'site': siteUuid,
              'code': voucherCode.toUpperCase(),
            },
          );
        }
      } else if (prevStatus == 'cancelled' && nextStatus != 'cancelled') {
        // Re-activating a cancelled order must re-verify & re-deduct stock + voucher usage
        final itemRows = await tx.execute(
          Sql.named('''
            SELECT product_id::text,
                   MAX(product_name_snapshot) AS snap_name,
                   SUM(quantity)::int AS qty
            FROM order_items
            WHERE tenant_id = @tenant AND site_id = @site AND order_id = @order
            GROUP BY product_id
          '''),
          parameters: {'tenant': tenant, 'site': siteUuid, 'order': orderUuid},
        );
        for (final itemRow in itemRows) {
          final iCol = itemRow.toColumnMap();
          final prodUuid = SiteResolver.tryUuid(iCol['product_id']?.toString());
          final qty = (iCol['qty'] as num?)?.toInt() ?? 0;
          final snapName = iCol['snap_name']?.toString() ?? 'Sản phẩm';
          if (prodUuid == null || qty <= 0) continue;

          final prodRows = await tx.execute(
            Sql.named('''
              SELECT name, inventory_quantity
              FROM products
              WHERE tenant_id = @tenant AND site_id = @site AND id = @id
              FOR UPDATE
            '''),
            parameters: {'tenant': tenant, 'site': siteUuid, 'id': prodUuid},
          );
          if (prodRows.isEmpty) continue;
          final pCol = prodRows.first.toColumnMap();
          final inv = (pCol['inventory_quantity'] as num?)?.toInt();
          if (inv != null && inv < qty) {
            throw _OrderStateConflict(
              'insufficient_stock',
              'Không đủ tồn kho để khôi phục đơn đã hủy cho "${pCol['name'] ?? snapName}" (còn $inv, cần $qty).',
              409,
            );
          }
          await tx.execute(
            Sql.named('''
              UPDATE products
              SET inventory_quantity = CASE
                    WHEN inventory_quantity IS NULL THEN NULL
                    ELSE GREATEST(0, inventory_quantity - @qty)
                  END,
                  status = CASE
                    WHEN inventory_quantity IS NOT NULL
                         AND (inventory_quantity - @qty) <= 0
                    THEN 'out_of_stock'
                    ELSE status
                  END,
                  updated_at = now()
              WHERE tenant_id = @tenant AND site_id = @site AND id = @id
            '''),
            parameters: {
              'tenant': tenant,
              'site': siteUuid,
              'id': prodUuid,
              'qty': qty,
            },
          );
        }

        if (voucherCode != null) {
          final vRows = await tx.execute(
            Sql.named('''
              SELECT id, usage_limit, usage_count
              FROM vouchers
              WHERE tenant_id = @tenant
                AND site_id = @site
                AND upper(code) = @code
              LIMIT 1
              FOR UPDATE
            '''),
            parameters: {
              'tenant': tenant,
              'site': siteUuid,
              'code': voucherCode.toUpperCase(),
            },
          );
          if (vRows.isNotEmpty) {
            final vCol = vRows.first.toColumnMap();
            final limit = (vCol['usage_limit'] as num?)?.toInt();
            final count = (vCol['usage_count'] as num?)?.toInt() ?? 0;
            if (limit != null && count >= limit) {
              throw _OrderStateConflict(
                'voucher_exhausted',
                'Mã giảm giá "$voucherCode" của đơn này đã hết lượt dùng, không thể khôi phục đơn đã hủy.',
                409,
              );
            }
            await tx.execute(
              Sql.named('''
                UPDATE vouchers
                SET usage_count = usage_count + 1
                WHERE tenant_id = @tenant
                  AND site_id = @site
                  AND upper(code) = @code
              '''),
              parameters: {
                'tenant': tenant,
                'site': siteUuid,
                'code': voucherCode.toUpperCase(),
              },
            );
          }
        }
      }

      await tx.execute(
        Sql.named('''
          UPDATE orders
          SET status = @status,
              updated_at = now()
          WHERE tenant_id = @tenant AND id = @id
        '''),
        parameters: {'tenant': tenant, 'id': orderUuid, 'status': nextStatus},
      );
    });
  } on _OrderStateConflict catch (err) {
    return errorResponse(err.code, err.message, err.statusCode);
  }

  if (!found) {
    return errorResponse('not_found', 'Không tìm thấy đơn hàng.', 404);
  }

  final updatedRow = await _fetchOrder(
    db,
    tenant: tenant,
    orderUuid: orderUuid,
  );
  return jsonResponse({'order': normalizeOrderRow(updatedRow!)});
}

Future<ResultRow?> _fetchOrder(
  Session db, {
  required UuidValue tenant,
  required UuidValue orderUuid,
}) async {
  final rows = await db.execute(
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
      WHERE o.tenant_id = @tenant AND o.id = @id
      LIMIT 1
    '''),
    parameters: {'tenant': tenant, 'id': orderUuid},
  );
  return rows.isEmpty ? null : rows.first;
}
