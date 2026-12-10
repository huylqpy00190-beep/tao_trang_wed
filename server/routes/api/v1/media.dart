import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/media_storage.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenant = claims['tid'] as String;
  final db = context.read<Connection>();
  if (context.request.method == HttpMethod.get) {
    final query = context.request.uri.queryParameters;
    final result = await db.execute(
      Sql.named('''
        SELECT id::text,name,mime_type,size_bytes,status,metadata,folder_id::text,created_at
        FROM media_assets WHERE tenant_id=@tenant AND status='ready'
        AND (@search::text IS NULL OR name ILIKE '%'||@search||'%')
        AND (@folder::uuid IS NULL OR folder_id=@folder::uuid)
        ORDER BY created_at DESC LIMIT 200
      '''),
      parameters: {
        'tenant': UuidValue.fromString(tenant),
        'search': query['q'],
        'folder': query['folderId'] == null
            ? null
            : UuidValue.fromString(query['folderId']!),
      },
    );
    return jsonResponse(
        {'assets': result.map((row) => row.toColumnMap()).toList()});
  }
  if (context.request.method != HttpMethod.post)
    return errorResponse(
        'method_not_allowed', 'GET or multipart POST required', 405);
  if (!hasPermission(context, 'site.manage'))
    return errorResponse('forbidden', 'site.manage required', 403);
  final maxBytes =
      int.tryParse(Platform.environment['MAX_UPLOAD_BYTES'] ?? '') ?? 52428800;
  final form = await context.request.formData();
  final file = form.files['file'];
  if (file == null)
    return errorResponse(
        'file_required', 'multipart field file is required', 400);
  final bytes = await file.readAsBytes();
  if (bytes.length > maxBytes)
    return errorResponse('file_too_large', 'Upload exceeds size limit', 413);
  final mime = file.contentType.mimeType;
  if (!mime.startsWith('image/') && !mime.startsWith('video/'))
    return errorResponse('unsupported_media', 'Images and videos only', 415);
  final site = form.fields['siteId'];
  final folder = form.fields['folderId'];
  if (site != null) {
    final exists = await db.execute(
        Sql.named('SELECT 1 FROM sites WHERE id=@site AND tenant_id=@tenant'),
        parameters: {
          'site': UuidValue.fromString(site),
          'tenant': UuidValue.fromString(tenant)
        });
    if (exists.isEmpty)
      return errorResponse('not_found', 'Site not found in workspace', 404);
  }
  if (folder != null) {
    final exists = await db.execute(
        Sql.named(
            'SELECT 1 FROM media_folders WHERE id=@folder AND tenant_id=@tenant'),
        parameters: {
          'folder': UuidValue.fromString(folder),
          'tenant': UuidValue.fromString(tenant)
        });
    if (exists.isEmpty)
      return errorResponse('not_found', 'Folder not found in workspace', 404);
  }
  final id = const Uuid().v4();
  final name = file.name.split(RegExp(r'[/\\]')).last;
  final key = '$tenant/$id';
  final storage = MediaStorage.fromEnvironment();
  try {
    await storage.put(key, bytes);
    await db.execute(
      Sql.named(
          "INSERT INTO media_assets(id,tenant_id,site_id,folder_id,name,object_key,mime_type,size_bytes,status) VALUES(@id,@tenant,@site,@folder,@name,@key,@mime,@size,'ready')"),
      parameters: {
        'id': UuidValue.fromString(id),
        'tenant': UuidValue.fromString(tenant),
        'site': site == null ? null : UuidValue.fromString(site),
        'folder': folder == null ? null : UuidValue.fromString(folder),
        'name': name,
        'key': key,
        'mime': mime,
        'size': bytes.length,
      },
    );
  } on Object {
    await storage.delete(key);
    return errorResponse('upload_failed', 'Unable to persist media asset', 500);
  }
  return jsonResponse(
      {'id': id, 'name': name, 'mimeType': mime, 'sizeBytes': bytes.length},
      statusCode: 201);
}
