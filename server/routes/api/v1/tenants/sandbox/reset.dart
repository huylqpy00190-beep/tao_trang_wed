import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/media_storage.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post)
    return errorResponse('method_not_allowed', 'POST required', 405);
  final claims = authClaims(context);
  if (claims == null)
    return errorResponse('unauthorized', 'Bearer token required', 401);
  if (!hasPermission(context, 'tenant.manage'))
    return errorResponse('forbidden', 'tenant.manage required', 403);
  final tenantId = claims['tid'] as String;
  final db = context.read<Connection>();
  final eligible = await db.execute(
      Sql.named(
          "SELECT 1 FROM tenants WHERE id=@tenant AND environment='sandbox' AND status='active'"),
      parameters: {'tenant': UuidValue.fromString(tenantId)});
  if (eligible.isEmpty)
    return errorResponse(
        'not_sandbox', 'Only sandbox workspace can be reset', 409);
  final fileRows = await db.execute(
      Sql.named('SELECT object_key FROM media_assets WHERE tenant_id=@tenant'),
      parameters: {'tenant': UuidValue.fromString(tenantId)});
  final storage = MediaStorage.fromEnvironment();
  for (final row in fileRows) {
    try {
      await storage.delete(row.toColumnMap()['object_key'] as String);
    } on Object {
      return errorResponse(
          'storage_error', 'Unable to clear sandbox media files', 500);
    }
  }
  final siteId = const Uuid().v4();
  final tenant = UuidValue.fromString(tenantId);
  await db.runTx((tx) async {
    await tx.execute(
        Sql.named('DELETE FROM media_assets WHERE tenant_id=@tenant'),
        parameters: {'tenant': tenant});
    await tx.execute(
        Sql.named('DELETE FROM media_folders WHERE tenant_id=@tenant'),
        parameters: {'tenant': tenant});
    await tx.execute(
        Sql.named(
            "DELETE FROM sites WHERE tenant_id=@tenant AND environment='sandbox'"),
        parameters: {'tenant': tenant});
    await tx.execute(
        Sql.named(
            "UPDATE business_profiles SET legal_name=NULL,display_name='Studio Sandbox',industry='design_coding',phone=NULL,email=NULL,address='{}'::jsonb,timezone='Asia/Ho_Chi_Minh',brand='{}'::jsonb,services_legal='{}'::jsonb,updated_at=now() WHERE tenant_id=@tenant"),
        parameters: {'tenant': tenant});
    await tx.execute(
        Sql.named('DELETE FROM opening_hours WHERE tenant_id=@tenant'),
        parameters: {'tenant': tenant});
    await tx.execute(
        Sql.named(
            "INSERT INTO sites(id,tenant_id,name,slug,status,environment) VALUES(@id,@tenant,'Sandbox Website','sandbox','draft','sandbox')"),
        parameters: {'id': UuidValue.fromString(siteId), 'tenant': tenant});
    await tx.execute(
        Sql.named(
            "INSERT INTO pages(tenant_id,site_id,title,slug,status,is_home) VALUES(@tenant,@site,'Trang trống','','draft',true)"),
        parameters: {'tenant': tenant, 'site': UuidValue.fromString(siteId)});
  });
  return jsonResponse({'status': 'reset', 'siteId': siteId});
}
