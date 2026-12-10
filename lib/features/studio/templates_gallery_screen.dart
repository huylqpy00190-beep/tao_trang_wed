import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/models/template_model.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'site_settings_provider.dart';

class TemplatesGalleryScreen extends ConsumerStatefulWidget {
  const TemplatesGalleryScreen({this.standalone = false, super.key});

  final bool standalone;

  @override
  ConsumerState<TemplatesGalleryScreen> createState() =>
      _TemplatesGalleryScreenState();
}

class _TemplatesGalleryScreenState
    extends ConsumerState<TemplatesGalleryScreen> {
  late final TextEditingController _searchController;

  @override
  void initState() {
    super.initState();
    final initialQuery = ref.read(templateFilterProvider).query;
    _searchController = TextEditingController(text: initialQuery);
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  void _resetFilters() {
    _searchController.clear();
    ref.read(templateFilterProvider.notifier).state =
        const TemplateFilterState();
  }

  @override
  Widget build(BuildContext context) {
    final filter = ref.watch(templateFilterProvider);
    final templatesAsync = ref.watch(templatesProvider);

    final body = Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        _TemplateFilterHeader(
          searchController: _searchController,
          filter: filter,
          onQueryChanged: (value) => ref
              .read(templateFilterProvider.notifier)
              .update((state) => state.copyWith(query: value)),
          onIndustryChanged: (industry) => ref
              .read(templateFilterProvider.notifier)
              .update((state) => state.copyWith(industry: industry)),
          onAppearanceChanged: (appearance) => ref
              .read(templateFilterProvider.notifier)
              .update((state) => state.copyWith(appearance: appearance)),
          onRefresh: () => ref.invalidate(templatesProvider),
        ),
        const Divider(height: 1),
        Expanded(
          child: templatesAsync.when(
            loading: () => const _TemplateSkeletonGrid(),
            error: (error, _) => EmptyStateView(
              title: 'Không tải được kho mẫu',
              description: apiErrorMessage(error),
              icon: Icons.cloud_off_outlined,
              action: AppButton(
                label: 'Thử lại',
                icon: Icons.refresh,
                onPressed: () => ref.invalidate(templatesProvider),
              ),
            ),
            data: (items) {
              if (items.isEmpty) {
                return EmptyStateView(
                  title: 'Không có mẫu phù hợp bộ lọc',
                  description:
                      'Thử đổi ngành nghề, tông màu sáng/tối hoặc xóa bộ lọc tìm kiếm.',
                  icon: Icons.style_outlined,
                  action: AppButton(
                    label: 'Đặt lại bộ lọc',
                    secondary: true,
                    icon: Icons.filter_alt_off_outlined,
                    onPressed: _resetFilters,
                  ),
                );
              }
              return LayoutBuilder(
                builder: (context, constraints) {
                  final cols = constraints.maxWidth >= 1180
                      ? 3
                      : constraints.maxWidth >= 720
                      ? 2
                      : 1;
                  return GridView.builder(
                    padding: const EdgeInsets.all(24),
                    gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                      crossAxisCount: cols,
                      mainAxisSpacing: 20,
                      crossAxisSpacing: 20,
                      mainAxisExtent: 340,
                    ),
                    itemCount: items.length,
                    itemBuilder: (context, index) => _TemplateCard(
                      template: items[index],
                      onUseTemplate: () =>
                          _openCreateSiteDialog(context, items[index]),
                      onDeleteTemplate: items[index].isSystem
                          ? null
                          : () => _confirmDelete(context, items[index]),
                    ),
                  );
                },
              );
            },
          ),
        ),
      ],
    );

    if (!widget.standalone) return body;
    return Scaffold(
      appBar: AppBar(
        title: const Text('Kho mẫu giao diện Website'),
        leading: IconButton(
          tooltip: 'Quay lại Studio',
          onPressed: () => context.go('/app/studio'),
          icon: const Icon(Icons.arrow_back),
        ),
      ),
      body: body,
    );
  }

  Future<void> _openCreateSiteDialog(
    BuildContext context,
    WebsiteTemplateModel template,
  ) async {
    final createdHomePageId = await showDialog<String>(
      context: context,
      builder: (_) => _CreateSiteFromTemplateDialog(template: template),
    );
    if (!context.mounted || createdHomePageId == null) return;
    AppToast.show(
      context,
      'Đã tạo website từ mẫu "${template.name}".',
    );
    context.go('/app/studio/page/$createdHomePageId');
  }

  Future<void> _confirmDelete(
    BuildContext context,
    WebsiteTemplateModel template,
  ) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Xóa mẫu đã lưu?'),
        content: Text(
          'Mẫu "${template.name}" sẽ bị gỡ khỏi kho mẫu của workspace này.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext, false),
            child: const Text('Hủy'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(dialogContext, true),
            child: const Text('Xóa mẫu'),
          ),
        ],
      ),
    );
    if (confirmed != true || !context.mounted) return;
    try {
      await ref.read(templateActionsProvider).deleteTemplate(template.id);
      if (context.mounted) {
        AppToast.show(context, 'Đã xóa mẫu "${template.name}".');
      }
    } catch (error) {
      if (context.mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    }
  }
}

class _TemplateFilterHeader extends StatelessWidget {
  const _TemplateFilterHeader({
    required this.searchController,
    required this.filter,
    required this.onQueryChanged,
    required this.onIndustryChanged,
    required this.onAppearanceChanged,
    required this.onRefresh,
  });

  final TextEditingController searchController;
  final TemplateFilterState filter;
  final ValueChanged<String> onQueryChanged;
  final ValueChanged<String> onIndustryChanged;
  final ValueChanged<String> onAppearanceChanged;
  final VoidCallback onRefresh;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(24, 18, 24, 16),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 14,
          runSpacing: 12,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            SizedBox(
              width: 300,
              child: AppTextField(
                controller: searchController,
                label: 'Tìm kiếm mẫu',
                hint: 'Nhập tên mẫu hoặc ngành nghề...',
                prefixIcon: const Icon(Icons.search, size: 19),
                onChanged: onQueryChanged,
              ),
            ),
            SegmentedButton<String>(
              segments: const [
                ButtonSegment(
                  value: 'all',
                  label: Text('Tất cả tông'),
                  icon: Icon(Icons.brightness_auto_outlined, size: 17),
                ),
                ButtonSegment(
                  value: 'light',
                  label: Text('Tông sáng'),
                  icon: Icon(Icons.light_mode_outlined, size: 17),
                ),
                ButtonSegment(
                  value: 'dark',
                  label: Text('Tông tối'),
                  icon: Icon(Icons.dark_mode_outlined, size: 17),
                ),
              ],
              selected: {filter.appearance},
              onSelectionChanged: (selection) {
                if (selection.isNotEmpty) {
                  onAppearanceChanged(selection.first);
                }
              },
            ),
            IconButton(
              tooltip: 'Làm mới kho mẫu',
              onPressed: onRefresh,
              icon: const Icon(Icons.refresh),
            ),
          ],
        ),
        const SizedBox(height: 12),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: [
              for (final entry in TemplateCatalogMeta.industryLabels.entries)
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(entry.value),
                    selected: filter.industry == entry.key,
                    onSelected: (_) => onIndustryChanged(entry.key),
                  ),
                ),
            ],
          ),
        ),
      ],
    ),
  );
}

class _TemplateCard extends StatelessWidget {
  const _TemplateCard({
    required this.template,
    required this.onUseTemplate,
    this.onDeleteTemplate,
  });

  final WebsiteTemplateModel template;
  final VoidCallback onUseTemplate;
  final VoidCallback? onDeleteTemplate;

  @override
  Widget build(BuildContext context) {
    final preview = template.previewTheme;
    return Card(
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Container(
            height: 124,
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: preview.background,
              border: Border(
                bottom: BorderSide(color: Theme.of(context).dividerColor),
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 10,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: preview.primary,
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        template.isDark ? 'DARK MODE' : 'LIGHT MODE',
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 10,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 8,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: preview.text.withValues(alpha: 0.12),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        template.isSystem ? 'Mẫu hệ thống' : 'Mẫu của tôi',
                        style: TextStyle(
                          color: preview.text,
                          fontSize: 10,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                    const Spacer(),
                    _ColorDot(color: preview.primary),
                    const SizedBox(width: 4),
                    _ColorDot(color: preview.secondary),
                    const SizedBox(width: 4),
                    _ColorDot(color: preview.text),
                  ],
                ),
                const Spacer(),
                Row(
                  children: [
                    Icon(
                      TemplateCatalogMeta.iconForIndustry(template.industry),
                      color: preview.primary,
                      size: 22,
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        TemplateCatalogMeta.labelForIndustry(template.industry),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          color: preview.text,
                          fontWeight: FontWeight.w600,
                          fontSize: 13,
                        ),
                      ),
                    ),
                    Text(
                      '${template.blockCount} khối',
                      style: TextStyle(
                        color: preview.text.withValues(alpha: 0.72),
                        fontSize: 12,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          Expanded(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    template.name,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: Theme.of(context).textTheme.titleMedium,
                  ),
                  const SizedBox(height: 6),
                  Expanded(
                    child: Text(
                      template.description,
                      maxLines: 3,
                      overflow: TextOverflow.ellipsis,
                      style: Theme.of(context).textTheme.bodySmall,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Row(
                    children: [
                      Expanded(
                        child: AppButton(
                          label: 'Dùng mẫu này',
                          icon: Icons.rocket_launch_outlined,
                          onPressed: onUseTemplate,
                        ),
                      ),
                      if (onDeleteTemplate != null) ...[
                        const SizedBox(width: 8),
                        IconButton(
                          tooltip: 'Xóa mẫu',
                          onPressed: onDeleteTemplate,
                          icon: Icon(
                            Icons.delete_outline,
                            color: Theme.of(context).colorScheme.error,
                          ),
                        ),
                      ],
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ColorDot extends StatelessWidget {
  const _ColorDot({required this.color});
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
    width: 14,
    height: 14,
    decoration: BoxDecoration(
      color: color,
      shape: BoxShape.circle,
      border: Border.all(color: Colors.white54, width: 1),
    ),
  );
}

class _TemplateSkeletonGrid extends StatelessWidget {
  const _TemplateSkeletonGrid();

  @override
  Widget build(BuildContext context) => GridView.builder(
    padding: const EdgeInsets.all(24),
    gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
      maxCrossAxisExtent: 420,
      mainAxisSpacing: 20,
      crossAxisSpacing: 20,
      mainAxisExtent: 320,
    ),
    itemCount: 6,
    itemBuilder: (_, __) => const Card(
      child: Padding(
        padding: EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SkeletonLoader(height: 110, radius: 12),
            SizedBox(height: 16),
            SkeletonLoader(width: 210, height: 20),
            SizedBox(height: 10),
            SkeletonLoader(height: 14),
            SizedBox(height: 6),
            SkeletonLoader(width: 180, height: 14),
            Spacer(),
            SkeletonLoader(height: 44, radius: 12),
          ],
        ),
      ),
    ),
  );
}

class _CreateSiteFromTemplateDialog extends ConsumerStatefulWidget {
  const _CreateSiteFromTemplateDialog({required this.template});

  final WebsiteTemplateModel template;

  @override
  ConsumerState<_CreateSiteFromTemplateDialog> createState() =>
      _CreateSiteFromTemplateDialogState();
}

class _CreateSiteFromTemplateDialogState
    extends ConsumerState<_CreateSiteFromTemplateDialog> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _nameController;
  late final TextEditingController _slugController;
  bool _submitting = false;
  bool _slugEditedManually = false;

  @override
  void initState() {
    super.initState();
    final suggestedName = widget.template.name.split('·').first.trim();
    _nameController = TextEditingController(text: suggestedName);
    _slugController = TextEditingController(text: _slugify(suggestedName));
  }

  @override
  void dispose() {
    _nameController.dispose();
    _slugController.dispose();
    super.dispose();
  }

  String _slugify(String value) => value
      .toLowerCase()
      .replaceAll(RegExp('[àáạảãâầấậẩẫăằắặẳẵ]'), 'a')
      .replaceAll(RegExp('[èéẹẻẽêềếệểễ]'), 'e')
      .replaceAll(RegExp('[ìíịỉĩ]'), 'i')
      .replaceAll(RegExp('[òóọỏõôồốộổỗơờớợởỡ]'), 'o')
      .replaceAll(RegExp('[ùúụủũưừứựửữ]'), 'u')
      .replaceAll(RegExp('[ỳýỵỷỹ]'), 'y')
      .replaceAll('đ', 'd')
      .replaceAll(RegExp('[^a-z0-9]+'), '-')
      .replaceAll(RegExp(r'^-+|-+$'), '');

  Future<void> _submit() async {
    if (!(_formKey.currentState?.validate() ?? false)) return;
    setState(() => _submitting = true);
    try {
      final homePageId = await ref
          .read(templateActionsProvider)
          .createSiteFromTemplate(
            templateId: widget.template.id,
            name: _nameController.text.trim(),
            slug: _slugController.text.trim(),
          );
      if (mounted) Navigator.of(context).pop(homePageId);
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: Text('Tạo website từ mẫu · ${widget.template.name}'),
    content: SizedBox(
      width: 440,
      child: Form(
        key: _formKey,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'Hệ thống sẽ khởi tạo website mới kèm bảng màu ${widget.template.isDark ? "Tông tối" : "Tông sáng"}, menu điều hướng và toàn bộ khối của mẫu.',
              style: Theme.of(context).textTheme.bodySmall,
            ),
            const SizedBox(height: 16),
            AppTextField(
              controller: _nameController,
              label: 'Tên website',
              onChanged: (value) {
                if (!_slugEditedManually) {
                  _slugController.text = _slugify(value);
                }
              },
              validator: (value) => value == null || value.trim().isEmpty
                  ? 'Vui lòng nhập tên website.'
                  : null,
            ),
            const SizedBox(height: 14),
            AppTextField(
              controller: _slugController,
              label: 'Đường dẫn (slug)',
              hint: 'vi-du: nha-hang-lumiere',
              onChanged: (_) => _slugEditedManually = true,
              validator: (value) {
                final text = value?.trim() ?? '';
                if (text.isEmpty) return 'Vui lòng nhập slug.';
                if (!RegExp(r'^[a-z0-9]+(?:-[a-z0-9]+)*$').hasMatch(text)) {
                  return 'Chỉ dùng chữ thường a-z, số 0-9 và dấu gạch ngang.';
                }
                return null;
              },
            ),
          ],
        ),
      ),
    ),
    actions: [
      TextButton(
        onPressed: _submitting ? null : () => Navigator.of(context).pop(),
        child: const Text('Hủy'),
      ),
      AppButton(
        label: 'Khởi tạo Website',
        icon: Icons.check,
        busy: _submitting,
        onPressed: _submit,
      ),
    ],
  );
}
