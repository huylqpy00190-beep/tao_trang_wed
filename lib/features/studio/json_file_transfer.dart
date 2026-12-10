import 'dart:convert';

import 'package:file_picker/file_picker.dart';
import 'package:uuid/uuid.dart';

import '../../core/models/block_node.dart';
import '../../core/models/page_model.dart';
import 'json_file_saver_io.dart'
    if (dart.library.js_interop) 'json_file_saver_web.dart';

abstract final class PageJsonTransfer {
  static const _uuid = Uuid();

  static String exportPageToJsonString(PageModel page) {
    final payload = <String, dynamic>{
      'format': 'studio_sandbox_page_v1',
      'exportedAt': DateTime.now().toUtc().toIso8601String(),
      'page': page.toJson(),
    };
    return const JsonEncoder.withIndent('  ').convert(payload);
  }

  static Future<bool> downloadPageJson(PageModel page) {
    final rawSlug = page.slug.trim().isEmpty ? 'home-page' : page.slug.trim();
    final safeSlug = rawSlug.replaceAll(RegExp('[^a-zA-Z0-9_-]'), '-');
    final fileName = '$safeSlug-structure.json';
    return saveJsonTextFile(
      fileName: fileName,
      content: exportPageToJsonString(page),
    );
  }

  static Future<PageModel?> pickAndParsePageJson({
    required PageModel currentTarget,
  }) async {
    final picked = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const ['json'],
      withData: true,
    );
    if (picked == null || picked.files.isEmpty) return null;
    final bytes = picked.files.first.bytes;
    if (bytes == null) {
      throw const FormatException('Không đọc được nội dung file JSON đã chọn.');
    }
    final rawText = utf8.decode(bytes);
    return parseRawJsonString(rawText, currentTarget: currentTarget);
  }

  static PageModel parseRawJsonString(
    String rawJson, {
    required PageModel currentTarget,
  }) {
    final decoded = jsonDecode(rawJson);
    if (decoded is! Map) {
      throw const FormatException('Cấu trúc JSON phải là một đối tượng (Object).');
    }
    final root = Map<String, dynamic>.from(decoded);
    final Map<String, dynamic> pageMap;
    if (root['page'] is Map) {
      pageMap = Map<String, dynamic>.from(root['page'] as Map);
    } else if (root['sections'] is List) {
      pageMap = root;
    } else {
      throw const FormatException(
        'File JSON không chứa trường "page" hoặc "sections" hợp lệ.',
      );
    }

    final merged = <String, dynamic>{
      ...currentTarget.toJson(),
      if (pageMap['schemaVersion'] is int)
        'schemaVersion': pageMap['schemaVersion'],
      if (pageMap['sections'] is List) 'sections': pageMap['sections'],
      if (pageMap['seo'] is Map)
        'seo': Map<String, dynamic>.from(pageMap['seo'] as Map),
      if (pageMap['settings'] is Map)
        'settings': Map<String, dynamic>.from(pageMap['settings'] as Map),
      'id': currentTarget.id,
      'tenantId': currentTarget.tenantId,
      'siteId': currentTarget.siteId,
      'title': currentTarget.title,
      'slug': currentTarget.slug,
      'status': currentTarget.status,
      'isHome': currentTarget.isHome,
      'sortOrder': currentTarget.sortOrder,
    };

    final parsed = PageModel.fromJson(merged);
    final refreshedSections = parsed.sections
        .map(
          (section) => section.copyWith(
            id: _uuid.v4(),
            children: section.children.map(_regenerateBlockIds).toList(),
          ),
        )
        .toList();
    return parsed.copyWith(sections: refreshedSections);
  }

  static BlockNode _regenerateBlockIds(BlockNode node) => node.copyWith(
    id: _uuid.v4(),
    children: node.children.map(_regenerateBlockIds).toList(),
  );
}
