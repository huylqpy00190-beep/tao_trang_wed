import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }
  if (!hasPermission(context, 'analytics.read')) {
    return errorResponse(
      'forbidden',
      'analytics.read permission required',
      403,
    );
  }

  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: params['siteId'],
  );
  final days = (int.tryParse(params['days'] ?? '') ?? 7).clamp(7, 30);

  final kpiRows = await db.execute(
    Sql.named('''
      SELECT
        (
          SELECT COALESCE(SUM(total_minor), 0)::bigint
          FROM orders
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND status NOT IN ('cancelled', 'refunded')
        ) AS total_revenue_minor,
        (
          SELECT COALESCE(SUM(total_minor), 0)::bigint
          FROM orders
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND status IN ('paid', 'fulfilled')
        ) AS paid_revenue_minor,
        (
          SELECT COUNT(*)::int
          FROM orders
          WHERE tenant_id = @tenant AND site_id = @site
        ) AS total_orders,
        (
          SELECT COUNT(*)::int
          FROM bookings
          WHERE tenant_id = @tenant AND site_id = @site
        ) AS total_bookings,
        (
          SELECT COUNT(*)::int
          FROM bookings
          WHERE tenant_id = @tenant AND site_id = @site AND status = 'pending'
        ) AS pending_bookings,
        (
          SELECT COUNT(*)::int
          FROM customers
          WHERE tenant_id = @tenant AND site_id = @site AND status <> 'archived'
        ) AS total_customers,
        (
          SELECT COUNT(*)::int
          FROM products
          WHERE tenant_id = @tenant AND site_id = @site AND status = 'active'
        ) AS active_products,
        (
          SELECT COUNT(*)::int
          FROM vouchers
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND status = 'active'
            AND (ends_at IS NULL OR ends_at >= now())
        ) AS active_vouchers
    '''),
    parameters: {'tenant': tenant, 'site': site.uuid},
  );
  final kpiCol = kpiRows.first.toColumnMap();

  final orderStatusRows = await db.execute(
    Sql.named('''
      SELECT status, COUNT(*)::int AS cnt
      FROM orders
      WHERE tenant_id = @tenant AND site_id = @site
      GROUP BY status
    '''),
    parameters: {'tenant': tenant, 'site': site.uuid},
  );
  final ordersByStatus = <String, int>{
    'pending': 0,
    'confirmed': 0,
    'paid': 0,
    'fulfilled': 0,
    'cancelled': 0,
    'refunded': 0,
  };
  for (final r in orderStatusRows) {
    final c = r.toColumnMap();
    final key = c['status']?.toString() ?? '';
    if (ordersByStatus.containsKey(key)) {
      ordersByStatus[key] = (c['cnt'] as num?)?.toInt() ?? 0;
    }
  }

  final bookingStatusRows = await db.execute(
    Sql.named('''
      SELECT status, COUNT(*)::int AS cnt
      FROM bookings
      WHERE tenant_id = @tenant AND site_id = @site
      GROUP BY status
    '''),
    parameters: {'tenant': tenant, 'site': site.uuid},
  );
  final bookingsByStatus = <String, int>{
    'pending': 0,
    'confirmed': 0,
    'completed': 0,
    'cancelled': 0,
    'no_show': 0,
  };
  for (final r in bookingStatusRows) {
    final c = r.toColumnMap();
    final key = c['status']?.toString() ?? '';
    if (bookingsByStatus.containsKey(key)) {
      bookingsByStatus[key] = (c['cnt'] as num?)?.toInt() ?? 0;
    }
  }

  final nowVn = DateTime.now().toUtc().add(const Duration(hours: 7));
  final todayLocalMidnight = DateTime.utc(nowVn.year, nowVn.month, nowVn.day);
  final startLocalMidnight = todayLocalMidnight.subtract(
    Duration(days: days - 1),
  );
  final startUtc = startLocalMidnight.subtract(const Duration(hours: 7));

  final recentOrders = await db.execute(
    Sql.named('''
      SELECT created_at, total_minor, status
      FROM orders
      WHERE tenant_id = @tenant
        AND site_id = @site
        AND created_at >= @startUtc
    '''),
    parameters: {
      'tenant': tenant,
      'site': site.uuid,
      'startUtc': startUtc,
    },
  );

  final recentBookings = await db.execute(
    Sql.named('''
      SELECT created_at, starts_at, status
      FROM bookings
      WHERE tenant_id = @tenant
        AND site_id = @site
        AND (created_at >= @startUtc OR starts_at >= @startUtc)
    '''),
    parameters: {
      'tenant': tenant,
      'site': site.uuid,
      'startUtc': startUtc,
    },
  );

  final revenueByDay = <String, int>{};
  final ordersCountByDay = <String, int>{};
  final bookingsCountByDay = <String, int>{};

  for (var i = 0; i < days; i++) {
    final d = startLocalMidnight.add(Duration(days: i));
    final key = _ymd(d);
    revenueByDay[key] = 0;
    ordersCountByDay[key] = 0;
    bookingsCountByDay[key] = 0;
  }

  for (final r in recentOrders) {
    final col = r.toColumnMap();
    final createdUtc = (col['created_at'] as DateTime).toUtc();
    final local = createdUtc.add(const Duration(hours: 7));
    final key = _ymd(local);
    if (!ordersCountByDay.containsKey(key)) continue;
    ordersCountByDay[key] = (ordersCountByDay[key] ?? 0) + 1;
    final st = col['status']?.toString() ?? '';
    if (st != 'cancelled' && st != 'refunded') {
      revenueByDay[key] =
          (revenueByDay[key] ?? 0) + ((col['total_minor'] as num?)?.toInt() ?? 0);
    }
  }

  for (final r in recentBookings) {
    final col = r.toColumnMap();
    final st = col['status']?.toString() ?? '';
    if (st == 'cancelled') continue;
    final refTime = (col['starts_at'] as DateTime).toUtc();
    final local = refTime.add(const Duration(hours: 7));
    final key = _ymd(local);
    if (bookingsCountByDay.containsKey(key)) {
      bookingsCountByDay[key] = (bookingsCountByDay[key] ?? 0) + 1;
    }
  }

  final dailySeries = <Map<String, dynamic>>[];
  for (var i = 0; i < days; i++) {
    final d = startLocalMidnight.add(Duration(days: i));
    final key = _ymd(d);
    final label =
        '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}';
    dailySeries.add(<String, dynamic>{
      'date': key,
      'label': label,
      'revenueMinor': revenueByDay[key] ?? 0,
      'orderCount': ordersCountByDay[key] ?? 0,
      'bookingCount': bookingsCountByDay[key] ?? 0,
    });
  }

  final topProductRows = await db.execute(
    Sql.named('''
      SELECT oi.product_id::text AS product_id,
             MAX(oi.product_name_snapshot) AS product_name,
             COALESCE(SUM(oi.quantity), 0)::int AS quantity_sold,
             COALESCE(SUM(oi.line_total_minor), 0)::bigint AS revenue_minor
      FROM order_items oi
      JOIN orders o
        ON o.id = oi.order_id
       AND o.tenant_id = oi.tenant_id
       AND o.site_id = oi.site_id
      WHERE oi.tenant_id = @tenant
        AND oi.site_id = @site
        AND o.status NOT IN ('cancelled', 'refunded')
      GROUP BY oi.product_id
      ORDER BY revenue_minor DESC, quantity_sold DESC
      LIMIT 5
    '''),
    parameters: {'tenant': tenant, 'site': site.uuid},
  );

  final topProducts = topProductRows.map((r) {
    final col = r.toColumnMap();
    return <String, dynamic>{
      'productId': col['product_id']?.toString() ?? '',
      'name': col['product_name']?.toString() ?? 'Sản phẩm',
      'quantitySold': (col['quantity_sold'] as num?)?.toInt() ?? 0,
      'revenueMinor': (col['revenue_minor'] as num?)?.toInt() ?? 0,
    };
  }).toList();

  return jsonResponse({
    'siteId': site.id,
    'days': days,
    'kpis': <String, dynamic>{
      'totalRevenueMinor': (kpiCol['total_revenue_minor'] as num?)?.toInt() ?? 0,
      'paidRevenueMinor': (kpiCol['paid_revenue_minor'] as num?)?.toInt() ?? 0,
      'totalOrders': (kpiCol['total_orders'] as num?)?.toInt() ?? 0,
      'totalBookings': (kpiCol['total_bookings'] as num?)?.toInt() ?? 0,
      'pendingBookings': (kpiCol['pending_bookings'] as num?)?.toInt() ?? 0,
      'totalCustomers': (kpiCol['total_customers'] as num?)?.toInt() ?? 0,
      'activeProducts': (kpiCol['active_products'] as num?)?.toInt() ?? 0,
      'activeVouchers': (kpiCol['active_vouchers'] as num?)?.toInt() ?? 0,
    },
    'ordersByStatus': ordersByStatus,
    'bookingsByStatus': bookingsByStatus,
    'dailySeries': dailySeries,
    'topProducts': topProducts,
  });
}

String _ymd(DateTime dt) =>
    '${dt.year.toString().padLeft(4, '0')}-${dt.month.toString().padLeft(2, '0')}-${dt.day.toString().padLeft(2, '0')}';
