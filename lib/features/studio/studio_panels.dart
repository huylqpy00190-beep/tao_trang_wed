import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/models/block_style.dart';
import '../../core/models/site_settings_model.dart';
import '../../core/models/template_model.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'block_registry.dart';
import 'editor_provider.dart';
import 'modular_components.dart';
import 'property_panel.dart';
import 'save_template_and_json_dialogs.dart';
import 'site_settings_provider.dart';

final hiddenBlockTypesProvider = StateProvider<Set<String>>(
  (ref) => <String>{},
);

enum StudioPanel { blocks, columns, components, layers, settings }

class StudioLeftPanel extends ConsumerWidget {
  const StudioLeftPanel({
    required this.pageId,
    required this.studioMode,
    required this.panel,
    required this.onPanelChanged,
    required this.onDragStart,
    required this.onAddBlock,
    super.key,
  });

  final String pageId;
  final String studioMode;
  final StudioPanel panel;
  final ValueChanged<StudioPanel> onPanelChanged;
  final ValueChanged<String> onDragStart;
  final ValueChanged<String> onAddBlock;

  @override
  Widget build(BuildContext context, WidgetRef ref) => Row(
    children: [
      NavigationRail(
        selectedIndex: panel.index,
        onDestinationSelected: (index) =>
            onPanelChanged(StudioPanel.values[index]),
        labelType: NavigationRailLabelType.all,
        minWidth: 64,
        destinations: const [
          NavigationRailDestination(
            icon: Icon(Icons.widgets_outlined),
            label: Text('Khối'),
          ),
          NavigationRailDestination(
            icon: Icon(Icons.view_column_outlined),
            label: Text('Chia cột'),
          ),
          NavigationRailDestination(
            icon: Icon(Icons.extension_outlined),
            label: Text('Thành phần'),
          ),
          NavigationRailDestination(
            icon: Icon(Icons.layers_outlined),
            label: Text('Layers'),
          ),
          NavigationRailDestination(
            icon: Icon(Icons.tune_outlined),
            label: Text('Cài đặt'),
          ),
        ],
      ),
      const VerticalDivider(width: 1),
      Expanded(
        child: _PanelBody(
          pageId: pageId,
          studioMode: studioMode,
          panel: panel,
          onDragStart: onDragStart,
          onAddBlock: onAddBlock,
        ),
      ),
    ],
  );
}

class _PanelBody extends ConsumerWidget {
  const _PanelBody({
    required this.pageId,
    required this.studioMode,
    required this.panel,
    required this.onDragStart,
    required this.onAddBlock,
  });

  final String pageId;
  final String studioMode;
  final StudioPanel panel;
  final ValueChanged<String> onDragStart;
  final ValueChanged<String> onAddBlock;

  @override
  Widget build(BuildContext context, WidgetRef ref) => Padding(
    padding: const EdgeInsets.all(14),
    child: switch (panel) {
      StudioPanel.blocks => _BlockLibrary(
        onDragStart: onDragStart,
        onAddBlock: onAddBlock,
      ),
      StudioPanel.components =>
        studioMode == 'modular'
            ? ModularComponentLibrary(
                pageId: pageId,
                onAddComponent: onAddBlock,
              )
            : _BlockLibrary(onDragStart: onDragStart, onAddBlock: onAddBlock),
      StudioPanel.columns => const _ColumnsPanel(),
      StudioPanel.layers => _LayersPanel(pageId: pageId),
      StudioPanel.settings => _SettingsPanel(pageId: pageId),
    },
  );
}

class _BlockLibrary extends ConsumerStatefulWidget {
  const _BlockLibrary({required this.onDragStart, required this.onAddBlock});

  final ValueChanged<String> onDragStart;
  final ValueChanged<String> onAddBlock;

  @override
  ConsumerState<_BlockLibrary> createState() => _BlockLibraryState();
}

class _BlockLibraryState extends ConsumerState<_BlockLibrary> {
  static const _allCategories = 'Tất cả nhóm';
  String _query = '';
  String _category = _allCategories;

  @override
  Widget build(BuildContext context) {
    final hidden = ref.watch(hiddenBlockTypesProvider);
    final all = BlockRegistry.all;
    final categories = all.map((item) => item.category).toSet().toList()
      ..sort();
    final query = _query.trim().toLowerCase();
    final visible = all
        .where((definition) {
          final matchesQuery =
              query.isEmpty ||
              definition.label.toLowerCase().contains(query) ||
              definition.category.toLowerCase().contains(query) ||
              definition.type.toLowerCase().contains(query);
          final matchesCategory =
              _category == _allCategories || definition.category == _category;
          return !hidden.contains(definition.type) &&
              matchesQuery &&
              matchesCategory;
        })
        .toList(growable: false);
    final hiddenDefinitions = all
        .where((definition) {
          final matchesQuery =
              query.isEmpty ||
              definition.label.toLowerCase().contains(query) ||
              definition.category.toLowerCase().contains(query) ||
              definition.type.toLowerCase().contains(query);
          return hidden.contains(definition.type) && matchesQuery;
        })
        .toList(growable: false);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text('Thư viện khối', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 5),
        const Text('Kéo khối vào trang hoặc nhấn để thêm.'),
        const SizedBox(height: 12),
        TextField(
          onChanged: (value) => setState(() => _query = value),
          decoration: const InputDecoration(
            isDense: true,
            hintText: 'Tìm khối theo tên hoặc nhóm',
            prefixIcon: Icon(Icons.search, size: 18),
          ),
        ),
        const SizedBox(height: 8),
        DropdownButtonFormField<String>(
          value: categories.contains(_category) ? _category : _allCategories,
          decoration: const InputDecoration(isDense: true, labelText: 'Nhóm'),
          items: [
            const DropdownMenuItem(
              value: _allCategories,
              child: Text(_allCategories),
            ),
            ...categories.map(
              (category) => DropdownMenuItem(
                value: category,
                child: Text(category, overflow: TextOverflow.ellipsis),
              ),
            ),
          ],
          onChanged: (value) =>
              setState(() => _category = value ?? _allCategories),
        ),
        const SizedBox(height: 8),
        Expanded(
          child: ListView(
            children: [
              if (visible.isEmpty)
                const Padding(
                  padding: EdgeInsets.symmetric(vertical: 22),
                  child: EmptyStateView(
                    title: 'Không tìm thấy khối',
                    description: 'Thử từ khóa khác hoặc khôi phục khối đã ẩn.',
                    icon: Icons.search_off_outlined,
                  ),
                ),
              for (final definition in visible)
                _buildBlockTile(context, definition),
              if (hiddenDefinitions.isNotEmpty)
                ExpansionTile(
                  tilePadding: EdgeInsets.zero,
                  title: Text('Khối đã ẩn (${hiddenDefinitions.length})'),
                  children: [
                    for (final definition in hiddenDefinitions)
                      ListTile(
                        dense: true,
                        leading: Icon(definition.icon),
                        title: Text(definition.label),
                        trailing: IconButton(
                          tooltip: 'Khôi phục khối',
                          icon: const Icon(Icons.restore),
                          onPressed: () => _setHidden(definition.type, false),
                        ),
                      ),
                  ],
                ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildBlockTile(BuildContext context, BlockDefinition definition) {
    final tile = Card(
      child: ListTile(
        dense: true,
        leading: Icon(definition.icon),
        title: Text(definition.label),
        subtitle: Text(definition.category),
        trailing: IconButton(
          tooltip: 'Ẩn khối khỏi thư viện',
          icon: const Icon(Icons.visibility_off_outlined, size: 18),
          onPressed: () => _setHidden(definition.type, true),
        ),
        onTap: () => widget.onAddBlock(definition.type),
      ),
    );
    return Padding(
      padding: const EdgeInsets.only(bottom: 7),
      child: Draggable<String>(
        data: 'new:${definition.type}',
        onDragStarted: () => widget.onDragStart(definition.type),
        feedback: Material(
          color: Colors.transparent,
          child: SizedBox(width: 220, child: tile),
        ),
        childWhenDragging: Opacity(opacity: .35, child: tile),
        child: tile,
      ),
    );
  }

  void _setHidden(String type, bool isHidden) {
    final controller = ref.read(hiddenBlockTypesProvider.notifier);
    final next = {...controller.state};
    if (isHidden) {
      next.add(type);
    } else {
      next.remove(type);
    }
    controller.state = next;
  }
}

class _ColumnsPanel extends StatelessWidget {
  const _ColumnsPanel();

  @override
  Widget build(BuildContext context) => const EmptyStateView(
    title: 'Bố cục cơ bản',
    description:
        'Bản dựng hỗ trợ thêm khối nhanh vào Section hiện tại trên Canvas.',
    icon: Icons.view_column_outlined,
  );
}

class _SettingsPanel extends ConsumerWidget {
  const _SettingsPanel({required this.pageId});
  final String pageId;

  Future<void> _toggleQuickTheme(
    BuildContext context,
    WidgetRef ref,
    String siteId,
    SiteSettingsModel current,
  ) async {
    final nextDark = !current.theme.isDark;
    final preset = SiteThemeConfig.defaults(dark: nextDark);
    final updated = current.copyWith(
      theme: current.theme.copyWith(
        mode: nextDark ? 'dark' : 'light',
        backgroundColor: preset.backgroundColor,
        textColor: preset.textColor,
      ),
    );
    try {
      await ref.read(siteSettingsProvider(siteId).notifier).save(updated);
      if (context.mounted) {
        AppToast.show(
          context,
          'Đã chuyển Website sang ${nextDark ? "Dark Mode" : "Light Mode"}.',
        );
      }
    } catch (error) {
      if (context.mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final page = ref.watch(pageEditorProvider(pageId)).valueOrNull;
    final siteId = page?.siteId;
    final settings = siteId == null
        ? null
        : ref.watch(siteSettingsProvider(siteId)).valueOrNull;

    return ListView(
      children: [
        Text(
          'Website, Theme & Mẫu',
          style: Theme.of(context).textTheme.titleMedium,
        ),
        const SizedBox(height: 12),
        if (siteId != null && settings != null) ...[
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Giao diện Website Tông tối'),
            subtitle: Text(
              'Màu chính: ${settings.theme.primaryColor} · Nền: ${settings.theme.backgroundColor}',
            ),
            value: settings.theme.isDark,
            onChanged: (_) =>
                _toggleQuickTheme(context, ref, siteId, settings),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: () => context.go(
              '/app/studio/site/$siteId/settings?returnPageId=$pageId',
            ),
            icon: const Icon(Icons.palette_outlined, size: 18),
            label: const Text('Bảng màu, Popup & Footer'),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: () => context.go(
              '/app/studio/site/$siteId/settings?returnPageId=$pageId&tab=1',
            ),
            icon: const Icon(Icons.account_tree_outlined, size: 18),
            label: const Text('Menu điều hướng đa cấp'),
          ),
          const Divider(height: 24),
        ],
        if (page != null) ...[
          OutlinedButton.icon(
            onPressed: () async {
              final saved = await showDialog<WebsiteTemplateModel>(
                context: context,
                builder: (_) => SavePageAsTemplateDialog(
                  pageId: pageId,
                  siteId: page.siteId,
                  defaultTitle: page.title,
                ),
              );
              if (saved != null && context.mounted) {
                AppToast.show(
                  context,
                  'Đã lưu mẫu "${saved.name}" vào Kho mẫu.',
                );
              }
            },
            icon: const Icon(Icons.bookmark_add_outlined, size: 18),
            label: const Text('Lưu trang này làm mẫu'),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: () => showDialog<void>(
              context: context,
              builder: (_) => PageJsonImportExportDialog(pageId: pageId),
            ),
            icon: const Icon(Icons.data_object, size: 18),
            label: const Text('Import / Export JSON trang'),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: () => context.go('/app/studio/templates'),
            icon: const Icon(Icons.style_outlined, size: 18),
            label: const Text('Mở Kho mẫu Website'),
          ),
          const Divider(height: 24),
        ],
        const ListTile(
          contentPadding: EdgeInsets.zero,
          leading: Icon(Icons.cloud_done_outlined),
          title: Text('Lưu nháp tự động'),
          subtitle: Text('Mỗi thay đổi được lưu sau khi bạn dừng chỉnh sửa.'),
        ),
      ],
    );
  }
}

class _LayersPanel extends ConsumerWidget {
  const _LayersPanel({required this.pageId});
  final String pageId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final order = ref.watch(blockOrderProvider(pageId));
    if (order.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa có lớp',
        description: 'Thêm một khối để lớp xuất hiện tại đây.',
        icon: Icons.layers_outlined,
      );
    }
    final selected = ref.watch(selectedBlockProvider(pageId));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text('Lớp / Layers', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 12),
        Expanded(
          child: ReorderableListView.builder(
            itemCount: order.length,
            onReorder: (oldIndex, newIndex) {
              if (newIndex > oldIndex) newIndex--;
              ref
                  .read(pageEditorProvider(pageId).notifier)
                  .moveBlock(order[oldIndex], newIndex);
            },
            itemBuilder: (context, index) {
              final id = order[index];
              final node = ref.watch(
                blockProvider((pageId: pageId, blockId: id)),
              );
              if (node == null) return const SizedBox.shrink();
              return ListTile(
                key: ValueKey(id),
                dense: true,
                selected: selected == id,
                leading: Icon(
                  BlockRegistry.get(node.type)?.icon ?? Icons.widgets_outlined,
                  size: 18,
                ),
                title: Text(BlockRegistry.get(node.type)?.label ?? node.type),
                onTap: () =>
                    ref.read(selectedBlockProvider(pageId).notifier).state = id,
                trailing: IconButton(
                  tooltip: node.visibility == BlockVisibility.visible
                      ? 'Ẩn'
                      : 'Hiện',
                  icon: Icon(
                    node.visibility == BlockVisibility.visible
                        ? Icons.visibility_outlined
                        : Icons.visibility_off_outlined,
                    size: 18,
                  ),
                  onPressed: () => ref
                      .read(pageEditorProvider(pageId).notifier)
                      .setVisibility(
                        id,
                        node.visibility != BlockVisibility.visible,
                      ),
                ),
              );
            },
          ),
        ),
      ],
    );
  }
}

class StudioPropertyPanel extends StatelessWidget {
  const StudioPropertyPanel({
    required this.pageId,
    required this.search,
    required this.onSearchChanged,
    super.key,
  });

  final String pageId;
  final String search;
  final ValueChanged<String> onSearchChanged;

  @override
  Widget build(BuildContext context) => PropertyPanel(
    pageId: pageId,
    search: search,
    onSearchChanged: onSearchChanged,
  );
}
