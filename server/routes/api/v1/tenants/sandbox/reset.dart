import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post) return errorResponse('method_not_allowed','POST required',405);
  final claims = authClaims(context);
  if (claims == null) return errorResponse('unauthorized','Bearer token required',401);
  if (!hasPermission(context, 'tenant.manage')) return errorResponse('forbidden','tenant.manage permission required',403);
  final tenant = claims['tid'] as String;
  final db = context.read<Connection>();
  final check = await db.execute(
    Sql.named("SELECT id FROM tenants WHERE id=@tenant AND environment='sandbox' AND status='active'"),
    parameters: {'tenant': UuidValue(tenant)},
  );
  if (check.isEmpty) return errorResponse('not_sandbox','Only sandbox workspaces can be reset',409);
  await db.execute(
    Sql.named('DELETE FROM sites WHERE tenant_id=@tenant AND environment=\'sandbox\''),
    parameters: {'tenant': UuidValue(tenant)},
  );
  await db.execute(
    Sql.named("INSERT INTO sites(tenant_id,name,slug,status,environment) VALUES(@tenant,'Sandbox Website','sandbox','draft','sandbox') ON CONFLICT(tenant_id,slug) DO NOTHING"),
    parameters: {'tenant': UuidValue(tenant)},
  );
  await db.execute(
    Sql.named("INSERT INTO pages(tenant_id,site_id,title,slug,status,is_home) SELECT @tenant,id,'Trang trống','','draft',true FROM sites WHERE tenant_id=@tenant AND slug='sandbox' ON CONFLICT(tenant_id,site_id,slug) DO NOTHING"),
    parameters: {'tenant': UuidValue(tenant)},
  );
  return jsonResponse({'reset': true, 'tenantId': tenant});
}
