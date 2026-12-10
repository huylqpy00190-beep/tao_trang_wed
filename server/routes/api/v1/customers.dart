import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }
  if (!hasPermission(context, 'commerce.manage') &&
      !hasPermission(context, 'booking.manage') &&
      !hasPermission(context, 'analytics.read')) {
    return errorResponse(
      'forbidden',
      'analytics.read, commerce.manage or booking.manage permission required',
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
  final query = stringValue(params['q']);
  final source = stringValue(params['source']) ?? 'all';
  final limit = (int.tryParse(params['limit'] ?? '') ?? 100).clamp(1, 300);

  final rows = await db.execute(
    Sql.named('''
      WITH order_stats AS (
        SELECT customer_id,
               COUNT(*)::int AS order_count,
               COALESCE(
                 SUM(total_minor) FILTER (WHERE status NOT IN ('cancelled', 'refunded')),
                 0
               )::bigint AS total_spent_minor,
               MAX(created_at) AS last_order_at
        FROM orders
        WHERE tenant_id = @tenant AND site_id = @site AND customer_id IS NOT NULL
        GROUP BY customer_id
      ),
      booking_stats AS (
        SELECT customer_id,
               COUNT(*)::int AS booking_count,
               MAX(starts_at) AS last_booking_at
        FROM bookings
        WHERE tenant_id = @tenant AND site_id = @site AND customer_id IS NOT NULL
        GROUP BY customer_id
      )
      SELECT c.id::text,
             c.site_id::text,
             c.full_name,
             c.email,
             c.phone,
             c.status,
             c.metadata,
             c.created_at,
             COALESCE(os.order_count, 0) AS order_count,
             COALESCE(os.total_spent_minor, 0) AS total_spent_minor,
             os.last_order_at,
             COALESCE(bs.booking_count, 0) AS booking_count,
             bs.last_booking_at,
             GREATEST(
               c.created_at,
               COALESCE(os.last_order_at, c.created_at),
               COALESCE(bs.last_booking_at, c.created_at)
             ) AS last_activity_at
      FROM customers c
      LEFT JOIN order_stats os ON os.customer_id = c.id
      LEFT JOIN booking_stats bs ON bs.customer_id = c.id
      WHERE c.tenant_id = @tenant
        AND c.site_id = @site
        AND c.status <> 'archived'
        AND (
          @filterQuery::boolean = false
          OR c.full_name ILIKE @pattern
          OR COALESCE(c.email, '') ILIKE @pattern
          OR COALESCE(c.phone, '') ILIKE @pattern
        )
        AND (
          @source = 'all'
          OR (@source = 'orders' AND COALESCE(os.order_count, 0) > 0)
          OR (@source = 'bookings' AND COALESCE(bs.booking_count, 0) > 0)
        )
      ORDER BY last_activity_at DESC, total_spent_minor DESC
      LIMIT @limit
    '''),
    parameters: {
      'tenant': tenant,
      'site': site.uuid,
      'filterQuery': query != null,
      'pattern': '%${query ?? ''}%',
      'source': source,
      'limit': limit,
    },
  );

  final customers = rows.map((row) {
    final col = row.toColumnMap();
    final meta = SiteResolver.decodeMap(col['metadata']);
    return <String, dynamic>{
      'id': col['id']?.toString() ?? '',
      'siteId': col['site_id']?.toString() ?? '',
      'fullName': col['full_name']?.toString() ?? 'Khách lẻ',
      'email': col['email']?.toString() ?? '',
      'phone': col['phone']?.toString() ?? '',
      'address': meta['address']?.toString() ?? '',
      'status': col['status']?.toString() ?? 'active',
      'orderCount': (col['order_count'] as num?)?.toInt() ?? 0,
      'totalSpentMinor': (col['total_spent_minor'] as num?)?.toInt() ?? 0,
      'bookingCount': (col['booking_count'] as num?)?.toInt() ?? 0,
      'lastOrderAt': SiteResolver.isoOrNull(col['last_order_at']),
      'lastBookingAt': SiteResolver.isoOrNull(col['last_booking_at']),
      'lastActivityAt': SiteResolver.isoOrNull(col['last_activity_at']),
      'createdAt': SiteResolver.isoOrNull(col['created_at']),
    };
  }).toList();

  return jsonResponse({'siteId': site.id, 'customers': customers});
}
