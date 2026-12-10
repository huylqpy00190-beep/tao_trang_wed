import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/media_storage.dart';
import '../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String id) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }
  final mediaUuid = SiteResolver.tryUuid(id);
  if (mediaUuid == null) {
    return errorResponse('invalid_input', 'Media ID không hợp lệ.', 400);
  }
  final tenant = authClaims(context)!['tid'] as String;
  final rows = await context.read<Connection>().execute(
    Sql.named('''
      SELECT object_key, mime_type, name
      FROM media_assets
      WHERE tenant_id = @tenant AND id = @id AND status = 'ready'
    '''),
    parameters: {
      'tenant': UuidValue.fromString(tenant),
      'id': mediaUuid,
    },
  );
  if (rows.isEmpty) {
    return errorResponse('not_found', 'Media asset not found', 404);
  }
  final row = rows.first.toColumnMap();
  late final List<int> bytes;
  try {
    bytes = await MediaStorage.fromEnvironment().get(row['object_key'] as String);
  } on FileSystemException {
    return errorResponse('not_found', 'Media file missing on disk', 404);
  }
  return Response.bytes(
    body: bytes,
    headers: MediaStorage.safeServeHeaders(
      mime: row['mime_type']?.toString() ?? 'application/octet-stream',
      cacheControl: 'private, max-age=300',
      filename: row['name']?.toString(),
    ),
  );
}
