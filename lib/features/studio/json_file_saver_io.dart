import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:file_picker/file_picker.dart';

Future<bool> saveJsonTextFile({
  required String fileName,
  required String content,
}) async {
  final bytes = Uint8List.fromList(utf8.encode(content));
  final path = await FilePicker.platform.saveFile(
    dialogTitle: 'Xuất file JSON cấu trúc trang',
    fileName: fileName,
    type: FileType.custom,
    allowedExtensions: const ['json'],
    bytes: bytes,
  );
  if (path == null || path.isEmpty) return false;
  final file = File(path);
  if (!await file.exists()) {
    await file.writeAsBytes(bytes, flush: true);
  }
  return true;
}
