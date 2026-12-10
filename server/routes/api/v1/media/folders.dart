import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenant = authClaims(context)!['tid'] as String;
  final db = context.read<Connection>();
  if (context.request.method == HttpMethod.get) {
    final result = await db.execute(
        Sql.named(
            'SELECT id::text,name,parent_id::text,site_id::text,created_at FROM media_folders WHERE tenant_id=@tenant ORDER BY name'),
        parameters: {'tenant': UuidValue.fromString(tenant)});
    return jsonResponse(
        {'folders': result.map((row) => row.toColumnMap()).toList()});
  }
  if (context.request.method != HttpMethod.post)
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  if (!hasPermission(context, 'site.manage'))
    return errorResponse('forbidden', 'site.manage required', 403);
  final body = await readJson(context);
  final name = stringValue(body?['name']);
  if (name == null || name.length > 120)
    return errorResponse(
        'invalid_input', 'Folder name must be 1 to 120 characters', 400);
  final parent = stringValue(body?['parentId']);
  final site = stringValue(body?['siteId']);
  if (parent != null) {
    final exists = await db.execute(
        Sql.named(
            'SELECT 1 FROM media_folders WHERE tenant_id=@tenant AND id=@parent'),
        parameters: {
          'tenant': UuidValue.fromString(tenant),
          'parent': UuidValue.fromString(parent)
        });
    if (exists.isEmpty)
      return errorResponse('not_found', 'Parent folder not found', 404);
  }
  if (site != null) {
    final exists = await db.execute(
        Sql.named('SELECT 1 FROM sites WHERE tenant_id=@tenant AND id=@site'),
        parameters: {
          'tenant': UuidValue.fromString(tenant),
          'site': UuidValue.fromString(site)
        });
    if (exists.isEmpty)
      return errorResponse('not_found', 'Site not found', 404);
  }
  final id = const Uuid().v4();
  await db.execute(
      Sql.named(
          'INSERT INTO media_folders(id,tenant_id,site_id,parent_id,name) VALUES(@id,@tenant,@site,@parent,@name)'),
      parameters: {
        'id': UuidValue.fromString(id),
        'tenant': UuidValue.fromString(tenant),
        'site': site == null ? null : UuidValue.fromString(site),
        'parent': parent == null ? null : UuidValue.fromString(parent),
        'name': name,
      });
  return jsonResponse({'id': id, 'name': name}, statusCode: 201);
}
