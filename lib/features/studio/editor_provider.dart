import 'dart:async';

import 'package:dio/dio.dart';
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

final undoRedoStateProvider =
    StateProvider.family<({bool canUndo, bool canRedo}), String>(
      (ref, pageId) => (canUndo: false, canRedo: false),
    );

final selectedBlockProvider = StateProvider.family<String?, String>(
  (ref, pageId) => null,
);

final selectedSectionProvider = StateProvider.family<String?, String>(
  (ref, pageId) => null,
);

/// Provides the `siteId` of the page currently being edited or previewed in Studio,
/// so interactive blocks (Shop, Pricing, Booking) query the exact active website.
final currentStudioSiteIdProvider = Provider<String?>((ref) => null);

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

final visibleSectionIdsProvider = Provider.family<List<String>, String>((
  ref,
  pageId,
) {
  final joined = ref.watch(
    pageEditorProvider(pageId).select((value) {
      final sections = value.valueOrNull?.sections ?? const <SectionModel>[];
      return sections
          .where((s) => s.visible)
          .map((s) => s.id)
          .join('|~|');
    }),
  );
  return joined.isEmpty ? const <String>[] : joined.split('|~|');
});

final sectionBlockOrderProvider =
    Provider.family<List<String>, ({String pageId, String sectionId})>((
      ref,
      key,
    ) {
      final joined = ref.watch(
        pageEditorProvider(key.pageId).select((value) {
          final sections =
              value.valueOrNull?.sections ?? const <SectionModel>[];
          for (final section in sections) {
            if (section.id == key.sectionId) {
              return section.children.map((n) => n.id).join('|~|');
            }
          }
          return '';
        }),
      );
      return joined.isEmpty ? const <String>[] : joined.split('|~|');
    });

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
  Future<void>? _inFlightSave;
  bool _queuedSave = false;
  bool _disposed = false;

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
    _disposed = false;
    ref.onDispose(() {
      _disposed = true;
      _debounce?.cancel();
    });
    final page = await _load(pageId);
    _version = page.versionNumber;
    _syncHistoryFlags();
    return page.document;
  }

  void _syncHistoryFlags() {
    if (_disposed) return;
    Future.microtask(() {
      if (_disposed) return;
      final next = (canUndo: _undo.isNotEmpty, canRedo: _redo.isNotEmpty);
      final notifier = ref.read(undoRedoStateProvider(pageId).notifier);
      if (notifier.state != next) {
        notifier.state = next;
      }
    });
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
    if (!_disposed) {
      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.saved;
    }
    _syncHistoryFlags();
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

  void addBlock(String type, {int? index, String? sectionId}) {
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
      final requestedSection =
          sectionId ?? ref.read(selectedSectionProvider(pageId));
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

  void moveBlock(String id, int targetIndex, {String? targetSectionId}) {
    final page = state.valueOrNull;
    if (page == null || page.sections.isEmpty) return;
    _commit(page, (current) {
      final sections = current.sections.toList();
      final sourceSection = sections.indexWhere(
        (section) => section.children.any((node) => node.id == id),
      );
      if (sourceSection < 0) return current;
      final destSection = targetSectionId == null
          ? sourceSection
          : sections.indexWhere((s) => s.id == targetSectionId);
      final effectiveDest = destSection < 0 ? sourceSection : destSection;

      if (effectiveDest == sourceSection) {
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
      } else {
        final sourceNodes = sections[sourceSection].children.toList();
        final sourceIndex = sourceNodes.indexWhere((node) => node.id == id);
        if (sourceIndex < 0) return current;
        final node = sourceNodes.removeAt(sourceIndex);
        final destNodes = sections[effectiveDest].children.toList();
        final target = targetIndex.clamp(0, destNodes.length);
        destNodes.insert(target, node);
        sections[sourceSection] = sections[sourceSection].copyWith(
          children: sourceNodes,
        );
        sections[effectiveDest] = sections[effectiveDest].copyWith(
          children: destNodes,
        );
        ref.read(selectedSectionProvider(pageId).notifier).state =
            sections[effectiveDest].id;
      }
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
    _syncHistoryFlags();
    _scheduleSave();
  }

  void redo() {
    final current = state.valueOrNull;
    if (current == null || _redo.isEmpty) return;
    _undo.add(current);
    state = AsyncData(_redo.removeLast());
    _syncHistoryFlags();
    _scheduleSave();
  }

  /// Single-flight serialized save preventing concurrent PUT 409 races.
  Future<void> saveNow() async {
    _debounce?.cancel();
    if (_inFlightSave != null) {
      _queuedSave = true;
      await _inFlightSave;
      return;
    }

    final runner = _performSaveLoop();
    _inFlightSave = runner;
    try {
      await runner;
    } finally {
      if (identical(_inFlightSave, runner)) {
        _inFlightSave = null;
      }
    }
  }

  Future<void> _performSaveLoop() async {
    do {
      _queuedSave = false;
      final document = state.valueOrNull;
      if (document == null || _disposed) return;

      ref.read(draftSaveStatusProvider(pageId).notifier).state =
          DraftSaveStatus.saving;

      try {
        final response = await ref
            .read(apiClientProvider)
            .dio
            .put<Map<String, dynamic>>(
              '/pages/$pageId',
              data: {
                'document': document.toJson(),
                'expectedVersion': _version,
              },
            );
        _version = response.data?['versionNumber'] as int? ?? _version + 1;
        if (state.valueOrNull != document) {
          _queuedSave = true;
        } else if (!_disposed) {
          ref.read(draftSaveStatusProvider(pageId).notifier).state =
              DraftSaveStatus.saved;
        }
      } on DioException catch (err) {
        if (err.response?.statusCode == 409) {
          final data = err.response?.data;
          final latest = data is Map ? data['latestVersion'] : null;
          if (latest is int && latest > 0 && latest != _version) {
            // Retry once against latest draft version if local counter drifted
            _version = latest;
            try {
              final latestDoc = state.valueOrNull ?? document;
              final retryRes = await ref
                  .read(apiClientProvider)
                  .dio
                  .put<Map<String, dynamic>>(
                    '/pages/$pageId',
                    data: {
                      'document': latestDoc.toJson(),
                      'expectedVersion': _version,
                    },
                  );
              _version =
                  retryRes.data?['versionNumber'] as int? ?? _version + 1;
              if (!_disposed) {
                ref.read(draftSaveStatusProvider(pageId).notifier).state =
                    DraftSaveStatus.saved;
              }
              if (state.valueOrNull != latestDoc) {
                _queuedSave = true;
              }
              continue;
            } on Object {
              // Fall through to error status
            }
          }
        }
        if (!_disposed) {
          ref.read(draftSaveStatusProvider(pageId).notifier).state =
              DraftSaveStatus.error;
        }
        return;
      } on Object {
        if (!_disposed) {
          ref.read(draftSaveStatusProvider(pageId).notifier).state =
              DraftSaveStatus.error;
        }
        return;
      }
    } while (_queuedSave && !_disposed);
  }

  Future<Map<String, dynamic>> createNamedVersion({
    required String name,
    String note = '',
  }) async {
    _debounce?.cancel();
    if (_inFlightSave != null) {
      await _inFlightSave;
    }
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
      if (!_disposed) {
        ref.read(draftSaveStatusProvider(pageId).notifier).state =
            DraftSaveStatus.saved;
      }
      final rawVersion = response.data?['version'];
      return rawVersion is Map
          ? Map<String, dynamic>.from(rawVersion)
          : const <String, dynamic>{};
    } catch (_) {
      if (!_disposed) {
        ref.read(draftSaveStatusProvider(pageId).notifier).state =
            DraftSaveStatus.error;
      }
      rethrow;
    }
  }

  Future<void> restoreVersion(String versionId) async {
    _debounce?.cancel();
    if (_inFlightSave != null) {
      await _inFlightSave;
    }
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
      _syncHistoryFlags();
      if (!_disposed) {
        ref.read(draftSaveStatusProvider(pageId).notifier).state =
            DraftSaveStatus.saved;
      }
    } catch (_) {
      if (!_disposed) {
        ref.read(draftSaveStatusProvider(pageId).notifier).state =
            DraftSaveStatus.error;
      }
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
    _syncHistoryFlags();
    _scheduleSave();
  }

  void _scheduleSave() {
    if (_disposed) return;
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
