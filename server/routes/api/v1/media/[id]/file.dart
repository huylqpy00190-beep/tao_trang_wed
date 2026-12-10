import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/media_storage.dart';

Future<Response> onRequest(RequestContext context, String id) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.get)
    return errorResponse('method_not_allowed', 'GET required', 405);
  final tenant = authClaims(context)!['tid'] as String;
  final rows = await context.read<Connection>().execute(
      Sql.named(
          "SELECT object_key,mime_type,name FROM media_assets WHERE tenant_id=@tenant AND id=@id AND status='ready'"),
      parameters: {
        'tenant': UuidValue.fromString(tenant),
        'id': UuidValue.fromString(id)
      });
  if (rows.isEmpty)
    return errorResponse('not_found', 'Media asset not found', 404);
  final row = rows.first.toColumnMap();
  final bytes =
      await MediaStorage.fromEnvironment().get(row['object_key'] as String);
  return Response.bytes(body: bytes, headers: {
    'content-type': row['mime_type'] as String,
    'content-disposition': 'inline; filename="${row['name']}"',
    'cache-control': 'private, max-age=300',
  });
}
