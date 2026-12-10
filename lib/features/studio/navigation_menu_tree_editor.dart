import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/models/site_settings_model.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'site_settings_provider.dart';
import 'studio_data_provider.dart';

class NavigationMenuTreeEditor extends ConsumerStatefulWidget {
  const NavigationMenuTreeEditor({required this.siteId, super.key});

  final String siteId;

  @override
  ConsumerState<NavigationMenuTreeEditor> createState() =>
      _NavigationMenuTreeEditorState();
}

class _NavigationMenuTreeEditorState
    extends ConsumerState<NavigationMenuTreeEditor> {
  bool _saving = false;

  Future<void> _saveMenu() async {
    setState(() => _saving = true);
    try {
      await ref
          .read(siteNavigationMenuProvider(widget.siteId).notifier)
          .save();
      if (mounted) {
        AppToast.show(
          context,
          'Đã lưu cấu trúc Menu điều hướng và đồng bộ lên Canvas & Preview.',
        );
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  Future<void> _openItemDialog({
    String? parentId,
    NavMenuItemModel? existing,
  }) async {
    final result = await showDialog<_MenuItemFormValue>(
      context: context,
      builder: (_) => _NavMenuItemFormDialog(
        siteId: widget.siteId,
        existing: existing,
      ),
    );
    if (result == null || !mounted) return;
    final notifier = ref.read(
      siteNavigationMenuProvider(widget.siteId).notifier,
    );
    if (existing != null) {
      notifier.updateItem(
        existing.copyWith(
          label: result.label,
          url: result.url,
          pageId: result.pageId,
          clearPageId: result.pageId == null,
          openInNewTab: result.openInNewTab,
        ),
      );
    } else if (parentId != null) {
      notifier.addChildItem(
        parentId: parentId,
        label: result.label,
        url: result.url,
        pageId: result.pageId,
        openInNewTab: result.openInNewTab,
      );
    } else {
      notifier.addRootItem(
        label: result.label,
        url: result.url,
        pageId: result.pageId,
        openInNewTab: result.openInNewTab,
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final menuAsync = ref.watch(siteNavigationMenuProvider(widget.siteId));

    return menuAsync.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, _) => EmptyStateView(
        title: 'Không tải được menu điều hướng',
        description: apiErrorMessage(error),
        icon: Icons.menu_open_outlined,
        action: AppButton(
          label: 'Thử lại',
          icon: Icons.refresh,
          onPressed: () =>
              ref.invalidate(siteNavigationMenuProvider(widget.siteId)),
        ),
      ),
      data: (menu) {
        final flatNodes = SiteNavigationMenuController.flatten(menu.items);
        final notifier = ref.read(
          siteNavigationMenuProvider(widget.siteId).notifier,
        );
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Wrap(
              spacing: 12,
              runSpacing: 10,
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Cây Menu điều hướng đa cấp (${flatNodes.length} mục)',
                      style: Theme.of(context).textTheme.titleMedium,
                    ),
                    const SizedBox(height: 3),
                    Text(
                      'Kéo biểu tượng ≡ để sắp xếp thứ tự, kéo thẻ "Gắn con" thả lên mục cha hoặc dùng nút ← / → để phân cấp tối đa 3 tầng.',
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ],
                ),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    AppButton(
                      label: 'Thêm mục gốc',
                      icon: Icons.add,
                      secondary: true,
                      onPressed: () => _openItemDialog(),
                    ),
                    const SizedBox(width: 10),
                    AppButton(
                      label: 'Lưu Menu',
                      icon: Icons.save_outlined,
                      busy: _saving,
                      onPressed: _saveMenu,
                    ),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 16),
            Expanded(
              child: flatNodes.isEmpty
                  ? EmptyStateView(
                      title: 'Menu chưa có mục nào',
                      description:
                          'Thêm mục điều hướng đầu tiên để hiển thị trên Header và Menu dọc.',
                      icon: Icons.account_tree_outlined,
                      action: AppButton(
                        label: 'Thêm mục đầu tiên',
                        icon: Icons.add,
                        onPressed: () => _openItemDialog(),
                      ),
                    )
                  : ReorderableListView.builder(
                      buildDefaultDragHandles: false,
                      itemCount: flatNodes.length,
                      onReorder: notifier.reorderFlattened,
                      itemBuilder: (context, index) {
                        final node = flatNodes[index];
                        return _MenuTreeNodeTile(
                          key: ValueKey(node.item.id),
                          index: index,
                          node: node,
                          onIndent: node.indexInSiblings > 0 &&
                                  node.depth <
                                      SiteNavigationMenuController.maxDepth
                              ? () => notifier.indentItem(node.item.id)
                              : null,
                          onOutdent: node.depth > 0
                              ? () => notifier.outdentItem(node.item.id)
                              : null,
                          onNestDroppedChild: (movingId) =>
                              notifier.nestUnderItem(
                                movingId: movingId,
                                targetParentId: node.item.id,
                              ),
                          onAddChild: node.depth <
                                  SiteNavigationMenuController.maxDepth
                              ? () => _openItemDialog(parentId: node.item.id)
                              : null,
                          onToggleVisible: () => notifier.updateItem(
                            node.item.copyWith(visible: !node.item.visible),
                          ),
                          onEdit: () => _openItemDialog(existing: node.item),
                          onDelete: () => notifier.deleteItem(node.item.id),
                        );
                      },
                    ),
            ),
          ],
        );
      },
    );
  }
}

class _MenuTreeNodeTile extends StatelessWidget {
  const _MenuTreeNodeTile({
    required this.index,
    required this.node,
    required this.onIndent,
    required this.onOutdent,
    required this.onNestDroppedChild,
    required this.onAddChild,
    required this.onToggleVisible,
    required this.onEdit,
    required this.onDelete,
    super.key,
  });

  final int index;
  final FlattenedNavNode node;
  final VoidCallback? onIndent;
  final VoidCallback? onOutdent;
  final ValueChanged<String> onNestDroppedChild;
  final VoidCallback? onAddChild;
  final VoidCallback onToggleVisible;
  final VoidCallback onEdit;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    final item = node.item;
    final scheme = Theme.of(context).colorScheme;
    final indentPx = node.depth * 32.0;

    return DragTarget<String>(
      onWillAcceptWithDetails: (details) =>
          details.data != item.id &&
          node.depth < SiteNavigationMenuController.maxDepth,
      onAcceptWithDetails: (details) => onNestDroppedChild(details.data),
      builder: (context, candidates, _) {
        final receivingChild = candidates.isNotEmpty;
        return Padding(
          padding: EdgeInsets.only(left: indentPx, bottom: 8),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 120),
            decoration: BoxDecoration(
              color: receivingChild
                  ? scheme.primary.withValues(alpha: 0.14)
                  : Theme.of(context).cardTheme.color ?? scheme.surface,
              borderRadius: BorderRadius.circular(13),
              border: Border.all(
                color: receivingChild
                    ? scheme.primary
                    : Theme.of(context).dividerColor,
                width: receivingChild ? 2 : 1,
              ),
            ),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            child: Row(
              children: [
                ReorderableDragStartListener(
                  index: index,
                  child: const Padding(
                    padding: EdgeInsets.symmetric(horizontal: 4, vertical: 6),
                    child: Icon(Icons.drag_indicator, size: 20),
                  ),
                ),
                if (node.depth > 0) ...[
                  Icon(
                    Icons.subdirectory_arrow_right,
                    size: 17,
                    color: scheme.primary,
                  ),
                  const SizedBox(width: 6),
                ],
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 3,
                  ),
                  decoration: BoxDecoration(
                    color: scheme.primary.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: Text(
                    'Cấp ${node.depth + 1}',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                      color: scheme.primary,
                    ),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Opacity(
                    opacity: item.visible ? 1 : 0.5,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Flexible(
                              child: Text(
                                item.label,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: Theme.of(context).textTheme.titleSmall,
                              ),
                            ),
                            if (item.openInNewTab) ...[
                              const SizedBox(width: 6),
                              const Icon(Icons.open_in_new, size: 13),
                            ],
                          ],
                        ),
                        Text(
                          item.pageId != null
                              ? '${item.url} · Liên kết trang Studio'
                              : item.url,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                      ],
                    ),
                  ),
                ),
                Draggable<String>(
                  data: item.id,
                  feedback: Material(
                    elevation: 6,
                    borderRadius: BorderRadius.circular(10),
                    color: scheme.primary,
                    child: Padding(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 8,
                      ),
                      child: Text(
                        'Gắn "${item.label}" làm menu con',
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ),
                  child: Tooltip(
                    message: 'Kéo thả lên mục khác để gắn làm menu con',
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 8,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        border: Border.all(
                          color: Theme.of(context).dividerColor,
                        ),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: const Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(Icons.account_tree_outlined, size: 14),
                          SizedBox(width: 4),
                          Text('Gắn con', style: TextStyle(fontSize: 11)),
                        ],
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 4),
                IconButton(
                  visualDensity: VisualDensity.compact,
                  tooltip: 'Đưa ra cấp cha (←)',
                  onPressed: onOutdent,
                  icon: const Icon(Icons.format_indent_decrease, size: 18),
                ),
                IconButton(
                  visualDensity: VisualDensity.compact,
                  tooltip: 'Thụt vào làm con mục liền trên (→)',
                  onPressed: onIndent,
                  icon: const Icon(Icons.format_indent_increase, size: 18),
                ),
                IconButton(
                  visualDensity: VisualDensity.compact,
                  tooltip: 'Thêm mục con',
                  onPressed: onAddChild,
                  icon: const Icon(Icons.add_circle_outline, size: 18),
                ),
                IconButton(
                  visualDensity: VisualDensity.compact,
                  tooltip: item.visible ? 'Ẩn mục này' : 'Hiện mục này',
                  onPressed: onToggleVisible,
                  icon: Icon(
                    item.visible
                        ? Icons.visibility_outlined
                        : Icons.visibility_off_outlined,
                    size: 18,
                  ),
                ),
                IconButton(
                  visualDensity: VisualDensity.compact,
                  tooltip: 'Chỉnh sửa',
                  onPressed: onEdit,
                  icon: const Icon(Icons.edit_outlined, size: 18),
                ),
                IconButton(
                  visualDensity: VisualDensity.compact,
                  tooltip: 'Xóa mục (cùng menu con)',
                  onPressed: onDelete,
                  icon: Icon(
                    Icons.delete_outline,
                    size: 18,
                    color: scheme.error,
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _MenuItemFormValue {
  const _MenuItemFormValue({
    required this.label,
    required this.url,
    required this.pageId,
    required this.openInNewTab,
  });

  final String label;
  final String url;
  final String? pageId;
  final bool openInNewTab;
}

class _NavMenuItemFormDialog extends ConsumerStatefulWidget {
  const _NavMenuItemFormDialog({
    required this.siteId,
    this.existing,
  });

  final String siteId;
  final NavMenuItemModel? existing;

  @override
  ConsumerState<_NavMenuItemFormDialog> createState() =>
      _NavMenuItemFormDialogState();
}

class _NavMenuItemFormDialogState
    extends ConsumerState<_NavMenuItemFormDialog> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _labelController;
  late final TextEditingController _urlController;
  String? _selectedPageId;
  bool _openInNewTab = false;

  @override
  void initState() {
    super.initState();
    _labelController = TextEditingController(
      text: widget.existing?.label ?? '',
    );
    _urlController = TextEditingController(
      text: widget.existing?.url ?? '/',
    );
    _selectedPageId = widget.existing?.pageId;
    _openInNewTab = widget.existing?.openInNewTab ?? false;
  }

  @override
  void dispose() {
    _labelController.dispose();
    _urlController.dispose();
    super.dispose();
  }

  void _submit() {
    if (!(_formKey.currentState?.validate() ?? false)) return;
    Navigator.of(context).pop(
      _MenuItemFormValue(
        label: _labelController.text.trim(),
        url: _urlController.text.trim(),
        pageId: _selectedPageId,
        openInNewTab: _openInNewTab,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final pagesAsync = ref.watch(sitePagesProvider(widget.siteId));

    return AlertDialog(
      title: Text(
        widget.existing == null ? 'Thêm mục điều hướng' : 'Chỉnh sửa mục menu',
      ),
      content: SizedBox(
        width: 430,
        child: Form(
          key: _formKey,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              pagesAsync.when(
                loading: () => const LinearProgressIndicator(),
                error: (_, __) => const SizedBox.shrink(),
                data: (pages) {
                  final validIds = pages.map((e) => e['id'].toString()).toSet();
                  final dropdownValue =
                      _selectedPageId != null &&
                          validIds.contains(_selectedPageId)
                      ? _selectedPageId
                      : '';
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: AppDropdown<String>(
                      value: dropdownValue ?? '',
                      label: 'Liên kết nhanh tới trang trong Website',
                      options: [
                        const DropdownMenuItem(
                          value: '',
                          child: Text('Đường dẫn tùy chỉnh (URL / Anchor)'),
                        ),
                        ...pages.map((page) {
                          final id = page['id'].toString();
                          final title = page['title']?.toString() ?? 'Trang';
                          final slug = page['slug']?.toString() ?? '';
                          return DropdownMenuItem(
                            value: id,
                            child: Text(
                              '$title (${slug.isEmpty ? "/" : "/$slug"})',
                            ),
                          );
                        }),
                      ],
                      onChanged: (value) {
                        if (value == null || value.isEmpty) {
                          setState(() => _selectedPageId = null);
                          return;
                        }
                        final matched = pages.firstWhere(
                          (p) => p['id'].toString() == value,
                        );
                        final slug = matched['slug']?.toString() ?? '';
                        final isHome = matched['is_home'] == true;
                        setState(() {
                          _selectedPageId = value;
                          if (_labelController.text.trim().isEmpty) {
                            _labelController.text =
                                matched['title']?.toString() ?? '';
                          }
                          _urlController.text =
                              isHome || slug.isEmpty ? '/' : '/$slug';
                        });
                      },
                    ),
                  );
                },
              ),
              AppTextField(
                controller: _labelController,
                label: 'Nhãn hiển thị',
                hint: 'Ví dụ: Sản phẩm, Đặt lịch, Giới thiệu',
                validator: (value) => value == null || value.trim().isEmpty
                    ? 'Vui lòng nhập nhãn menu.'
                    : null,
              ),
              const SizedBox(height: 14),
              AppTextField(
                controller: _urlController,
                label: 'Đường dẫn URL / Anchor',
                hint: '/san-pham hoặc #lien-he hoặc https://...',
                validator: (value) => value == null || value.trim().isEmpty
                    ? 'Vui lòng nhập đường dẫn.'
                    : null,
              ),
              const SizedBox(height: 10),
              SwitchListTile(
                contentPadding: EdgeInsets.zero,
                title: const Text('Mở liên kết trong tab mới'),
                value: _openInNewTab,
                onChanged: (val) => setState(() => _openInNewTab = val),
              ),
            ],
          ),
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(context).pop(),
          child: const Text('Hủy'),
        ),
        AppButton(
          label: widget.existing == null ? 'Thêm mục' : 'Cập nhật',
          icon: Icons.check,
          onPressed: _submit,
        ),
      ],
    );
  }
}
