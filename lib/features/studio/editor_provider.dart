import 'dart:async';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../core/models/page_model.dart';
import 'block_registry.dart';

enum DraftSaveStatus { saved, unsaved, saving, error }

final draftSaveStatusProvider = StateProvider.family<DraftSaveStatus, String>(
  (ref, pageId) => DraftSaveStatus.saved,
);

final selectedBlockProvider = StateProvider.family<String?, String>(
  (ref, pageId) => null,
);

final selectedSectionProvider = StateProvider.family<String?, String>(
  (ref, pageId) => null,
);

final pageEditorProvider =
    AsyncNotifierProvider.family<PageEditorController, PageModel, String>(
      PageEditorController.new,
    );

final blockProvider =
    Provider.family<BlockNode?, ({String pageId, String blockId})>(
      (ref, key) => ref.watch(
        pageEditorProvider(
          key.pageId,
        ).select((value) => _findBlock(value.valueOrNull, key.blockId)),
      ),
    );

final blockOrderProvider = Provider.family<List<String>, String>((ref, pageId) {
  final selectedSection = ref.watch(selectedSectionProvider(pageId));
  final key = ref.watch(
    pageEditorProvider(pageId).select((value) {
      final sections = value.valueOrNull?.sections ?? const <SectionModel>[];
      if (sections.isEmpty) return '';
      final section = sections.firstWhere(
        (item) => item.id == selectedSection,
        orElse: () => sections.first,
      );
      return section.children.map((node) => node.id).join('|~|');
    }),
  );
  return key.isEmpty ? const <String>[] : key.split('|~|');
});

class PageEditorController extends FamilyAsyncNotifier<PageModel, String> {
  String get pageId => arg;

  Timer? _debounce;
  final List<PageModel> _undo = [];
  final List<PageModel> _redo = [];
  int _version = 1;
  static const _historyLimit = 60;
  static const _autosaveDelay = Duration(milliseconds: 800);

  bool get canUndo => _undo.isNotEmpty;
  bool get canRedo => _redo.isNotEmpty;
  int get currentVersionNumber => _version;

  @override
  Future<PageModel> build(String pageId) async {
    ref.onDispose(() => _debounce?.cancel());
    final page = await _load(pageId);
    _version = page.versionNumber;
    return page.document;
  }

  Future<({PageModel document, int versionNumber})> _load(String pageId) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .get<Map<String, dynamic>>('/pages/$pageId');
    final payload = response.data ?? const <String, dynamic>{};
    final value = payload['page'];
    if (value is! Map) {
      throw const FormatException('API không trả page JSON hợp lệ.');
    }
    return (
      document: PageModel.fromJson(Map<String, dynamic>.from(value)),
      versionNumber: payload['versionNumber'] as int? ?? 1,
    );
  }

  Future<void> reloadFromServer() async {
    final loaded = await _load(pageId);
    _version = loaded.versionNumber;
    state = AsyncData(loaded.document);
    ref.read(draftSaveStatusProvider(pageId).notifier).state =
        DraftSaveStatus.saved;
  }

  void addSection() {
    final page = state.valueOrNull;
    if (page == null) return;
    final section = SectionModel(id: const Uuid().v4());
    _commit(
      page,
      (current) => current.copyWith(sections: [...current.sections, section]),
    );
    ref.read(selectedSectionProvider(pageId).notifier).state = section.id;
  }

  void updatePageExtra(String key, Object? value) {
    final page = state.valueOrNull;
    if (page == null) return;
    final extra = <String, dynamic>{...?page.settings.extra, key: value};
    _commit(
      page,
      (current) =>
          current.copyWith(settings: current.settings.copyWith(extra: extra)),
    );
  }

  void addBlock(String type, {int? index}) {
    final definition = _definition(type);
    if (definition == null) return;
    final page = state.valueOrNull;
    if (page == null) return;
    final id = const Uuid().v4();
    final block = definition.create(id);
    _commit(page, (current) {
      final sections = current.sections.isEmpty
          ? <SectionModel>[SectionModel(id: const Uuid().v4())]
          : current.sections.toList();
      final requestedSection = ref.read(selectedSectionProvider(pageId));
      final sectionIndex = sections.indexWhere(
        (section) => section.id == requestedSection && section.visible,
      );
      final visibleIndex = sections.indexWhere((section) => section.visible);
      final selected = sectionIndex >= 0
          ? sectionIndex
          : (visibleIndex < 0 ? 0 : visibleIndex);
      ref.read(selectedSectionProvider(pageId).notifier).state =
          sections[selected].id;
      final children = sections[selected].children.toList();
      final insertAt = (index ?? children.length).clamp(0, children.length);
      children.insert(insertAt, block);
      sections[selected] = sections[selected].copyWith(children: children);
      return current.copyWith(sections: sections);
    });
    ref.read(selectedBlockProvider(pageId).notifier).state = id;
  }

  void updateProps(String id, String key, Object? value) => _updateBlock(
    id,
    (node) => node.copyWith(props: {...node.props, key: value}),
  );

  void updateStyle(String id, String key, Object? value) => _updateBlock(id, (
    node,
  ) {
    final style = node.style;
    final next = switch (key) {
      'backgroundColor' => style.copyWith(backgroundColor: value as String?),
      'foregroundColor' => style.copyWith(foregroundColor: value as String?),
      'borderColor' => style.copyWith(borderColor: value as String?),
      'borderRadius' => style.copyWith(
        borderRadius: (value as num?)?.toDouble(),
      ),
      'borderWidth' => style.copyWith(borderWidth: (value as num?)?.toDouble()),
      'fontSize' => style.copyWith(fontSize: (value as num?)?.toDouble()),
      'lineHeight' => style.copyWith(lineHeight: (value as num?)?.toDouble()),
      'letterSpacing' => style.copyWith(
        letterSpacing: (value as num?)?.toDouble(),
      ),
      'fontFamily' => style.copyWith(fontFamily: value as String?),
      'padding' => style.copyWith(padding: _spacing(value)),
      'margin' => style.copyWith(margin: _spacing(value)),
      _ => style.copyWith(extra: {...?style.extra, key: value}),
    };
    return node.copyWith(style: next);
  });

  void moveBlock(String id, int targetIndex) {
    final page = state.valueOrNull;
    if (page == null || page.sections.isEmpty) return;
    _commit(page, (current) {
      final sections = current.sections.toList();
      final sourceSection = sections.indexWhere(
        (section) => section.children.any((node) => node.id == id),
      );
      if (sourceSection < 0) return current;
      final nodes = sections[sourceSection].children.toList();
      final sourceIndex = nodes.indexWhere((node) => node.id == id);
      if (sourceIndex < 0) return current;
      final node = nodes.removeAt(sourceIndex);
      final adjustedIndex = sourceIndex < targetIndex
          ? targetIndex - 1
          : targetIndex;
      final target = adjustedIndex.clamp(0, nodes.length);
      nodes.insert(target, node);
      sections[sourceSection] = sections[sourceSection].copyWith(
        children: nodes,
      );
      return current.copyWith(sections: sections);
    });
  }

  void duplicateBlock(String id) {
    final page = state.valueOrNull;
    if (page == null) return;
    _commit(page, (current) {
      final sections = current.sections.toList();
      final index = sections.indexWhere(
        (section) => section.children.any((node) => node.id == id),
      );
      if (index < 0) return current;
      final children = sections[index].children.toList();
      final position = children.indexWhere((node) => node.id == id);
      final copy = _cloneBlock(children[position]);
      children.insert(position + 1, copy);
      sections[index] = sections[index].copyWith(children: children);
      return current.copyWith(sections: sections);
    });
  }

  void setVisibility(String id, bool visible) => _updateBlock(
    id,
    (node) => node.copyWith(
      visibility: visible ? BlockVisibility.visible : BlockVisibility.hidden,
    ),
  );

  void deleteBlock(String id) {
    final page = state.valueOrNull;
    if (page == null) return;
    _commit(
      page,
      (current) => current.copyWith(
        sections: current.sections
            .map(
              (section) => section.copyWith(
                children: section.children
                    .where((node) => node.id != id)
                    .toList(),
              ),
            )
            .toList(),
      ),
    );
    if (ref.read(selectedBlockProvider(pageId).notifier).state == id) {
      ref.read(selectedBlockProvider(pageId).notifier).state = null;
    }
  }

  void undo() {
    final current = state.valueOrNull;
    if (current == null || _undo.isEmpty) return;
    _redo.add(current);
    state = AsyncData(_undo.removeLast());
    _scheduleSave();
  }

  void redo() {
    final current = state.valueOrNull;
    if (current == null || _redo.isEmpty) return;
    _undo.add(current);
    state = AsyncData(_redo.removeLast());
    _scheduleSave();
  }

  Future<void> saveNow() async {
    _debounce?.cancel();
    final document = state.valueOrNull;
    if (document == null) return;
    ref.read(draftSaveStatusProvider(pageId).notifier).state =
        DraftSaveStatus.saving;
    try {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .put<Map<String, dynamic>>(
            '/pages/$pageId',
            data: {'document': document.toJson(), 'expectedVersion': _version},
          );
      _version = response.data?['versionNumber'] as int? ?? _version + 1;
      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.saved;
      if (state.valueOrNull != document) _scheduleSave();
    } catch (_) {
      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.error;
    }
  }

  Future<Map<String, dynamic>> createNamedVersion({
    required String name,
    String note = '',
  }) async {
    _debounce?.cancel();
    final document = state.valueOrNull;
    if (document == null) {
      throw StateError('Trang chưa sẵn sàng để tạo phiên bản.');
    }
    ref.read(draftSaveStatusProvider(pageId).notifier).state =
        DraftSaveStatus.saving;
    try {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .post<Map<String, dynamic>>(
            '/pages/$pageId/versions',
            data: <String, dynamic>{
              'name': name.trim(),
              'note': note.trim(),
              'document': document.toJson(),
            },
          );
      _version = response.data?['versionNumber'] as int? ?? _version + 1;
      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.saved;
      final rawVersion = response.data?['version'];
      return rawVersion is Map
          ? Map<String, dynamic>.from(rawVersion)
          : const <String, dynamic>{};
    } catch (_) {
      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.error;
      rethrow;
    }
  }

  Future<void> restoreVersion(String versionId) async {
    final current = state.valueOrNull;
    if (current != null) _push(_undo, current);
    ref.read(draftSaveStatusProvider(pageId).notifier).state =
        DraftSaveStatus.saving;
    try {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .post<Map<String, dynamic>>(
            '/pages/$pageId/restore',
            data: {'versionId': versionId},
          );
      _version = response.data?['versionNumber'] as int? ?? _version + 1;
      final loaded = await _load(pageId);
      state = AsyncData(loaded.document);
      _version = loaded.versionNumber;
      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.saved;
    } catch (_) {
      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.error;
      rethrow;
    }
  }

  Future<void> importPageDocument(PageModel imported) async {
    final current = state.valueOrNull;
    if (current == null) return;
    final normalized = imported.copyWith(
      id: current.id,
      tenantId: current.tenantId,
      siteId: current.siteId,
      title: current.title,
      slug: current.slug,
      status: current.status,
      isHome: current.isHome,
      sortOrder: current.sortOrder,
    );
    _commit(current, (_) => normalized);
    ref.read(selectedBlockProvider(pageId).notifier).state = null;
    ref.read(selectedSectionProvider(pageId).notifier).state =
        normalized.sections.isEmpty ? null : normalized.sections.first.id;
    await saveNow();
  }

  void _updateBlock(String id, BlockNode Function(BlockNode) update) {
    final page = state.valueOrNull;
    if (page == null) return;
    _commit(
      page,
      (current) => current.copyWith(
        sections: current.sections
            .map(
              (section) => section.copyWith(
                children: section.children
                    .map((node) => _mapNode(node, id, update))
                    .toList(),
              ),
            )
            .toList(),
      ),
    );
  }

  void _commit(PageModel previous, PageModel Function(PageModel) mutate) {
    final next = mutate(previous);
    if (next == previous) return;
    _push(_undo, previous);
    _redo.clear();
    state = AsyncData(next);
    _scheduleSave();
  }

  void _scheduleSave() {
    ref.read(draftSaveStatusProvider(pageId).notifier).state =
        DraftSaveStatus.unsaved;
    _debounce?.cancel();
    _debounce = Timer(_autosaveDelay, saveNow);
  }

  void _push(List<PageModel> stack, PageModel value) {
    stack.add(value);
    if (stack.length > _historyLimit) stack.removeAt(0);
  }

  BlockSpacing _spacing(Object? value) {
    final amount = (value as num?)?.toDouble() ?? 0;
    return BlockSpacing(
      top: amount,
      right: amount,
      bottom: amount,
      left: amount,
    );
  }

  BlockNode _cloneBlock(BlockNode node) => node.copyWith(
    id: const Uuid().v4(),
    children: node.children.map(_cloneBlock).toList(),
  );
}

BlockNode _mapNode(
  BlockNode node,
  String id,
  BlockNode Function(BlockNode) update,
) {
  if (node.id == id) return update(node);
  return node.copyWith(
    children: node.children
        .map((child) => _mapNode(child, id, update))
        .toList(),
  );
}

BlockNode? _findBlock(PageModel? page, String id) {
  if (page == null) return null;
  for (final section in page.sections) {
    for (final child in section.children) {
      final found = _findInNode(child, id);
      if (found != null) return found;
    }
  }
  return null;
}

BlockNode? _findInNode(BlockNode node, String id) {
  if (node.id == id) return node;
  for (final child in node.children) {
    final found = _findInNode(child, id);
    if (found != null) return found;
  }
  return null;
}

BlockDefinition? _definition(String type) => BlockRegistry.get(type);
