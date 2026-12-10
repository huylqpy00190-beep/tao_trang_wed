import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post)
    return errorResponse('method_not_allowed', 'POST required', 405);
  final claims = authClaims(context);
  if (claims == null)
    return errorResponse('unauthorized', 'Bearer token required', 401);
  final tenantId = stringValue((await readJson(context))?['tenantId']);
  if (tenantId == null)
    return errorResponse('invalid_input', 'tenantId required', 400);
  final db = context.read<Connection>();
  final rows = await db.execute(
    Sql.named(
        "SELECT 1 FROM tenant_members tm JOIN tenants t ON t.id=tm.tenant_id WHERE tm.user_id=@user AND tm.tenant_id=@tenant AND tm.status='active' AND t.status='active'"),
    parameters: {
      'user': UuidValue.fromString(claims['sub'] as String),
      'tenant': UuidValue.fromString(tenantId)
    },
  );
  if (rows.isEmpty)
    return errorResponse('forbidden', 'Workspace membership is required', 403);
  final session = await context.read<AuthService>().issueSession(
        db,
        userId: claims['sub'] as String,
        tenantId: tenantId,
      );
  if (session == null)
    return errorResponse('forbidden', 'Workspace is unavailable', 403);
  return jsonResponse({'session': session});
}
