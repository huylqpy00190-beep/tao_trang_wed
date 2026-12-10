import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'domain_settings_dialog.dart';
import 'page_seo_dialog.dart';
import 'publish_models.dart';
import 'publish_providers.dart';

class PublishPreflightDialog extends ConsumerStatefulWidget {
  const PublishPreflightDialog({
    required this.siteId,
    this.activeEditorPageId,
    super.key,
  });

  final String siteId;
  final String? activeEditorPageId;

  @override
  ConsumerState<PublishPreflightDialog> createState() =>
      _PublishPreflightDialogState();
}

class _PublishPreflightDialogState
    extends ConsumerState<PublishPreflightDialog> {
  final _releaseNoteCtrl = TextEditingController();
  bool _publishing = false;
  PublishResultModel? _publishResult;

  @override
  void dispose() {
    _releaseNoteCtrl.dispose();
    super.dispose();
  }

  Future<void> _openFixSeo(String pageId) async {
    await showDialog<PageMetaModel>(
      context: context,
      builder: (_) => PageSeoDialog(pageId: pageId, siteId: widget.siteId),
    );
    if (mounted) {
      ref.invalidate(sitePreflightProvider(widget.siteId));
    }
  }

  Future<void> _confirmPublish() async {
    setState(() => _publishing = true);
    try {
      final result = await ref.read(publishActionsProvider).publishSite(
        siteId: widget.siteId,
        releaseNote: _releaseNoteCtrl.text.trim(),
        activeEditorPageId: widget.activeEditorPageId,
      );
      if (!mounted) return;
      setState(() => _publishResult = result);
      AppToast.show(
        context,
        'Đã xuất bản thành công ${result.publishedPageCount} trang lên bản Public!',
      );
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
        ref.invalidate(sitePreflightProvider(widget.siteId));
      }
    } finally {
      if (mounted) setState(() => _publishing = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final preflightAsync = ref.watch(sitePreflightProvider(widget.siteId));
    final historyAsync = ref.watch(sitePublishHistoryProvider(widget.siteId));

    return AlertDialog(
      title: Row(
        children: [
          const Icon(Icons.rocket_launch_outlined, color: Color(0xFF0D9488)),
          const SizedBox(width: 10),
          const Expanded(
            child: Text('Xuất bản Website (Pre-flight & Snapshot)'),
          ),
          IconButton(
            tooltip: 'Kiểm tra lại Pre-flight',
            onPressed: () {
              ref
                ..invalidate(sitePreflightProvider(widget.siteId))
                ..invalidate(sitePublishHistoryProvider(widget.siteId));
            },
            icon: const Icon(Icons.refresh),
          ),
        ],
      ),
      content: SizedBox(
        width: 720,
        height: 560,
        child: AppTabs(
          tabs: const [
            Tab(text: 'Kiểm tra Pre-flight'),
            Tab(text: 'Lịch sử Publish'),
          ],
          children: [
            preflightAsync.when(
              loading: () => const Center(child: CircularProgressIndicator()),
              error: (error, _) => EmptyStateView(
                title: 'Không chạy được kiểm tra Pre-flight',
                description: apiErrorMessage(error),
                action: AppButton(
                  label: 'Thử lại',
                  onPressed: () =>
                      ref.invalidate(sitePreflightProvider(widget.siteId)),
                ),
              ),
              data: (report) => _PreflightReportTab(
                report: report,
                releaseNoteController: _releaseNoteCtrl,
                publishing: _publishing,
                publishResult: _publishResult,
                onFixPageSeo: _openFixSeo,
                onConfirmPublish: _confirmPublish,
                onOpenPublicSite: (slug) {
                  Navigator.pop(context);
                  context.go('/s/$slug');
                },
                onOpenDomainSettings: () {
                  showDialog<void>(
                    context: context,
                    builder: (_) =>
                        DomainSettingsDialog(siteId: widget.siteId),
                  );
                },
              ),
            ),
            _PublishHistoryTab(historyAsync: historyAsync),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: _publishing ? null : () => Navigator.pop(context),
          child: const Text('Đóng'),
        ),
      ],
    );
  }
}

class _PreflightReportTab extends StatelessWidget {
  const _PreflightReportTab({
    required this.report,
    required this.releaseNoteController,
    required this.publishing,
    required this.publishResult,
    required this.onFixPageSeo,
    required this.onConfirmPublish,
    required this.onOpenPublicSite,
    required this.onOpenDomainSettings,
  });

  final PreflightReportModel report;
  final TextEditingController releaseNoteController;
  final bool publishing;
  final PublishResultModel? publishResult;
  final ValueChanged<String> onFixPageSeo;
  final VoidCallback onConfirmPublish;
  final ValueChanged<String> onOpenPublicSite;
  final VoidCallback onOpenDomainSettings;

  @override
  Widget build(BuildContext context) {
    final fmt = DateFormat('dd/MM/yyyy HH:mm');

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (publishResult != null) ...[
          _PublishedSuccessBanner(
            result: publishResult!,
            onOpenPublic: () => onOpenPublicSite(publishResult!.siteSlug),
            onOpenDomains: onOpenDomainSettings,
          ),
          const SizedBox(height: 12),
        ],
        Row(
          children: [
            Expanded(
              child: _SummaryCountBadge(
                label: 'Đạt chuẩn',
                count: report.passedCount,
                color: const Color(0xFF16A34A),
                icon: Icons.check_circle_outline,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: _SummaryCountBadge(
                label: 'Cảnh báo',
                count: report.warningCount,
                color: const Color(0xFFD97706),
                icon: Icons.warning_amber_rounded,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: _SummaryCountBadge(
                label: 'Lỗi chặn Publish',
                count: report.errorCount,
                color: const Color(0xFFDC2626),
                icon: Icons.error_outline,
              ),
            ),
          ],
        ),
        const SizedBox(height: 10),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          decoration: BoxDecoration(
            color: const Color(0xFF0284C7).withValues(alpha: 0.1),
            borderRadius: BorderRadius.circular(8),
          ),
          child: Row(
            children: [
              const Icon(
                Icons.shield_outlined,
                size: 17,
                color: Color(0xFF0284C7),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  report.lastPublishedAt != null
                      ? 'Snapshot công khai độc lập với Bản nháp · Lần publish gần nhất: ${fmt.format(report.lastPublishedAt!.toLocal())}'
                      : 'Khi xác nhận Publish, hệ thống tạo một bản Snapshot công khai độc lập hoàn toàn với Bản nháp (Draft).',
                  style: const TextStyle(fontSize: 12),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 10),
        Expanded(
          child: ListView.separated(
            itemCount: report.checks.length,
            separatorBuilder: (_, __) => const SizedBox(height: 8),
            itemBuilder: (context, index) {
              final check = report.checks[index];
              return _PreflightCheckTile(
                item: check,
                onFixSeo: check.pageId != null && check.severity != 'passed'
                    ? () => onFixPageSeo(check.pageId!)
                    : null,
              );
            },
          ),
        ),
        const Divider(height: 20),
        Row(
          children: [
            Expanded(
              child: TextField(
                controller: releaseNoteController,
                decoration: const InputDecoration(
                  isDense: true,
                  labelText: 'Ghi chú phiên bản xuất bản (Release note)',
                  hintText: 'VD: Ra mắt bộ sưu tập mùa hè & mở đặt lịch',
                ),
              ),
            ),
            const SizedBox(width: 12),
            OutlinedButton.icon(
              onPressed: onOpenDomainSettings,
              icon: const Icon(Icons.language_outlined, size: 18),
              label: const Text('Tên miền'),
            ),
            const SizedBox(width: 10),
            FilledButton.icon(
              onPressed: (!report.readyToPublish || publishing)
                  ? null
                  : onConfirmPublish,
              icon: publishing
                  ? const SizedBox(
                      width: 16,
                      height: 16,
                      child: CircularProgressIndicator(strokeWidth: 2),
                    )
                  : const Icon(Icons.rocket_launch, size: 18),
              label: Text(
                report.readyToPublish
                    ? 'Xác nhận Publish (${report.pageCount} trang)'
                    : 'Sửa ${report.errorCount} lỗi để Publish',
              ),
            ),
          ],
        ),
      ],
    );
  }
}

class _PublishedSuccessBanner extends StatelessWidget {
  const _PublishedSuccessBanner({
    required this.result,
    required this.onOpenPublic,
    required this.onOpenDomains,
  });

  final PublishResultModel result;
  final VoidCallback onOpenPublic;
  final VoidCallback onOpenDomains;

  @override
  Widget build(BuildContext context) {
    final liveUrl = result.customDomainUrl ?? result.subdomainUrl;
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFF16A34A).withValues(alpha: 0.12),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(
          color: const Color(0xFF16A34A).withValues(alpha: 0.5),
        ),
      ),
      child: Row(
        children: [
          const Icon(Icons.verified, color: Color(0xFF16A34A)),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Website "${result.siteName}" đã Online!',
                  style: const TextStyle(fontWeight: FontWeight.w700),
                ),
                Text(
                  'Domain: $liveUrl  ·  Đường dẫn trực tiếp: ${result.publicPath}',
                  style: Theme.of(context).textTheme.bodySmall,
                ),
              ],
            ),
          ),
          IconButton(
            tooltip: 'Sao chép đường dẫn',
            onPressed: () {
              Clipboard.setData(ClipboardData(text: result.publicPath));
              AppToast.show(context, 'Đã sao chép ${result.publicPath}');
            },
            icon: const Icon(Icons.copy, size: 18),
          ),
          TextButton(
            onPressed: onOpenDomains,
            child: const Text('Cấu hình DNS'),
          ),
          FilledButton.tonalIcon(
            onPressed: onOpenPublic,
            icon: const Icon(Icons.open_in_new, size: 16),
            label: const Text('Mở trang Public'),
          ),
        ],
      ),
    );
  }
}

class _SummaryCountBadge extends StatelessWidget {
  const _SummaryCountBadge({
    required this.label,
    required this.count,
    required this.color,
    required this.icon,
  });

  final String label;
  final int count;
  final Color color;
  final IconData icon;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
    decoration: BoxDecoration(
      color: color.withValues(alpha: 0.1),
      borderRadius: BorderRadius.circular(10),
      border: Border.all(color: color.withValues(alpha: 0.3)),
    ),
    child: Row(
      children: [
        Icon(icon, color: color, size: 20),
        const SizedBox(width: 8),
        Text(
          '$count',
          style: TextStyle(
            fontSize: 18,
            fontWeight: FontWeight.w800,
            color: color,
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: Text(
            label,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
          ),
        ),
      ],
    ),
  );
}

class _PreflightCheckTile extends StatelessWidget {
  const _PreflightCheckTile({required this.item, this.onFixSeo});

  final PreflightCheckModel item;
  final VoidCallback? onFixSeo;

  @override
  Widget build(BuildContext context) {
    final (icon, color, pill) = switch (item.severity) {
      'error' => (Icons.cancel_outlined, const Color(0xFFDC2626), 'Lỗi chặn'),
      'warning' => (
        Icons.warning_amber_rounded,
        const Color(0xFFD97706),
        'Cảnh báo',
      ),
      _ => (Icons.check_circle_outline, const Color(0xFF16A34A), 'Hợp lệ'),
    };

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: Theme.of(context).dividerColor),
      ),
      child: Row(
        children: [
          Icon(icon, color: color, size: 22),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        item.title,
                        style: const TextStyle(fontWeight: FontWeight.w600),
                      ),
                    ),
                    StatusPill(label: pill, color: color),
                  ],
                ),
                const SizedBox(height: 3),
                Text(
                  item.message,
                  style: Theme.of(context).textTheme.bodySmall,
                ),
              ],
            ),
          ),
          if (onFixSeo != null) ...[
            const SizedBox(width: 10),
            TextButton.icon(
              onPressed: onFixSeo,
              icon: const Icon(Icons.build_outlined, size: 15),
              label: const Text('Sửa ngay'),
            ),
          ],
        ],
      ),
    );
  }
}

class _PublishHistoryTab extends StatelessWidget {
  const _PublishHistoryTab({required this.historyAsync});

  final AsyncValue<List<PublishHistoryRecord>> historyAsync;

  @override
  Widget build(BuildContext context) {
    final fmt = DateFormat('dd/MM/yyyy HH:mm:ss');
    return historyAsync.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, _) => EmptyStateView(
        title: 'Không tải được lịch sử xuất bản',
        description: apiErrorMessage(error),
      ),
      data: (items) {
        if (items.isEmpty) {
          return const EmptyStateView(
            title: 'Chưa có lượt xuất bản nào',
            description:
                'Sau khi bấm Xác nhận Publish, nhật ký snapshot sẽ được lưu tại đây.',
            icon: Icons.rocket_outlined,
          );
        }
        return ListView.separated(
          itemCount: items.length,
          separatorBuilder: (_, __) => const Divider(height: 1),
          itemBuilder: (context, index) {
            final item = items[index];
            final ok = item.status == 'succeeded';
            final color = ok
                ? const Color(0xFF16A34A)
                : const Color(0xFFDC2626);
            final timeStr = item.createdAt != null
                ? fmt.format(item.createdAt!.toLocal())
                : '';
            return ListTile(
              leading: Icon(
                ok ? Icons.verified_outlined : Icons.error_outline,
                color: color,
              ),
              title: Text(item.message),
              subtitle: Text('Bởi ${item.actorName} · $timeStr'),
              trailing: StatusPill(
                label: ok ? 'Thành công' : 'Thất bại',
                color: color,
              ),
            );
          },
        );
      },
    );
  }
}
