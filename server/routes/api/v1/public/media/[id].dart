import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../../core/http.dart';
import '../../../../../services/media_storage.dart';
import '../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String id) async {
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }

  final mediaUuid = SiteResolver.tryUuid(id);
  if (mediaUuid == null) {
    return errorResponse('invalid_input', 'Media ID không hợp lệ.', 400);
  }

  final db = context.read<Connection>();
  final rows = await db.execute(
    Sql.named('''
      SELECT ma.mime_type, ma.size_bytes, ma.object_key, ma.name
      FROM media_assets ma
      WHERE ma.id = @id
        AND ma.status = 'ready'
        AND EXISTS (
          SELECT 1 FROM sites s
          WHERE s.tenant_id = ma.tenant_id
            AND (ma.site_id IS NULL OR s.id = ma.site_id)
            AND s.status = 'published'
        )
      LIMIT 1
    '''),
    parameters: {'id': mediaUuid},
  );

  if (rows.isEmpty) {
    return errorResponse('not_found', 'Không tìm thấy tệp media.', 404);
  }

  final asset = rows.first.toColumnMap();
  final mime = asset['mime_type']?.toString() ?? 'application/octet-stream';
  final objectKey = asset['object_key']?.toString() ?? '';
  final name = asset['name']?.toString();

  late final List<int> bytes;
  try {
    bytes = await MediaStorage.fromEnvironment().get(objectKey);
  } on FileSystemException {
    return errorResponse('not_found', 'Tệp media không tồn tại trên đĩa.', 404);
  }

  final baseHeaders = MediaStorage.safeServeHeaders(
    mime: mime,
    cacheControl: 'public, max-age=86400',
    filename: name,
  );

  final range = context.request.headers['range'];
  if (range != null && range.startsWith('bytes=') && bytes.isNotEmpty) {
    final parts = range.substring(6).split('-');
    final start = int.tryParse(parts.first) ?? 0;
    final requestedEnd = parts.length > 1 && parts[1].isNotEmpty
        ? int.tryParse(parts[1])
        : null;
    final end = (requestedEnd ?? bytes.length - 1).clamp(0, bytes.length - 1);
    if (start >= 0 && start <= end && start < bytes.length) {
      final slice = bytes.sublist(start, end + 1);
      return Response.bytes(
        statusCode: 206,
        body: slice,
        headers: {
          ...baseHeaders,
          'accept-ranges': 'bytes',
          'content-range': 'bytes $start-$end/${bytes.length}',
          'content-length': '${slice.length}',
        },
      );
    }
  }

  return Response.bytes(
    body: bytes,
    headers: {
      ...baseHeaders,
      'accept-ranges': 'bytes',
      'content-length': '${bytes.length}',
    },
  );
}
