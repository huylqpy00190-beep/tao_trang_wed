import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'publish_models.dart';
import 'publish_providers.dart';

class PageSeoDialog extends ConsumerStatefulWidget {
  const PageSeoDialog({
    required this.pageId,
    required this.siteId,
    super.key,
  });

  final String pageId;
  final String siteId;

  @override
  ConsumerState<PageSeoDialog> createState() => _PageSeoDialogState();
}

class _PageSeoDialogState extends ConsumerState<PageSeoDialog> {
  final _titleCtrl = TextEditingController();
  final _slugCtrl = TextEditingController();
  final _seoTitleCtrl = TextEditingController();
  final _seoDescCtrl = TextEditingController();
  final _keywordsCtrl = TextEditingController();
  final _ogImageCtrl = TextEditingController();
  final _canonicalCtrl = TextEditingController();

  bool _isHome = false;
  bool _noIndex = false;
  bool _hydrated = false;
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    _seoTitleCtrl.addListener(_refreshPreview);
    _seoDescCtrl.addListener(_refreshPreview);
    _slugCtrl.addListener(_refreshPreview);
  }

  void _refreshPreview() {
    if (mounted) setState(() {});
  }

  @override
  void dispose() {
    _seoTitleCtrl.removeListener(_refreshPreview);
    _seoDescCtrl.removeListener(_refreshPreview);
    _slugCtrl.removeListener(_refreshPreview);
    _titleCtrl.dispose();
    _slugCtrl.dispose();
    _seoTitleCtrl.dispose();
    _seoDescCtrl.dispose();
    _keywordsCtrl.dispose();
    _ogImageCtrl.dispose();
    _canonicalCtrl.dispose();
    super.dispose();
  }

  void _hydrateOnce(PageMetaModel meta) {
    if (_hydrated) return;
    _hydrated = true;
    _titleCtrl.text = meta.title;
    _slugCtrl.text = meta.slug;
    _seoTitleCtrl.text = meta.seoTitle.isEmpty ? meta.title : meta.seoTitle;
    _seoDescCtrl.text = meta.seoDescription;
    _keywordsCtrl.text = meta.keywords;
    _ogImageCtrl.text = meta.ogImage;
    _canonicalCtrl.text = meta.canonicalUrl;
    _isHome = meta.isHome;
    _noIndex = meta.noIndex;
  }

  Future<void> _save() async {
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) {
      AppToast.show(context, 'Vui lòng nhập tên trang.', error: true);
      return;
    }
    if (!_isHome && _slugCtrl.text.trim().isEmpty) {
      AppToast.show(
        context,
        'Trang phụ bắt buộc phải có đường dẫn (slug).',
        error: true,
      );
      return;
    }

    setState(() => _saving = true);
    try {
      final updated = await ref.read(publishActionsProvider).updatePageMeta(
        pageId: widget.pageId,
        siteId: widget.siteId,
        title: title,
        slug: _slugCtrl.text.trim(),
        isHome: _isHome,
        seoTitle: _seoTitleCtrl.text.trim(),
        seoDescription: _seoDescCtrl.text.trim(),
        canonicalUrl: _canonicalCtrl.text.trim(),
        ogImage: _ogImageCtrl.text.trim(),
        keywords: _keywordsCtrl.text.trim(),
        noIndex: _noIndex,
      );
      if (!mounted) return;
      AppToast.show(context, 'Đã lưu cấu hình SEO & đường dẫn trang.');
      Navigator.pop(context, updated);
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
    final metaAsync = ref.watch(pageMetaProvider(widget.pageId));

    return AlertDialog(
      title: const Row(
        children: [
          Icon(Icons.travel_explore_outlined),
          SizedBox(width: 10),
          Text('Cài đặt Trang & Chuẩn SEO'),
        ],
      ),
      content: SizedBox(
        width: 580,
        child: metaAsync.when(
          loading: () => const SizedBox(
            height: 240,
            child: Center(child: CircularProgressIndicator()),
          ),
          error: (error, _) => SizedBox(
            height: 220,
            child: EmptyStateView(
              title: 'Không tải được cấu hình trang',
              description: apiErrorMessage(error),
              action: AppButton(
                label: 'Thử lại',
                onPressed: () =>
                    ref.invalidate(pageMetaProvider(widget.pageId)),
              ),
            ),
          ),
          data: (meta) {
            _hydrateOnce(meta);
            final titleLen = _seoTitleCtrl.text.trim().length;
            final descLen = _seoDescCtrl.text.trim().length;

            return SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  _GoogleSerpPreviewCard(
                    seoTitle: _seoTitleCtrl.text.trim().isEmpty
                        ? _titleCtrl.text.trim()
                        : _seoTitleCtrl.text.trim(),
                    slug: _isHome ? '' : _slugCtrl.text.trim(),
                    seoDescription: _seoDescCtrl.text.trim(),
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _titleCtrl,
                          decoration: const InputDecoration(
                            labelText: 'Tên trang nội bộ *',
                            hintText: 'Trang chủ / Giới thiệu / Liên hệ',
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: TextField(
                          controller: _slugCtrl,
                          decoration: InputDecoration(
                            labelText: _isHome
                                ? 'Slug (Trang chủ để trống)'
                                : 'Đường dẫn URL (slug) *',
                            prefixText: '/',
                            hintText: 'gioi-thieu',
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('Đặt làm Trang chủ (Home Page)'),
                    subtitle: const Text(
                      'Trang chủ sẽ mở mặc định tại đường dẫn gốc "/" của website.',
                    ),
                    value: _isHome,
                    onChanged: (val) => setState(() => _isHome = val),
                  ),
                  const Divider(height: 20),
                  TextField(
                    controller: _seoTitleCtrl,
                    decoration: InputDecoration(
                      labelText: 'SEO Title (Tiêu đề hiển thị trên Google) *',
                      helperText:
                          'Độ dài hiện tại: $titleLen ký tự (khuyến nghị 30–65 ký tự)',
                    ),
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    controller: _seoDescCtrl,
                    maxLines: 3,
                    decoration: InputDecoration(
                      labelText:
                          'SEO Meta Description (Mô tả tóm tắt chuẩn SEO) *',
                      helperText:
                          'Độ dài hiện tại: $descLen ký tự (khuyến nghị 50–160 ký tự)',
                    ),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _keywordsCtrl,
                          decoration: const InputDecoration(
                            labelText: 'Từ khóa (Keywords)',
                            hintText: 'thời trang, mỹ phẩm, đặt lịch',
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: TextField(
                          controller: _ogImageCtrl,
                          decoration: const InputDecoration(
                            labelText: 'Ảnh chia sẻ (OpenGraph URL)',
                            hintText: 'https://... hoặc /api/v1/public/media/...',
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    controller: _canonicalCtrl,
                    decoration: const InputDecoration(
                      labelText: 'Canonical URL (Tùy chọn)',
                      hintText: 'Để trống để tự động sinh theo tên miền chính',
                    ),
                  ),
                  const SizedBox(height: 6),
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('Ẩn khỏi công cụ tìm kiếm (noindex)'),
                    value: _noIndex,
                    onChanged: (val) => setState(() => _noIndex = val),
                  ),
                ],
              ),
            );
          },
        ),
      ),
      actions: [
        TextButton(
          onPressed: _saving ? null : () => Navigator.pop(context),
          child: const Text('Đóng'),
        ),
        FilledButton.icon(
          onPressed: _saving ? null : _save,
          icon: _saving
              ? const SizedBox(
                  width: 16,
                  height: 16,
                  child: CircularProgressIndicator(strokeWidth: 2),
                )
              : const Icon(Icons.check, size: 18),
          label: const Text('Lưu cấu hình SEO'),
        ),
      ],
    );
  }
}

class _GoogleSerpPreviewCard extends StatelessWidget {
  const _GoogleSerpPreviewCard({
    required this.seoTitle,
    required this.slug,
    required this.seoDescription,
  });

  final String seoTitle;
  final String slug;
  final String seoDescription;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final cleanSlug = slug.isEmpty ? '' : '/$slug';
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: scheme.surfaceContainerHighest.withValues(alpha: 0.45),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Theme.of(context).dividerColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Xem trước kết quả tìm kiếm Google (SERP)',
            style: Theme.of(context).textTheme.labelSmall?.copyWith(
              color: scheme.primary,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 6),
          Text(
            'https://website-cua-ban.vn$cleanSlug',
            style: const TextStyle(fontSize: 12, color: Color(0xFF16A34A)),
          ),
          const SizedBox(height: 2),
          Text(
            seoTitle.isEmpty ? 'Chưa có tiêu đề SEO' : seoTitle,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w600,
              color: Color(0xFF2563EB),
            ),
          ),
          const SizedBox(height: 3),
          Text(
            seoDescription.isEmpty
                ? 'Hãy nhập mô tả Meta Description từ 50–160 ký tự để tăng tỷ lệ nhấp (CTR) khi xuất hiện trên Google.'
                : seoDescription,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: Theme.of(context).textTheme.bodySmall,
          ),
        ],
      ),
    );
  }
}
