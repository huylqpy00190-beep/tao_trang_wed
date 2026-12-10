import 'dart:convert';

import 'package:crypto/crypto.dart';
import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }
  final body = await readJson(context);
  final token = stringValue(body?['refreshToken']);
  if (token == null)
    return errorResponse('invalid_token', 'Refresh token required', 400);
  final digest = sha256.convert(utf8.encode(token)).toString();
  final db = context.read<Connection>();
  final rows = await db.execute(
    Sql.named('''
      UPDATE refresh_sessions SET revoked_at=now()
      WHERE token_hash=@hash AND revoked_at IS NULL AND expires_at>now()
      RETURNING user_id::text AS user_id,tenant_id::text AS tenant_id
    '''),
    parameters: {'hash': digest},
  );
  if (rows.isEmpty)
    return errorResponse(
        'invalid_token', 'Refresh token expired or revoked', 401);
  final row = rows.first.toColumnMap();
  final session = await context.read<AuthService>().issueSession(
        db,
        userId: row['user_id'] as String,
        tenantId: row['tenant_id'] as String,
      );
  if (session == null)
    return errorResponse(
        'membership_inactive', 'Workspace access is inactive', 403);
  return jsonResponse({'session': session});
}
