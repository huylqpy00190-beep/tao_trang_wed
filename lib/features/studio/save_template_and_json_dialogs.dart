import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/models/page_model.dart';
import '../../core/models/template_model.dart';
import '../../core/network/api_client.dart';
import '../../features/business_profile/profile_provider.dart';
import '../../shared/widgets/app_components.dart';
import 'editor_provider.dart';
import 'json_file_transfer.dart';
import 'site_settings_provider.dart';

class SavePageAsTemplateDialog extends ConsumerStatefulWidget {
  const SavePageAsTemplateDialog({
    required this.pageId,
    required this.siteId,
    required this.defaultTitle,
    super.key,
  });

  final String pageId;
  final String siteId;
  final String defaultTitle;

  @override
  ConsumerState<SavePageAsTemplateDialog> createState() =>
      _SavePageAsTemplateDialogState();
}

class _SavePageAsTemplateDialogState
    extends ConsumerState<SavePageAsTemplateDialog> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _nameController;
  late final TextEditingController _descriptionController;
  String _industry = 'business';
  String _appearance = 'light';
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    _nameController = TextEditingController(
      text: 'Mẫu ${widget.defaultTitle}',
    );
    _descriptionController = TextEditingController(
      text: 'Mẫu lưu từ trang "${widget.defaultTitle}" trên Studio.',
    );
    final profileIndustry = ref
        .read(businessProfileProvider)
        .valueOrNull?['industry']
        ?.toString();
    if (profileIndustry != null &&
        TemplateCatalogMeta.industryLabels.containsKey(profileIndustry) &&
        profileIndustry != 'all') {
      _industry = profileIndustry;
    }
    final siteThemeMode = ref
        .read(siteSettingsProvider(widget.siteId))
        .valueOrNull
        ?.theme
        .mode;
    if (siteThemeMode == 'dark' || siteThemeMode == 'light') {
      _appearance = siteThemeMode!;
    }
  }

  @override
  void dispose() {
    _nameController.dispose();
    _descriptionController.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!(_formKey.currentState?.validate() ?? false)) return;
    setState(() => _saving = true);
    try {
      await ref.read(pageEditorProvider(widget.pageId).notifier).saveNow();
      final created = await ref
          .read(templateActionsProvider)
          .savePageAsTemplate(
            pageId: widget.pageId,
            name: _nameController.text.trim(),
            industry: _industry,
            appearance: _appearance,
            description: _descriptionController.text.trim(),
          );
      if (mounted) {
        Navigator.of(context).pop(created);
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final industries = TemplateCatalogMeta.industryLabels.entries
        .where((entry) => entry.key != 'all')
        .map(
          (entry) => DropdownMenuItem<String>(
            value: entry.key,
            child: Text(entry.value),
          ),
        )
        .toList();

    return AlertDialog(
      title: const Text('Lưu trang hiện tại làm mẫu'),
      content: SizedBox(
        width: 460,
        child: Form(
          key: _formKey,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                'Bố cục các khối của trang, bảng màu Theme và menu điều hướng sẽ được lưu vào Kho mẫu của workspace.',
                style: Theme.of(context).textTheme.bodySmall,
              ),
              const SizedBox(height: 16),
              AppTextField(
                controller: _nameController,
                label: 'Tên mẫu',
                validator: (value) => value == null || value.trim().isEmpty
                    ? 'Vui lòng nhập tên mẫu.'
                    : null,
              ),
              const SizedBox(height: 14),
              AppDropdown<String>(
                value: _industry,
                label: 'Ngành nghề áp dụng',
                options: industries,
                onChanged: (value) {
                  if (value != null) setState(() => _industry = value);
                },
              ),
              const SizedBox(height: 14),
              SegmentedButton<String>(
                segments: const [
                  ButtonSegment(
                    value: 'light',
                    label: Text('Tông sáng (Light)'),
                    icon: Icon(Icons.light_mode_outlined, size: 18),
                  ),
                  ButtonSegment(
                    value: 'dark',
                    label: Text('Tông tối (Dark)'),
                    icon: Icon(Icons.dark_mode_outlined, size: 18),
                  ),
                ],
                selected: {_appearance},
                onSelectionChanged: (set) {
                  if (set.isNotEmpty) setState(() => _appearance = set.first);
                },
              ),
              const SizedBox(height: 14),
              AppTextField(
                controller: _descriptionController,
                label: 'Mô tả ngắn',
                maxLines: 3,
              ),
            ],
          ),
        ),
      ),
      actions: [
        TextButton(
          onPressed: _saving ? null : () => Navigator.of(context).pop(),
          child: const Text('Hủy'),
        ),
        AppButton(
          label: 'Lưu vào Kho mẫu',
          icon: Icons.bookmark_add_outlined,
          busy: _saving,
          onPressed: _submit,
        ),
      ],
    );
  }
}

class PageJsonImportExportDialog extends ConsumerStatefulWidget {
  const PageJsonImportExportDialog({required this.pageId, super.key});

  final String pageId;

  @override
  ConsumerState<PageJsonImportExportDialog> createState() =>
      _PageJsonImportExportDialogState();
}

class _PageJsonImportExportDialogState
    extends ConsumerState<PageJsonImportExportDialog> {
  final _pasteController = TextEditingController();
  bool _busy = false;

  @override
  void dispose() {
    _pasteController.dispose();
    super.dispose();
  }

  Future<void> _exportFile(PageModel page) async {
    setState(() => _busy = true);
    try {
      final saved = await PageJsonTransfer.downloadPageJson(page);
      if (mounted && saved) {
        AppToast.show(context, 'Đã xuất file JSON cấu trúc trang.');
      }
    } catch (error) {
      if (mounted) AppToast.show(context, error.toString(), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _copyJson(PageModel page) async {
    final content = PageJsonTransfer.exportPageToJsonString(page);
    await Clipboard.setData(ClipboardData(text: content));
    if (mounted) {
      AppToast.show(context, 'Đã sao chép cấu trúc JSON vào bộ nhớ tạm.');
    }
  }

  Future<void> _importFromFile(PageModel currentPage) async {
    setState(() => _busy = true);
    try {
      final parsed = await PageJsonTransfer.pickAndParsePageJson(
        currentTarget: currentPage,
      );
      if (parsed == null) return;
      await ref
          .read(pageEditorProvider(widget.pageId).notifier)
          .importPageDocument(parsed);
      if (mounted) {
        AppToast.show(context, 'Đã nhập cấu trúc JSON và lưu vào cơ sở dữ liệu.');
        Navigator.of(context).pop();
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(
          context,
          'Lỗi nhập file JSON: ${apiErrorMessage(error)}',
          error: true,
        );
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _importFromPastedText(PageModel currentPage) async {
    final raw = _pasteController.text.trim();
    if (raw.isEmpty) {
      AppToast.show(context, 'Vui lòng dán nội dung JSON trước.', error: true);
      return;
    }
    setState(() => _busy = true);
    try {
      final parsed = PageJsonTransfer.parseRawJsonString(
        raw,
        currentTarget: currentPage,
      );
      await ref
          .read(pageEditorProvider(widget.pageId).notifier)
          .importPageDocument(parsed);
      if (mounted) {
        AppToast.show(context, 'Đã áp dụng cấu trúc JSON thành công.');
        Navigator.of(context).pop();
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(
          context,
          'JSON không hợp lệ: $error',
          error: true,
        );
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final pageAsync = ref.watch(pageEditorProvider(widget.pageId));

    return AlertDialog(
      title: const Text('Import / Export JSON cấu trúc trang'),
      content: SizedBox(
        width: 540,
        child: pageAsync.when(
          loading: () => const SizedBox(
            height: 160,
            child: Center(child: CircularProgressIndicator()),
          ),
          error: (error, _) => Text(apiErrorMessage(error)),
          data: (page) {
            final blockCount = page.sections.fold<int>(
              0,
              (sum, section) => sum + section.children.length,
            );
            return SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: Theme.of(
                        context,
                      ).colorScheme.primary.withValues(alpha: 0.08),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Row(
                      children: [
                        Icon(
                          Icons.data_object,
                          color: Theme.of(context).colorScheme.primary,
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Text(
                            'Trang "${page.title}" · ${page.sections.length} section · $blockCount khối · Schema v${page.schemaVersion}',
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 18),
                  Text(
                    '1. Xuất cấu trúc trang hiện tại (Export)',
                    style: Theme.of(context).textTheme.titleSmall,
                  ),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 10,
                    runSpacing: 10,
                    children: [
                      AppButton(
                        label: 'Tải xuống file .json',
                        icon: Icons.download_outlined,
                        busy: _busy,
                        onPressed: () => _exportFile(page),
                      ),
                      AppButton(
                        label: 'Sao chép JSON',
                        icon: Icons.copy_outlined,
                        secondary: true,
                        onPressed: _busy ? null : () => _copyJson(page),
                      ),
                    ],
                  ),
                  const Divider(height: 30),
                  Text(
                    '2. Nhập cấu trúc trang từ JSON (Import)',
                    style: Theme.of(context).textTheme.titleSmall,
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'Hỗ trợ Undo/Redo và tự động đồng bộ phiên bản nháp mới lên PostgreSQL.',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                  const SizedBox(height: 10),
                  Align(
                    alignment: Alignment.centerLeft,
                    child: AppButton(
                      label: 'Chọn file .json từ máy',
                      icon: Icons.upload_file_outlined,
                      busy: _busy,
                      onPressed: () => _importFromFile(page),
                    ),
                  ),
                  const SizedBox(height: 14),
                  AppTextField(
                    controller: _pasteController,
                    label: 'Hoặc dán trực tiếp nội dung JSON vào đây',
                    hint: '{"format": "studio_sandbox_page_v1", "page": {...}}',
                    maxLines: 5,
                  ),
                  const SizedBox(height: 10),
                  Align(
                    alignment: Alignment.centerRight,
                    child: AppButton(
                      label: 'Áp dụng JSON đã dán',
                      icon: Icons.playlist_add_check_outlined,
                      secondary: true,
                      busy: _busy,
                      onPressed: () => _importFromPastedText(page),
                    ),
                  ),
                ],
              ),
            );
          },
        ),
      ),
      actions: [
        TextButton(
          onPressed: _busy ? null : () => Navigator.of(context).pop(),
          child: const Text('Đóng'),
        ),
      ],
    );
  }
}
