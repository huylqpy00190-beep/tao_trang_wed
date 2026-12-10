import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'publish_models.dart';
import 'publish_providers.dart';

class VersionHistoryDialog extends ConsumerStatefulWidget {
  const VersionHistoryDialog({
    required this.pageId,
    required this.pageTitle,
    super.key,
  });

  final String pageId;
  final String pageTitle;

  @override
  ConsumerState<VersionHistoryDialog> createState() =>
      _VersionHistoryDialogState();
}

class _VersionHistoryDialogState extends ConsumerState<VersionHistoryDialog> {
  final _nameCtrl = TextEditingController();
  final _noteCtrl = TextEditingController();
  String _filter = 'all'; // 'all' | 'named' | 'published'
  bool _creating = false;
  String? _restoringId;

  @override
  void dispose() {
    _nameCtrl.dispose();
    _noteCtrl.dispose();
    super.dispose();
  }

  Future<void> _createCheckpoint() async {
    final name = _nameCtrl.text.trim();
    if (name.isEmpty) {
      AppToast.show(
        context,
        'Vui lòng nhập tên phiên bản (ví dụ: Trước khi đổi banner Tết).',
        error: true,
      );
      return;
    }

    setState(() => _creating = true);
    try {
      final created = await ref
          .read(publishActionsProvider)
          .createNamedVersion(
            pageId: widget.pageId,
            name: name,
            note: _noteCtrl.text.trim(),
          );
      _nameCtrl.clear();
      _noteCtrl.clear();
      if (!mounted) return;
      AppToast.show(
        context,
        'Đã lưu phiên bản "${created.versionName}" (#${created.versionNumber}).',
      );
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _creating = false);
    }
  }

  Future<void> _confirmAndRestore(PageVersionRecord item) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Khôi phục phiên bản cũ?'),
        content: Text(
          'Trang "${widget.pageTitle}" trong bản nháp (Draft) sẽ được khôi phục về nội dung của "${item.versionName}" (#${item.versionNumber}).\n\n'
          'Lưu ý: Phiên bản đang xuất bản công khai (Published) sẽ không bị ảnh hưởng cho đến khi bạn bấm Xuất bản lại.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Hủy'),
          ),
          FilledButton.icon(
            onPressed: () => Navigator.pop(ctx, true),
            icon: const Icon(Icons.restore, size: 18),
            label: const Text('Khôi phục ngay'),
          ),
        ],
      ),
    );
    if (confirmed != true || !mounted) return;

    setState(() => _restoringId = item.id);
    try {
      await ref.read(publishActionsProvider).restoreVersion(
        pageId: widget.pageId,
        versionId: item.id,
      );
      if (!mounted) return;
      AppToast.show(
        context,
        'Đã khôi phục trang về phiên bản #${item.versionNumber}.',
      );
      Navigator.pop(context, true);
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _restoringId = null);
    }
  }

  @override
  Widget build(BuildContext context) {
    final versionsAsync = ref.watch(pageVersionsProvider(widget.pageId));

    return AlertDialog(
      title: Row(
        children: [
          const Icon(Icons.history_edu_outlined),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              'Lịch sử phiên bản · ${widget.pageTitle}',
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ),
          IconButton(
            tooltip: 'Làm mới',
            onPressed: () =>
                ref.invalidate(pageVersionsProvider(widget.pageId)),
            icon: const Icon(Icons.refresh),
          ),
        ],
      ),
      content: SizedBox(
        width: 660,
        height: 540,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _CreateNamedVersionBox(
              nameController: _nameCtrl,
              noteController: _noteCtrl,
              creating: _creating,
              onCreate: _createCheckpoint,
            ),
            const SizedBox(height: 14),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                ChoiceChip(
                  label: const Text('Tất cả phiên bản'),
                  selected: _filter == 'all',
                  onSelected: (_) => setState(() => _filter = 'all'),
                ),
                ChoiceChip(
                  label: const Text('Đã đặt tên'),
                  selected: _filter == 'named',
                  onSelected: (_) => setState(() => _filter = 'named'),
                ),
                ChoiceChip(
                  label: const Text('Bản đã Publish'),
                  selected: _filter == 'published',
                  onSelected: (_) => setState(() => _filter = 'published'),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Expanded(
              child: versionsAsync.when(
                loading: () =>
                    const Center(child: CircularProgressIndicator()),
                error: (error, _) => EmptyStateView(
                  title: 'Không tải được danh sách page_versions',
                  description: apiErrorMessage(error),
                  action: AppButton(
                    label: 'Thử lại',
                    onPressed: () =>
                        ref.invalidate(pageVersionsProvider(widget.pageId)),
                  ),
                ),
                data: (items) {
                  final filtered = items.where((v) {
                    if (_filter == 'named') return v.isNamed;
                    if (_filter == 'published') return v.isPublishedSnapshot;
                    return true;
                  }).toList();

                  if (filtered.isEmpty) {
                    return const EmptyStateView(
                      title: 'Không có phiên bản phù hợp',
                      description:
                          'Tạo phiên bản có đặt tên ở khung bên trên để đánh dấu mốc quan trọng.',
                      icon: Icons.bookmark_border,
                    );
                  }

                  return ListView.separated(
                    itemCount: filtered.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 8),
                    itemBuilder: (context, index) {
                      final item = filtered[index];
                      return _VersionListTile(
                        item: item,
                        isLatest: index == 0 && _filter == 'all',
                        restoring: _restoringId == item.id,
                        onRestore: () => _confirmAndRestore(item),
                      );
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Đóng'),
        ),
      ],
    );
  }
}

class _CreateNamedVersionBox extends StatelessWidget {
  const _CreateNamedVersionBox({
    required this.nameController,
    required this.noteController,
    required this.creating,
    required this.onCreate,
  });

  final TextEditingController nameController;
  final TextEditingController noteController;
  final bool creating;
  final VoidCallback onCreate;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: scheme.surfaceContainerHighest.withValues(alpha: 0.4),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Theme.of(context).dividerColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            'Tạo mốc phiên bản có đặt tên (Checkpoint)',
            style: Theme.of(
              context,
            ).textTheme.titleSmall?.copyWith(fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              Expanded(
                flex: 3,
                child: TextField(
                  controller: nameController,
                  decoration: const InputDecoration(
                    isDense: true,
                    labelText: 'Tên phiên bản *',
                    hintText: 'VD: Bản duyệt khách hàng v1.2',
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                flex: 3,
                child: TextField(
                  controller: noteController,
                  decoration: const InputDecoration(
                    isDense: true,
                    labelText: 'Ghi chú (tùy chọn)',
                    hintText: 'Mô tả thay đổi chính',
                  ),
                ),
              ),
              const SizedBox(width: 10),
              FilledButton.icon(
                onPressed: creating ? null : onCreate,
                icon: creating
                    ? const SizedBox(
                        width: 15,
                        height: 15,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : const Icon(Icons.bookmark_add_outlined, size: 18),
                label: const Text('Lưu mốc'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _VersionListTile extends StatelessWidget {
  const _VersionListTile({
    required this.item,
    required this.isLatest,
    required this.restoring,
    required this.onRestore,
  });

  final PageVersionRecord item;
  final bool isLatest;
  final bool restoring;
  final VoidCallback onRestore;

  @override
  Widget build(BuildContext context) {
    final fmt = DateFormat('dd/MM/yyyy HH:mm');
    final timeStr = item.createdAt != null
        ? fmt.format(item.createdAt!.toLocal())
        : 'Vừa xong';

    final (badgeLabel, badgeColor) = switch (item.state) {
      'published' => ('ĐANG LIVE', const Color(0xFF16A34A)),
      'archived' => ('ĐÃ PUBLISH CŨ', const Color(0xFF0284C7)),
      _ =>
        item.isNamed
            ? ('MỐC ĐẶT TÊN', const Color(0xFF7C3AED))
            : ('TỰ ĐỘNG LƯU', const Color(0xFF64748B)),
    };

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(10),
        border: Border.all(
          color: item.state == 'published'
              ? const Color(0xFF16A34A).withValues(alpha: 0.5)
              : Theme.of(context).dividerColor,
        ),
      ),
      child: Row(
        children: [
          CircleAvatar(
            radius: 18,
            backgroundColor: badgeColor.withValues(alpha: 0.14),
            child: Text(
              '#${item.versionNumber}',
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w700,
                color: badgeColor,
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Wrap(
                  spacing: 8,
                  runSpacing: 4,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    Text(
                      item.versionName,
                      style: const TextStyle(fontWeight: FontWeight.w600),
                    ),
                    StatusPill(label: badgeLabel, color: badgeColor),
                    if (isLatest && item.state == 'draft')
                      const StatusPill(
                        label: 'Bản nháp hiện tại',
                        color: Color(0xFF0891B2),
                      ),
                  ],
                ),
                if (item.note.isNotEmpty) ...[
                  const SizedBox(height: 3),
                  Text(
                    item.note,
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                ],
                const SizedBox(height: 4),
                Text(
                  '$timeStr · Bởi ${item.authorName} · ${item.sectionCount} section / ${item.blockCount} block',
                  style: Theme.of(context).textTheme.bodySmall?.copyWith(
                    color: Theme.of(context).hintColor,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 10),
          OutlinedButton.icon(
            onPressed: restoring ? null : onRestore,
            icon: restoring
                ? const SizedBox(
                    width: 14,
                    height: 14,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : const Icon(Icons.restore, size: 17),
            label: const Text('Khôi phục'),
          ),
        ],
      ),
    );
  }
}
