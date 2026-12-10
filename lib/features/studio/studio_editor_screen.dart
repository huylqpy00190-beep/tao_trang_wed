import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/models/template_model.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import '../publish/domain_settings_dialog.dart';
import '../publish/page_seo_dialog.dart';
import '../publish/publish_preflight_dialog.dart';
import '../publish/version_history_dialog.dart';
import 'editor_provider.dart';
import 'save_template_and_json_dialogs.dart';
import 'site_settings_provider.dart';
import 'studio_canvas.dart';
import 'studio_data_provider.dart';
import 'studio_panels.dart';

class StudioEditorScreen extends ConsumerStatefulWidget {
  const StudioEditorScreen({required this.pageId, super.key});
  final String pageId;

  @override
  ConsumerState<StudioEditorScreen> createState() => _StudioEditorScreenState();
}

class _StudioEditorScreenState extends ConsumerState<StudioEditorScreen> {
  final _transform = TransformationController();
  StudioPanel _panel = StudioPanel.blocks;
  StudioViewport _viewport = StudioViewport.desktop;
  String _propertySearch = '';
  bool _showLeft = true;
  bool _showProperties = true;
  bool _preview = false;

  @override
  void dispose() {
    _transform.dispose();
    super.dispose();
  }

  Future<void> _leave() => _navigateTo('/app/studio');

  Future<void> _navigateTo(String location) async {
    final status = ref.read(draftSaveStatusProvider(widget.pageId));
    if (status == DraftSaveStatus.saved) {
      if (mounted) context.go(location);
      return;
    }
    final choice = await showDialog<String>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Có thay đổi chưa lưu'),
        content: const Text('Lưu bản nháp trước khi rời Studio?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, 'stay'),
            child: const Text('Ở lại'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, 'discard'),
            child: const Text('Bỏ thay đổi'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, 'save'),
            child: const Text('Lưu và rời'),
          ),
        ],
      ),
    );
    if (!mounted || choice == null || choice == 'stay') return;
    if (choice == 'save') {
      await ref.read(pageEditorProvider(widget.pageId).notifier).saveNow();
      if (!mounted ||
          ref.read(draftSaveStatusProvider(widget.pageId)) !=
              DraftSaveStatus.saved) {
        if (mounted) {
          AppToast.show(
            context,
            'Không thể lưu bản nháp. Hãy thử lại.',
            error: true,
          );
        }
        return;
      }
    }
    if (mounted) context.go(location);
  }

  Future<void> _showVersions(String pageTitle) async {
    await showDialog<bool>(
      context: context,
      builder: (_) =>
          VersionHistoryDialog(pageId: widget.pageId, pageTitle: pageTitle),
    );
  }

  Future<void> _openPageSeo(String siteId) async {
    await showDialog<void>(
      context: context,
      builder: (_) => PageSeoDialog(pageId: widget.pageId, siteId: siteId),
    );
  }

  Future<void> _openDomainSettings(String siteId) async {
    await showDialog<void>(
      context: context,
      builder: (_) => DomainSettingsDialog(siteId: siteId),
    );
  }

  Future<void> _openPublishPreflight(String siteId) async {
    await ref.read(pageEditorProvider(widget.pageId).notifier).saveNow();
    if (!mounted) return;
    await showDialog<void>(
      context: context,
      builder: (_) => PublishPreflightDialog(
        siteId: siteId,
        activeEditorPageId: widget.pageId,
      ),
    );
  }

  Future<void> _openSaveAsTemplate(String siteId, String pageTitle) async {
    final created = await showDialog<WebsiteTemplateModel>(
      context: context,
      builder: (_) => SavePageAsTemplateDialog(
        pageId: widget.pageId,
        siteId: siteId,
        defaultTitle: pageTitle,
      ),
    );
    if (created != null && mounted) {
      AppToast.show(context, 'Đã lưu mẫu "${created.name}" vào Kho mẫu.');
    }
  }

  Future<void> _openJsonDialog() async {
    await showDialog<void>(
      context: context,
      builder: (_) => PageJsonImportExportDialog(pageId: widget.pageId),
    );
  }

  Future<void> _openSiteSettings(String siteId) => _navigateTo(
    '/app/studio/site/$siteId/settings?returnPageId=${widget.pageId}',
  );

  Future<void> _openFullPreview() async {
    await ref.read(pageEditorProvider(widget.pageId).notifier).saveNow();
    if (!mounted) return;
    if (ref.read(draftSaveStatusProvider(widget.pageId)) !=
        DraftSaveStatus.saved) {
      AppToast.show(
        context,
        'Không thể lưu bản nháp để xem trước.',
        error: true,
      );
      return;
    }
    context.go('/app/studio/page/${widget.pageId}/preview');
  }

  Future<void> _createPage(String siteId) async {
    final result = await showDialog<(String, String, String)>(
      context: context,
      builder: (_) => const _CreatePageDialog(),
    );
    if (result == null || result.$1.isEmpty || !mounted) return;
    try {
      final pageId = await ref
          .read(studioDataControllerProvider)
          .createPage(siteId, result.$1, result.$2, pageType: result.$3);
      if (mounted) context.go('/app/studio/page/$pageId');
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final pageValue = ref.watch(pageEditorProvider(widget.pageId));
    final saveStatus = ref.watch(draftSaveStatusProvider(widget.pageId));
    final width = MediaQuery.sizeOf(context).width;
    final compact = width < 1000;

    return PopScope<Object?>(
      canPop: saveStatus == DraftSaveStatus.saved,
      onPopInvokedWithResult: (didPop, result) {
        if (!didPop) _leave();
      },
      child: Scaffold(
        body: pageValue.when(
          loading: () => const Center(child: CircularProgressIndicator()),
          error: (error, _) => EmptyStateView(
            title: 'Không mở được trang',
            description: apiErrorMessage(error),
            action: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                AppButton(
                  label: 'Về Studio',
                  onPressed: () => context.go('/app/studio'),
                ),
                const SizedBox(width: 10),
                AppButton(
                  label: 'Thử lại',
                  secondary: true,
                  onPressed: () =>
                      ref.invalidate(pageEditorProvider(widget.pageId)),
                ),
              ],
            ),
          ),
          data: (document) {
            final siteSettings = ref
                .watch(siteSettingsProvider(document.siteId))
                .valueOrNull;
            final leftPanelWidth = (siteSettings?.layout.leftMenuWidth ?? 310.0)
                .clamp(240.0, 460.0);
            final rightPanelWidth =
                (siteSettings?.layout.rightMenuWidth ?? 310.0).clamp(
                  250.0,
                  460.0,
                );

            return Column(
              children: [
                _StudioTopbar(
                  pageTitle: document.title,
                  saveStatus: saveStatus,
                  canUndo: ref
                      .read(pageEditorProvider(widget.pageId).notifier)
                      .canUndo,
                  canRedo: ref
                      .read(pageEditorProvider(widget.pageId).notifier)
                      .canRedo,
                  preview: _preview,
                  viewport: _viewport,
                  studioMode:
                      document.settings.extra?['studioMode']?.toString() ??
                      'classic',
                  onStudioMode: (mode) => ref
                      .read(pageEditorProvider(widget.pageId).notifier)
                      .updatePageExtra('studioMode', mode),
                  onOpenPageSeo: () => _openPageSeo(document.siteId),
                  onOpenDomains: () => _openDomainSettings(document.siteId),
                  onPublish: () => _openPublishPreflight(document.siteId),
                  onOpenSiteSettings: () => _openSiteSettings(document.siteId),
                  onSaveAsTemplate: () =>
                      _openSaveAsTemplate(document.siteId, document.title),
                  onImportExportJson: _openJsonDialog,
                  onFullPreview: _openFullPreview,
                  onBack: _leave,
                  onUndo: () => ref
                      .read(pageEditorProvider(widget.pageId).notifier)
                      .undo(),
                  onRedo: () => ref
                      .read(pageEditorProvider(widget.pageId).notifier)
                      .redo(),
                  onSave: () => ref
                      .read(pageEditorProvider(widget.pageId).notifier)
                      .saveNow(),
                  onVersions: () => _showVersions(document.title),
                  onViewport: (value) => setState(() => _viewport = value),
                  onTogglePreview: () => setState(() => _preview = !_preview),
                  onToggleLeft: () => setState(() => _showLeft = !_showLeft),
                  onToggleProperties: () =>
                      setState(() => _showProperties = !_showProperties),
                ),
                Expanded(
                  child: Row(
                    children: [
                      _StudioAdminRail(
                        onBack: _leave,
                        onOpenTemplates: () =>
                            _navigateTo('/app/studio/templates'),
                        onOpenSiteSettings: () =>
                            _openSiteSettings(document.siteId),
                        onOpenPageSeo: () => _openPageSeo(document.siteId),
                        onOpenDomains: () =>
                            _openDomainSettings(document.siteId),
                        onPublish: () => _openPublishPreflight(document.siteId),
                      ),
                      if (_showLeft && !compact)
                        SizedBox(
                          width: leftPanelWidth,
                          child: StudioLeftPanel(
                            pageId: widget.pageId,
                            studioMode:
                                document.settings.extra?['studioMode']
                                    ?.toString() ??
                                'classic',
                            panel: _panel,
                            onPanelChanged: (panel) =>
                                setState(() => _panel = panel),
                            onDragStart: (_) {},
                            onAddBlock: (type) => ref
                                .read(
                                  pageEditorProvider(widget.pageId).notifier,
                                )
                                .addBlock(type),
                          ),
                        ),
                      Expanded(
                        child: Column(
                          children: [
                            if (compact && _showLeft)
                              _CompactStudioTools(
                                onAddHeading: () => ref
                                    .read(
                                      pageEditorProvider(
                                        widget.pageId,
                                      ).notifier,
                                    )
                                    .addBlock('heading'),
                                onAddText: () => ref
                                    .read(
                                      pageEditorProvider(
                                        widget.pageId,
                                      ).notifier,
                                    )
                                    .addBlock('text'),
                                onAddHero: () => ref
                                    .read(
                                      pageEditorProvider(
                                        widget.pageId,
                                      ).notifier,
                                    )
                                    .addBlock('hero_banner'),
                              ),
                            Expanded(
                              child: StudioCanvas(
                                pageId: widget.pageId,
                                viewport: _viewport,
                                transformationController: _transform,
                                previewMode: _preview,
                              ),
                            ),
                          ],
                        ),
                      ),
                      if (_showProperties && !compact)
                        SizedBox(
                          width: rightPanelWidth,
                          child: Container(
                            decoration: BoxDecoration(
                              border: Border(
                                left: BorderSide(
                                  color: Theme.of(context).dividerColor,
                                ),
                              ),
                            ),
                            padding: const EdgeInsets.all(16),
                            child: StudioPropertyPanel(
                              pageId: widget.pageId,
                              search: _propertySearch,
                              onSearchChanged: (value) =>
                                  setState(() => _propertySearch = value),
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
                _PageBottomBar(
                  pageId: widget.pageId,
                  siteId: document.siteId,
                  onSelect: (id) => _navigateTo('/app/studio/page/$id'),
                  onCreate: () => _createPage(document.siteId),
                  onEditSeo: () => _openPageSeo(document.siteId),
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}

class _CreatePageDialog extends StatefulWidget {
  const _CreatePageDialog();

  @override
  State<_CreatePageDialog> createState() => _CreatePageDialogState();
}

class _CreatePageDialogState extends State<_CreatePageDialog> {
  final _title = TextEditingController();
  final _slug = TextEditingController();
  String _pageType = 'blank';

  @override
  void dispose() {
    _title.dispose();
    _slug.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Tạo trang mới'),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        TextField(
          controller: _title,
          decoration: const InputDecoration(labelText: 'Tên trang'),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _slug,
          decoration: const InputDecoration(labelText: 'Slug'),
        ),
        const SizedBox(height: 12),
        DropdownButtonFormField<String>(
          value: _pageType,
          decoration: const InputDecoration(labelText: 'Loại trang'),
          items: const [
            DropdownMenuItem(value: 'intro', child: Text('Intro')),
            DropdownMenuItem(value: 'home', child: Text('Home')),
            DropdownMenuItem(value: 'shop', child: Text('Shop')),
            DropdownMenuItem(value: 'booking', child: Text('Đặt hẹn')),
            DropdownMenuItem(value: 'blank', child: Text('Trang trống')),
          ],
          onChanged: (value) => setState(() => _pageType = value ?? 'blank'),
        ),
      ],
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.pop(context),
        child: const Text('Hủy'),
      ),
      FilledButton(
        onPressed: () => Navigator.pop(context, (
          _title.text.trim(),
          _slug.text.trim(),
          _pageType,
        )),
        child: const Text('Tạo trang'),
      ),
    ],
  );
}

class _StudioTopbar extends StatelessWidget {
  const _StudioTopbar({
    required this.pageTitle,
    required this.saveStatus,
    required this.canUndo,
    required this.canRedo,
    required this.preview,
    required this.viewport,
    required this.studioMode,
    required this.onStudioMode,
    required this.onOpenPageSeo,
    required this.onOpenDomains,
    required this.onPublish,
    required this.onOpenSiteSettings,
    required this.onSaveAsTemplate,
    required this.onImportExportJson,
    required this.onFullPreview,
    required this.onBack,
    required this.onUndo,
    required this.onRedo,
    required this.onSave,
    required this.onVersions,
    required this.onViewport,
    required this.onTogglePreview,
    required this.onToggleLeft,
    required this.onToggleProperties,
  });

  final String pageTitle;
  final DraftSaveStatus saveStatus;
  final bool canUndo;
  final bool canRedo;
  final bool preview;
  final StudioViewport viewport;
  final String studioMode;
  final ValueChanged<String> onStudioMode;
  final VoidCallback onOpenPageSeo;
  final VoidCallback onOpenDomains;
  final VoidCallback onPublish;
  final VoidCallback onOpenSiteSettings;
  final VoidCallback onSaveAsTemplate;
  final VoidCallback onImportExportJson;
  final VoidCallback onFullPreview;
  final VoidCallback onBack;
  final VoidCallback onUndo;
  final VoidCallback onRedo;
  final VoidCallback onSave;
  final VoidCallback onVersions;
  final ValueChanged<StudioViewport> onViewport;
  final VoidCallback onTogglePreview;
  final VoidCallback onToggleLeft;
  final VoidCallback onToggleProperties;

  @override
  Widget build(BuildContext context) => SizedBox(
    height: 62,
    child: Padding(
      padding: const EdgeInsets.symmetric(horizontal: 10),
      child: Row(
        children: [
          IconButton(
            onPressed: onBack,
            tooltip: 'Về danh sách trang',
            icon: const Icon(Icons.arrow_back),
          ),
          const Icon(Icons.waves_rounded, color: Color(0xFF43D9C3)),
          const SizedBox(width: 8),
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 130),
            child: Text(
              pageTitle,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: Theme.of(context).textTheme.titleSmall,
            ),
          ),
          const SizedBox(width: 8),
          _SaveIndicator(status: saveStatus),
          const VerticalDivider(indent: 14, endIndent: 14),
          IconButton(
            onPressed: canUndo ? onUndo : null,
            tooltip: 'Undo',
            icon: const Icon(Icons.undo),
          ),
          IconButton(
            onPressed: canRedo ? onRedo : null,
            tooltip: 'Redo',
            icon: const Icon(Icons.redo),
          ),
          const Spacer(),
          DropdownButton<String>(
            value: studioMode == 'modular' ? 'modular' : 'classic',
            underline: const SizedBox.shrink(),
            onChanged: (value) {
              if (value != null) onStudioMode(value);
            },
            items: const [
              DropdownMenuItem(value: 'classic', child: Text('Classic Studio')),
              DropdownMenuItem(value: 'modular', child: Text('Modular')),
            ],
          ),
          IconButton(
            onPressed: onToggleLeft,
            tooltip: 'Thu gọn panel trái',
            icon: const Icon(Icons.chevron_left),
          ),
          PopupMenuButton<StudioViewport>(
            tooltip: 'Khung nhìn',
            initialValue: viewport,
            onSelected: onViewport,
            itemBuilder: (context) => StudioViewport.values
                .map(
                  (value) => PopupMenuItem(
                    value: value,
                    child: Row(
                      children: [
                        Icon(value.icon, size: 18),
                        const SizedBox(width: 9),
                        Text(value.label),
                      ],
                    ),
                  ),
                )
                .toList(),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 6),
              child: Row(
                children: [
                  Icon(viewport.icon, size: 18),
                  const SizedBox(width: 5),
                  Text(viewport.label),
                ],
              ),
            ),
          ),
          IconButton(
            onPressed: onToggleProperties,
            tooltip: 'Thu gọn thuộc tính',
            icon: const Icon(Icons.chevron_right),
          ),
          IconButton(
            onPressed: onOpenPageSeo,
            tooltip: 'Cài đặt SEO & Slug Trang',
            icon: const Icon(Icons.travel_explore_outlined),
          ),
          IconButton(
            onPressed: onOpenDomains,
            tooltip: 'Tên miền Subdomain, Custom Domain & SSL',
            icon: const Icon(Icons.public),
          ),
          IconButton(
            onPressed: onOpenSiteSettings,
            tooltip: 'Cài đặt Website, Theme & Menu',
            icon: const Icon(Icons.palette_outlined),
          ),
          IconButton(
            onPressed: onSaveAsTemplate,
            tooltip: 'Lưu trang làm mẫu',
            icon: const Icon(Icons.bookmark_add_outlined),
          ),
          IconButton(
            onPressed: onImportExportJson,
            tooltip: 'Import / Export JSON',
            icon: const Icon(Icons.data_object),
          ),
          TextButton.icon(
            onPressed: onVersions,
            icon: const Icon(Icons.history, size: 18),
            label: const Text('Phiên bản'),
          ),
          const SizedBox(width: 4),
          OutlinedButton.icon(
            onPressed: onTogglePreview,
            icon: Icon(
              preview ? Icons.edit_outlined : Icons.visibility_outlined,
              size: 18,
            ),
            label: Text(preview ? 'Chỉnh sửa' : 'Xem trước'),
          ),
          const SizedBox(width: 6),
          OutlinedButton.icon(
            onPressed: onFullPreview,
            icon: const Icon(Icons.open_in_new, size: 18),
            label: const Text('Toàn trang'),
          ),
          const SizedBox(width: 6),
          OutlinedButton.icon(
            onPressed: saveStatus == DraftSaveStatus.saving ? null : onSave,
            icon: const Icon(Icons.save_outlined, size: 18),
            label: const Text('Lưu nháp'),
          ),
          const SizedBox(width: 6),
          FilledButton.icon(
            style: FilledButton.styleFrom(
              backgroundColor: const Color(0xFF0D9488),
              foregroundColor: Colors.white,
            ),
            onPressed: onPublish,
            icon: const Icon(Icons.rocket_launch, size: 18),
            label: const Text('Publish'),
          ),
        ],
      ),
    ),
  );
}

class _SaveIndicator extends StatelessWidget {
  const _SaveIndicator({required this.status});
  final DraftSaveStatus status;

  @override
  Widget build(BuildContext context) {
    final (label, icon, color) = switch (status) {
      DraftSaveStatus.saved => (
        'Đã lưu',
        Icons.cloud_done_outlined,
        Colors.green,
      ),
      DraftSaveStatus.unsaved => (
        'Chưa lưu',
        Icons.cloud_upload_outlined,
        Colors.orange,
      ),
      DraftSaveStatus.saving => (
        'Đang lưu',
        Icons.sync,
        Theme.of(context).colorScheme.primary,
      ),
      DraftSaveStatus.error => (
        'Lỗi lưu',
        Icons.cloud_off_outlined,
        Theme.of(context).colorScheme.error,
      ),
    };
    return Tooltip(
      message: label,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16, color: color),
          const SizedBox(width: 5),
          Text(
            label,
            style: Theme.of(
              context,
            ).textTheme.bodySmall?.copyWith(color: color),
          ),
        ],
      ),
    );
  }
}

class _StudioAdminRail extends StatelessWidget {
  const _StudioAdminRail({
    required this.onBack,
    required this.onOpenTemplates,
    required this.onOpenSiteSettings,
    required this.onOpenPageSeo,
    required this.onOpenDomains,
    required this.onPublish,
  });

  final VoidCallback onBack;
  final VoidCallback onOpenTemplates;
  final VoidCallback onOpenSiteSettings;
  final VoidCallback onOpenPageSeo;
  final VoidCallback onOpenDomains;
  final VoidCallback onPublish;

  @override
  Widget build(BuildContext context) => Container(
    width: 54,
    decoration: BoxDecoration(
      color: Theme.of(context).brightness == Brightness.dark
          ? const Color(0xFF091722)
          : Theme.of(context).colorScheme.surface,
      border: Border(right: BorderSide(color: Theme.of(context).dividerColor)),
    ),
    child: Column(
      children: [
        const SizedBox(height: 10),
        IconButton(
          onPressed: onBack,
          tooltip: 'Workspace',
          icon: const Icon(Icons.grid_view_outlined),
        ),
        const Divider(),
        const Icon(Icons.web_asset_outlined, color: Color(0xFF43D9C3)),
        const SizedBox(height: 12),
        IconButton(
          onPressed: onOpenTemplates,
          tooltip: 'Kho mẫu Website',
          icon: const Icon(Icons.style_outlined),
        ),
        IconButton(
          onPressed: onOpenSiteSettings,
          tooltip: 'Theme, Menu & Cài đặt Site',
          icon: const Icon(Icons.palette_outlined),
        ),
        IconButton(
          onPressed: onOpenPageSeo,
          tooltip: 'SEO & Slug trang hiện tại',
          icon: const Icon(Icons.travel_explore_outlined),
        ),
        IconButton(
          onPressed: onOpenDomains,
          tooltip: 'Subdomain, Custom Domain & SSL',
          icon: const Icon(Icons.public),
        ),
        const Spacer(),
        IconButton(
          onPressed: onPublish,
          tooltip: 'Kiểm tra Pre-flight & Xuất bản',
          icon: const Icon(Icons.rocket_launch, color: Color(0xFF0D9488)),
        ),
        const SizedBox(height: 12),
      ],
    ),
  );
}

class _CompactStudioTools extends StatelessWidget {
  const _CompactStudioTools({
    required this.onAddHeading,
    required this.onAddText,
    required this.onAddHero,
  });

  final VoidCallback onAddHeading;
  final VoidCallback onAddText;
  final VoidCallback onAddHero;

  @override
  Widget build(BuildContext context) => SingleChildScrollView(
    scrollDirection: Axis.horizontal,
    child: Row(
      children: [
        TextButton.icon(
          onPressed: onAddHeading,
          icon: const Icon(Icons.title),
          label: const Text('Heading'),
        ),
        TextButton.icon(
          onPressed: onAddText,
          icon: const Icon(Icons.notes),
          label: const Text('Text'),
        ),
        TextButton.icon(
          onPressed: onAddHero,
          icon: const Icon(Icons.photo),
          label: const Text('Hero'),
        ),
      ],
    ),
  );
}

class _PageBottomBar extends ConsumerWidget {
  const _PageBottomBar({
    required this.pageId,
    required this.siteId,
    required this.onSelect,
    required this.onCreate,
    required this.onEditSeo,
  });

  final String pageId;
  final String siteId;
  final ValueChanged<String> onSelect;
  final VoidCallback onCreate;
  final VoidCallback onEditSeo;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pages = ref.watch(sitePagesProvider(siteId));
    return Container(
      height: 48,
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surface,
        border: Border(top: BorderSide(color: Theme.of(context).dividerColor)),
      ),
      child: Row(
        children: [
          const SizedBox(width: 12),
          const Icon(Icons.description_outlined, size: 17),
          const SizedBox(width: 8),
          pages.when(
            loading: () =>
                const SizedBox(width: 140, child: LinearProgressIndicator()),
            error: (error, _) => const Text('Trang không khả dụng'),
            data: (items) => DropdownButton<String>(
              value: items.any((page) => page['id'] == pageId) ? pageId : null,
              underline: const SizedBox.shrink(),
              items: items
                  .map(
                    (page) => DropdownMenuItem(
                      value: page['id'].toString(),
                      child: Text(
                        page['title']?.toString() ?? page['slug'].toString(),
                      ),
                    ),
                  )
                  .toList(),
              onChanged: (id) {
                if (id != null) onSelect(id);
              },
            ),
          ),
          IconButton(
            onPressed: onCreate,
            tooltip: 'Thêm trang',
            icon: const Icon(Icons.add, size: 19),
          ),
          TextButton.icon(
            onPressed: onEditSeo,
            icon: const Icon(Icons.tune, size: 16),
            label: const Text('Slug & SEO'),
          ),
          const Spacer(),
          Text(
            'Bản nháp độc lập với Snapshot Công khai · Canvas ${StudioViewport.desktop.width.toInt()} × 820',
            style: Theme.of(context).textTheme.bodySmall,
          ),
          const SizedBox(width: 14),
        ],
      ),
    );
  }
}
