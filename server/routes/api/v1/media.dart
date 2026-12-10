import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/media_storage.dart';
import '../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenant = claims['tid'] as String;
  final tenantUuid = UuidValue.fromString(tenant);
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final query = context.request.uri.queryParameters;
    final rawFolder = stringValue(query['folderId']);
    UuidValue? folderUuid;
    if (rawFolder != null) {
      folderUuid = SiteResolver.tryUuid(rawFolder);
      if (folderUuid == null) {
        return errorResponse('invalid_input', 'folderId không hợp lệ.', 400);
      }
    }
    final result = await db.execute(
      Sql.named('''
        SELECT id::text, name, mime_type, size_bytes, status, metadata, folder_id::text, created_at
        FROM media_assets
        WHERE tenant_id = @tenant
          AND status = 'ready'
          AND (@search::text IS NULL OR name ILIKE '%' || @search || '%')
          AND (@folder::uuid IS NULL OR folder_id = @folder::uuid)
        ORDER BY created_at DESC
        LIMIT 200
      '''),
      parameters: {
        'tenant': tenantUuid,
        'search': stringValue(query['q']),
        'folder': folderUuid,
      },
    );
    return jsonResponse({
      'assets': result.map((row) => row.toColumnMap()).toList(),
    });
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse(
      'method_not_allowed',
      'GET or multipart POST required',
      405,
    );
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage required', 403);
  }

  final maxBytes =
      int.tryParse(Platform.environment['MAX_UPLOAD_BYTES'] ?? '') ?? 52428800;
  final declaredLength =
      int.tryParse(context.request.headers['content-length'] ?? '');
  if (declaredLength != null && declaredLength > maxBytes + 1048576) {
    return errorResponse(
      'file_too_large',
      'Tệp tải lên vượt quá dung lượng tối đa cho phép.',
      413,
    );
  }

  final form = await context.request.formData();
  final file = form.files['file'];
  if (file == null) {
    return errorResponse(
      'file_required',
      'multipart field file is required',
      400,
    );
  }

  final bytes = await file.readAsBytes();
  if (bytes.isEmpty) {
    return errorResponse('empty_file', 'Tệp tải lên đang rỗng.', 400);
  }
  if (bytes.length > maxBytes) {
    return errorResponse(
      'file_too_large',
      'Tệp tải lên vượt quá dung lượng tối đa cho phép.',
      413,
    );
  }

  final verifiedMime = MediaStorage.sniffVerifiedMime(
    bytes,
    declaredMime: file.contentType.mimeType,
  );
  if (verifiedMime == null) {
    return errorResponse(
      'unsupported_media',
      'Chỉ chấp nhận ảnh/video nhị phân hợp lệ (PNG, JPEG, WebP, GIF, AVIF, MP4, WebM, MOV). Không chấp nhận SVG hoặc tệp giả mạo định dạng.',
      415,
    );
  }

  final rawSite = stringValue(form.fields['siteId']);
  final rawFolder = stringValue(form.fields['folderId']);
  UuidValue? siteUuid;
  UuidValue? folderUuid;

  if (rawSite != null) {
    siteUuid = SiteResolver.tryUuid(rawSite);
    if (siteUuid == null) {
      return errorResponse('invalid_input', 'siteId không hợp lệ.', 400);
    }
    final exists = await db.execute(
      Sql.named('SELECT 1 FROM sites WHERE id = @site AND tenant_id = @tenant'),
      parameters: {'site': siteUuid, 'tenant': tenantUuid},
    );
    if (exists.isEmpty) {
      return errorResponse('not_found', 'Site not found in workspace', 404);
    }
  }

  if (rawFolder != null) {
    folderUuid = SiteResolver.tryUuid(rawFolder);
    if (folderUuid == null) {
      return errorResponse('invalid_input', 'folderId không hợp lệ.', 400);
    }
    final exists = await db.execute(
      Sql.named(
        'SELECT 1 FROM media_folders WHERE id = @folder AND tenant_id = @tenant',
      ),
      parameters: {'folder': folderUuid, 'tenant': tenantUuid},
    );
    if (exists.isEmpty) {
      return errorResponse('not_found', 'Folder not found in workspace', 404);
    }
  }

  final id = const Uuid().v4();
  final name = MediaStorage.sanitizeFilename(file.name);
  final key = '$tenant/$id';
  final storage = MediaStorage.fromEnvironment();
  try {
    await storage.put(key, bytes);
    await db.execute(
      Sql.named('''
        INSERT INTO media_assets(
          id, tenant_id, site_id, folder_id, name, object_key, mime_type, size_bytes, status
        )
        VALUES (@id, @tenant, @site, @folder, @name, @key, @mime, @size, 'ready')
      '''),
      parameters: {
        'id': UuidValue.fromString(id),
        'tenant': tenantUuid,
        'site': siteUuid,
        'folder': folderUuid,
        'name': name,
        'key': key,
        'mime': verifiedMime,
        'size': bytes.length,
      },
    );
  } on Object {
    await storage.delete(key);
    return errorResponse('upload_failed', 'Unable to persist media asset', 500);
  }
  return jsonResponse(
    {
      'id': id,
      'name': name,
      'mimeType': verifiedMime,
      'sizeBytes': bytes.length,
    },
    statusCode: 201,
  );
}
