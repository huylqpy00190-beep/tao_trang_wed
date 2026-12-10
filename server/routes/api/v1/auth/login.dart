import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }
  final body = await readJson(context);
  final email = stringValue(body?['email'])?.toLowerCase();
  final password = stringValue(body?['password']);
  final tenantId = stringValue(body?['tenantId']);
  if (email == null || password == null) {
    return errorResponse('invalid_input', 'Email and password are required', 400);
  }
  final db = context.read<Connection>();
  final rows = await db.execute(
    Sql.named('''
      SELECT u.id::text AS user_id,u.password_hash,tm.tenant_id::text AS tenant_id
      FROM users u JOIN tenant_members tm ON tm.user_id=u.id
      JOIN tenants t ON t.id=tm.tenant_id
      WHERE lower(u.email)=@email AND u.status='active'
        AND tm.status='active' AND t.status='active'
        AND (@tenant::uuid IS NULL OR tm.tenant_id=@tenant::uuid)
      ORDER BY tm.joined_at NULLS LAST LIMIT 2
    '''),
    parameters: {'email': email, 'tenant': tenantId},
  );
  if (rows.isEmpty || rows.length != 1 && tenantId == null) {
    return errorResponse('invalid_credentials', 'Email, password or workspace is invalid', 401);
  }
  final row = rows.first.toColumnMap();
  final auth = context.read<AuthService>();
  if (!auth.verifyPassword(password, row['password_hash'] as String? ?? '')) {
    return errorResponse('invalid_credentials', 'Email, password or workspace is invalid', 401);
  }
  final session = await auth.issueSession(
    db,
    userId: row['user_id'] as String,
    tenantId: row['tenant_id'] as String,
  );
  return jsonResponse({'userId': row['user_id'], 'session': session});
}
