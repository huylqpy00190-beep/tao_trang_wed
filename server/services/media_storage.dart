import 'dart:io';

import 'package:path/path.dart' as path;

class MediaStorage {
  MediaStorage(this.root);

  factory MediaStorage.fromEnvironment() => MediaStorage(
        Platform.environment['MEDIA_STORAGE_DIR'] ?? './var/media',
      );

  final String root;

  static const Set<String> allowedSafeMimes = <String>{
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp',
    'image/bmp',
    'image/avif',
    'video/mp4',
    'video/webm',
    'video/quicktime',
    'video/ogg',
  };

  /// Inspects binary magic bytes to determine the verified MIME type.
  /// Returns `null` for SVG, HTML, scripts, or unrecognized binary formats.
  static String? sniffVerifiedMime(List<int> bytes, {String? declaredMime}) {
    if (bytes.length < 12) return null;

    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (bytes[0] == 0x89 &&
        bytes[1] == 0x50 &&
        bytes[2] == 0x4E &&
        bytes[3] == 0x47 &&
        bytes[4] == 0x0D &&
        bytes[5] == 0x0A &&
        bytes[6] == 0x1A &&
        bytes[7] == 0x0A) {
      return 'image/png';
    }

    // JPEG: FF D8 FF
    if (bytes[0] == 0xFF && bytes[1] == 0xD8 && bytes[2] == 0xFF) {
      return 'image/jpeg';
    }

    // GIF87a / GIF89a
    if (bytes[0] == 0x47 &&
        bytes[1] == 0x49 &&
        bytes[2] == 0x46 &&
        bytes[3] == 0x38 &&
        (bytes[4] == 0x37 || bytes[4] == 0x39) &&
        bytes[5] == 0x61) {
      return 'image/gif';
    }

    // RIFF....WEBP
    if (bytes[0] == 0x52 &&
        bytes[1] == 0x49 &&
        bytes[2] == 0x46 &&
        bytes[3] == 0x46 &&
        bytes[8] == 0x57 &&
        bytes[9] == 0x45 &&
        bytes[10] == 0x42 &&
        bytes[11] == 0x50) {
      return 'image/webp';
    }

    // BMP: 42 4D
    if (bytes[0] == 0x42 && bytes[1] == 0x4D) {
      return 'image/bmp';
    }

    // ISO Base Media File Format: ....ftyp
    if (bytes[4] == 0x66 &&
        bytes[5] == 0x74 &&
        bytes[6] == 0x79 &&
        bytes[7] == 0x70) {
      final brand = String.fromCharCodes(bytes.sublist(8, 12));
      if (brand == 'avif' || brand == 'avis') {
        return 'image/avif';
      }
      if (brand == 'qt  ') {
        return 'video/quicktime';
      }
      return 'video/mp4';
    }

    // WebM / Matroska EBML: 1A 45 DF A3
    if (bytes[0] == 0x1A &&
        bytes[1] == 0x45 &&
        bytes[2] == 0xDF &&
        bytes[3] == 0xA3) {
      return 'video/webm';
    }

    // Ogg container: OggS
    if (bytes[0] == 0x4F &&
        bytes[1] == 0x67 &&
        bytes[2] == 0x67 &&
        bytes[3] == 0x53 &&
        (declaredMime == null || declaredMime.startsWith('video/'))) {
      return 'video/ogg';
    }

    return null;
  }

  static String sanitizeFilename(String raw) {
    final cleaned = raw
        .split(RegExp(r'[/\\]'))
        .last
        .replaceAll(RegExp(r'["\r\n\x00-\x1F]'), '_')
        .trim();
    return cleaned.isEmpty ? 'media' : cleaned;
  }

  static Map<String, String> safeServeHeaders({
    required String mime,
    required String cacheControl,
    String? filename,
  }) {
    final isSafeInline = allowedSafeMimes.contains(mime.toLowerCase());
    final cleanName = filename == null ? null : sanitizeFilename(filename);
    final dispositionType = isSafeInline ? 'inline' : 'attachment';
    return <String, String>{
      'content-type': isSafeInline ? mime : 'application/octet-stream',
      'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'none'; sandbox",
      'cache-control': cacheControl,
      if (cleanName != null)
        'content-disposition': '$dispositionType; filename="$cleanName"',
      if (cleanName == null && !isSafeInline)
        'content-disposition': 'attachment',
    };
  }

  Future<File> _resolve(String key) async {
    final base = Directory(root).absolute;
    final file = File(path.join(base.path, key));
    final resolved = path.normalize(file.absolute.path);
    if (!resolved.startsWith('${base.path}${Platform.pathSeparator}')) {
      throw const FileSystemException('Invalid object key');
    }
    return File(resolved);
  }

  Future<void> put(String key, List<int> bytes) async {
    final file = await _resolve(key);
    await file.parent.create(recursive: true);
    await file.writeAsBytes(bytes, flush: true);
  }

  Future<List<int>> get(String key) async =>
      (await _resolve(key)).readAsBytes();

  Future<void> delete(String key) async {
    final file = await _resolve(key);
    if (await file.exists()) await file.delete();
  }
}
