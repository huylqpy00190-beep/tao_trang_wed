import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/media_storage.dart';
import '../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String id) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.delete) {
    return errorResponse('method_not_allowed', 'DELETE required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage required', 403);
  }
  final mediaUuid = SiteResolver.tryUuid(id);
  if (mediaUuid == null) {
    return errorResponse('invalid_input', 'Media ID không hợp lệ.', 400);
  }
  final tenant = authClaims(context)!['tid'] as String;
  final rows = await context.read<Connection>().execute(
    Sql.named(
      'DELETE FROM media_assets WHERE tenant_id = @tenant AND id = @id RETURNING object_key',
    ),
    parameters: {
      'tenant': UuidValue.fromString(tenant),
      'id': mediaUuid,
    },
  );
  if (rows.isEmpty) {
    return errorResponse('not_found', 'Media asset not found', 404);
  }
  await MediaStorage.fromEnvironment()
      .delete(rows.first.toColumnMap()['object_key'] as String);
  return jsonResponse({'deleted': true});
}
