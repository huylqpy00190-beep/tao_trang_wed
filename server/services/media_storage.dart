import 'dart:io';

import 'package:path/path.dart' as path;

class MediaStorage {
  MediaStorage(this.root);

  factory MediaStorage.fromEnvironment() => MediaStorage(
        Platform.environment['MEDIA_STORAGE_DIR'] ?? './var/media',
      );

  final String root;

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
