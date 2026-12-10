import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.get)
    return errorResponse('method_not_allowed', 'GET required', 405);
  final error = await requireAuth(context);
  if (error != null) return error;
  final user = authClaims(context)!['sub'] as String;
  final rows = await context.read<Connection>().execute(Sql.named("""
      SELECT t.id::text AS id,t.name,t.slug,t.environment,tm.status,
      COALESCE(array_agg(DISTINCT r.key) FILTER(WHERE r.key IS NOT NULL),'{}') AS roles
      FROM tenant_members tm JOIN tenants t ON t.id=tm.tenant_id
      LEFT JOIN member_roles mr ON mr.tenant_id=tm.tenant_id AND mr.user_id=tm.user_id
      LEFT JOIN roles r ON r.id=mr.role_id AND r.tenant_id=tm.tenant_id
      WHERE tm.user_id=@user AND tm.status='active' AND t.status='active'
      GROUP BY t.id,tm.status ORDER BY t.name
    """), parameters: {'user': UuidValue.fromString(user)});
  return jsonResponse(
      {'workspaces': rows.map((row) => row.toColumnMap()).toList()});
}
