import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:uuid/uuid.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/site_settings_model.dart';
import '../../core/models/template_model.dart';
import 'studio_data_provider.dart';

@immutable
class TemplateFilterState {
  const TemplateFilterState({
    this.industry = 'all',
    this.appearance = 'all',
    this.query = '',
  });

  final String industry;
  final String appearance;
  final String query;

  TemplateFilterState copyWith({
    String? industry,
    String? appearance,
    String? query,
  }) => TemplateFilterState(
    industry: industry ?? this.industry,
    appearance: appearance ?? this.appearance,
    query: query ?? this.query,
  );
}

final templateFilterProvider = StateProvider<TemplateFilterState>(
  (ref) => const TemplateFilterState(),
);

final templatesProvider = FutureProvider<List<WebsiteTemplateModel>>((
  ref,
) async {
  final filter = ref.watch(templateFilterProvider);
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>(
        '/templates',
        queryParameters: <String, dynamic>{
          if (filter.industry != 'all') 'industry': filter.industry,
          if (filter.appearance != 'all') 'appearance': filter.appearance,
          if (filter.query.trim().isNotEmpty) 'q': filter.query.trim(),
        },
      );
  final raw = response.data?['templates'] as List<dynamic>? ?? const [];
  return raw
      .whereType<Map<dynamic, dynamic>>()
      .map(
        (item) => WebsiteTemplateModel.fromJson(
          Map<String, dynamic>.from(item),
        ),
      )
      .toList();
});

class TemplateActionsController {
  const TemplateActionsController(this.ref);
  final Ref ref;

  Future<String> createSiteFromTemplate({
    required String templateId,
    required String name,
    required String slug,
  }) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/templates/$templateId/create-site',
          data: <String, dynamic>{'name': name, 'slug': slug},
        );
    ref.invalidate(sitesProvider);
    final homePageId = response.data?['homePageId'];
    if (homePageId is! String || homePageId.isEmpty) {
      throw const FormatException('Máy chủ không trả về trang chủ mới.');
    }
    return homePageId;
  }

  Future<WebsiteTemplateModel> savePageAsTemplate({
    required String pageId,
    required String name,
    required String industry,
    required String appearance,
    String description = '',
  }) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/templates',
          data: <String, dynamic>{
            'pageId': pageId,
            'name': name,
            'industry': industry,
            'appearance': appearance,
            'description': description,
          },
        );
    ref.invalidate(templatesProvider);
    final raw = response.data?['template'];
    if (raw is! Map) {
      throw const FormatException('Máy chủ không trả về thông tin mẫu đã lưu.');
    }
    return WebsiteTemplateModel.fromJson(Map<String, dynamic>.from(raw));
  }

  Future<void> deleteTemplate(String templateId) async {
    await ref.read(apiClientProvider).dio.delete<void>('/templates/$templateId');
    ref.invalidate(templatesProvider);
  }
}

final templateActionsProvider = Provider<TemplateActionsController>(
  (ref) => TemplateActionsController(ref),
);

final siteSettingsProvider =
    AsyncNotifierProvider.family<SiteSettingsController, SiteSettingsModel, String>(
      SiteSettingsController.new,
    );

class SiteSettingsController
    extends FamilyAsyncNotifier<SiteSettingsModel, String> {
  String get siteId => arg;

  @override
  Future<SiteSettingsModel> build(String siteId) => _fetch(siteId);

  Future<SiteSettingsModel> _fetch(String id) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .get<Map<String, dynamic>>('/sites/$id/settings');
    final raw = response.data?['settings'];
    if (raw is Map) {
      return SiteSettingsModel.fromJson(Map<String, dynamic>.from(raw));
    }
    return const SiteSettingsModel();
  }

  void previewDraft(SiteSettingsModel draft) {
    state = AsyncData(draft);
  }

  Future<void> save(SiteSettingsModel next, {String? siteName}) async {
    final previous = state.valueOrNull;
    state = AsyncData(next);
    try {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .put<Map<String, dynamic>>(
            '/sites/$siteId/settings',
            data: <String, dynamic>{
              'settings': next.toJson(),
              if (siteName != null && siteName.trim().isNotEmpty)
                'siteName': siteName.trim(),
            },
          );
      final saved = response.data?['settings'];
      if (saved is Map) {
        state = AsyncData(
          SiteSettingsModel.fromJson(Map<String, dynamic>.from(saved)),
        );
      }
      if (siteName != null) ref.invalidate(sitesProvider);
    } catch (error) {
      if (previous != null) state = AsyncData(previous);
      rethrow;
    }
  }
}

final siteNavigationMenuProvider = AsyncNotifierProvider.family<
  SiteNavigationMenuController,
  NavigationMenuModel,
  String
>(SiteNavigationMenuController.new);

class FlattenedNavNode {
  const FlattenedNavNode({
    required this.item,
    required this.depth,
    required this.parentId,
    required this.indexInSiblings,
    required this.siblingCount,
  });

  final NavMenuItemModel item;
  final int depth;
  final String? parentId;
  final int indexInSiblings;
  final int siblingCount;
}

class SiteNavigationMenuController
    extends FamilyAsyncNotifier<NavigationMenuModel, String> {
  String get siteId => arg;
  static const _uuid = Uuid();
  static const int maxDepth = 2;

  @override
  Future<NavigationMenuModel> build(String siteId) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .get<Map<String, dynamic>>('/sites/$siteId/menus');
    final raw = response.data?['menu'];
    if (raw is Map) {
      return NavigationMenuModel.fromJson(Map<String, dynamic>.from(raw));
    }
    return NavigationMenuModel(id: '', siteId: siteId);
  }

  static List<FlattenedNavNode> flatten(List<NavMenuItemModel> items) {
    final out = <FlattenedNavNode>[];
    void walk(List<NavMenuItemModel> list, int depth, String? parentId) {
      for (var i = 0; i < list.length; i++) {
        final node = list[i];
        out.add(
          FlattenedNavNode(
            item: node,
            depth: depth,
            parentId: parentId,
            indexInSiblings: i,
            siblingCount: list.length,
          ),
        );
        if (node.children.isNotEmpty) {
          walk(node.children, depth + 1, node.id);
        }
      }
    }

    walk(items, 0, null);
    return out;
  }

  void updateLocalItems(List<NavMenuItemModel> items) {
    final current = state.valueOrNull;
    if (current == null) return;
    state = AsyncData(current.copyWith(items: items));
  }

  void addRootItem({
    required String label,
    required String url,
    String? pageId,
    bool openInNewTab = false,
  }) {
    final current = state.valueOrNull;
    if (current == null) return;
    final added = NavMenuItemModel(
      id: _uuid.v4(),
      label: label,
      url: url,
      pageId: pageId,
      openInNewTab: openInNewTab,
    );
    updateLocalItems([...current.items, added]);
  }

  void addChildItem({
    required String parentId,
    required String label,
    required String url,
    String? pageId,
    bool openInNewTab = false,
  }) {
    final current = state.valueOrNull;
    if (current == null) return;
    final added = NavMenuItemModel(
      id: _uuid.v4(),
      label: label,
      url: url,
      pageId: pageId,
      openInNewTab: openInNewTab,
    );
    updateLocalItems(
      _mapTree(current.items, (node) {
        if (node.id != parentId) return node;
        return node.copyWith(children: [...node.children, added]);
      }),
    );
  }

  void updateItem(NavMenuItemModel updated) {
    final current = state.valueOrNull;
    if (current == null) return;
    updateLocalItems(
      _mapTree(current.items, (node) => node.id == updated.id ? updated : node),
    );
  }

  void deleteItem(String itemId) {
    final current = state.valueOrNull;
    if (current == null) return;
    updateLocalItems(_removeFromTree(current.items, itemId).$1);
  }

  void reorderFlattened(int oldFlatIndex, int newFlatIndex) {
    final current = state.valueOrNull;
    if (current == null) return;
    final flat = flatten(current.items);
    if (oldFlatIndex < 0 || oldFlatIndex >= flat.length) return;
    final movingNode = flat[oldFlatIndex];
    final movingId = movingNode.item.id;
    final subtreeIds = _collectIds(movingNode.item);

    var adjustedTarget = newFlatIndex;
    if (adjustedTarget > oldFlatIndex) {
      adjustedTarget -= subtreeIds.length;
    }
    final (withoutSubtree, extracted) = _removeFromTree(current.items, movingId);
    if (extracted == null) return;

    final remainingFlat = flatten(withoutSubtree);
    if (remainingFlat.isEmpty) {
      updateLocalItems([extracted]);
      return;
    }
    final clampedIndex = adjustedTarget.clamp(0, remainingFlat.length);
    if (clampedIndex == remainingFlat.length) {
      final last = remainingFlat.last;
      if (last.parentId == null) {
        updateLocalItems([...withoutSubtree, extracted]);
      } else {
        updateLocalItems(
          _insertAfterSibling(withoutSubtree, last.item.id, extracted),
        );
      }
      return;
    }

    final anchor = remainingFlat[clampedIndex];
    if (anchor.parentId == null) {
      final topIndex = withoutSubtree.indexWhere((e) => e.id == anchor.item.id);
      final nextTop = [...withoutSubtree]..insert(topIndex.clamp(0, withoutSubtree.length), extracted);
      updateLocalItems(nextTop);
    } else {
      updateLocalItems(
        _insertBeforeSibling(withoutSubtree, anchor.item.id, extracted),
      );
    }
  }

  void nestUnderItem({required String movingId, required String targetParentId}) {
    final current = state.valueOrNull;
    if (current == null || movingId == targetParentId) return;
    final flat = flatten(current.items);
    final movingEntry = flat.where((e) => e.item.id == movingId).firstOrNull;
    final targetEntry =
        flat.where((e) => e.item.id == targetParentId).firstOrNull;
    if (movingEntry == null || targetEntry == null) return;
    if (_collectIds(movingEntry.item).contains(targetParentId)) return;
    final movingSubtreeHeight = _subtreeDepth(movingEntry.item);
    if (targetEntry.depth + 1 + movingSubtreeHeight > maxDepth) return;

    final (withoutMoving, extracted) = _removeFromTree(current.items, movingId);
    if (extracted == null) return;
    updateLocalItems(
      _mapTree(withoutMoving, (node) {
        if (node.id != targetParentId) return node;
        return node.copyWith(children: [...node.children, extracted]);
      }),
    );
  }

  void indentItem(String itemId) {
    final current = state.valueOrNull;
    if (current == null) return;
    final flat = flatten(current.items);
    final entry = flat.where((e) => e.item.id == itemId).firstOrNull;
    if (entry == null || entry.indexInSiblings == 0) return;
    final siblings = entry.parentId == null
        ? current.items
        : _findNode(current.items, entry.parentId!)?.children ?? const [];
    if (entry.indexInSiblings - 1 < 0 ||
        entry.indexInSiblings - 1 >= siblings.length) {
      return;
    }
    final previousSibling = siblings[entry.indexInSiblings - 1];
    nestUnderItem(movingId: itemId, targetParentId: previousSibling.id);
  }

  void outdentItem(String itemId) {
    final current = state.valueOrNull;
    if (current == null) return;
    final flat = flatten(current.items);
    final entry = flat.where((e) => e.item.id == itemId).firstOrNull;
    if (entry == null || entry.parentId == null) return;
    final parentId = entry.parentId!;
    final (withoutItem, extracted) = _removeFromTree(current.items, itemId);
    if (extracted == null) return;
    updateLocalItems(_insertAfterSibling(withoutItem, parentId, extracted));
  }

  Future<void> save({String? name}) async {
    final current = state.valueOrNull;
    if (current == null) return;
    final response = await ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/sites/$siteId/menus',
          data: <String, dynamic>{
            'name': name ?? current.name,
            'items': current.items.map((e) => e.toJson()).toList(),
          },
        );
    final raw = response.data?['menu'];
    if (raw is Map) {
      state = AsyncData(
        NavigationMenuModel.fromJson(Map<String, dynamic>.from(raw)),
      );
    }
  }

  static List<NavMenuItemModel> _mapTree(
    List<NavMenuItemModel> list,
    NavMenuItemModel Function(NavMenuItemModel) transform,
  ) => list
      .map(
        (item) => transform(
          item.copyWith(children: _mapTree(item.children, transform)),
        ),
      )
      .toList();

  static (List<NavMenuItemModel>, NavMenuItemModel?) _removeFromTree(
    List<NavMenuItemModel> list,
    String targetId,
  ) {
    NavMenuItemModel? removed;
    final next = <NavMenuItemModel>[];
    for (final item in list) {
      if (item.id == targetId) {
        removed = item;
        continue;
      }
      final (childList, childRemoved) = _removeFromTree(
        item.children,
        targetId,
      );
      if (childRemoved != null) removed = childRemoved;
      next.add(item.copyWith(children: childList));
    }
    return (next, removed);
  }

  static List<NavMenuItemModel> _insertBeforeSibling(
    List<NavMenuItemModel> list,
    String siblingId,
    NavMenuItemModel inserted,
  ) {
    final directIndex = list.indexWhere((e) => e.id == siblingId);
    if (directIndex >= 0) {
      return [...list]..insert(directIndex, inserted);
    }
    return list
        .map(
          (item) => item.copyWith(
            children: _insertBeforeSibling(item.children, siblingId, inserted),
          ),
        )
        .toList();
  }

  static List<NavMenuItemModel> _insertAfterSibling(
    List<NavMenuItemModel> list,
    String siblingId,
    NavMenuItemModel inserted,
  ) {
    final directIndex = list.indexWhere((e) => e.id == siblingId);
    if (directIndex >= 0) {
      return [...list]..insert(directIndex + 1, inserted);
    }
    return list
        .map(
          (item) => item.copyWith(
            children: _insertAfterSibling(item.children, siblingId, inserted),
          ),
        )
        .toList();
  }

  static NavMenuItemModel? _findNode(
    List<NavMenuItemModel> list,
    String id,
  ) {
    for (final item in list) {
      if (item.id == id) return item;
      final found = _findNode(item.children, id);
      if (found != null) return found;
    }
    return null;
  }

  static Set<String> _collectIds(NavMenuItemModel node) {
    final ids = <String>{node.id};
    for (final child in node.children) {
      ids.addAll(_collectIds(child));
    }
    return ids;
  }

  static int _subtreeDepth(NavMenuItemModel node) {
    if (node.children.isEmpty) return 0;
    var deepest = 0;
    for (final child in node.children) {
      final d = 1 + _subtreeDepth(child);
      if (d > deepest) deepest = d;
    }
    return deepest;
  }
}
