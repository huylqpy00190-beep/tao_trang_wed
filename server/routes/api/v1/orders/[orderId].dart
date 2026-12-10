import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';
import '../orders.dart' show allowedOrderStatuses, normalizeOrderRow;

Future<Response> onRequest(RequestContext context, String orderId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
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
  if (!hasPermission(context, 'commerce.manage')) {
    return errorResponse(
      'forbidden',
      'commerce.manage permission required',
      403,
    );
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
  await db.runTx((tx) async {
    final existing = await tx.execute(
      Sql.named('''
        SELECT id::text, site_id::text, status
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
