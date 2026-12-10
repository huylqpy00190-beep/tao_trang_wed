import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'business_models.dart';
import 'business_providers.dart';
import 'widgets/business_site_header.dart';
import 'widgets/create_booking_dialog.dart';

class BookingsManagementScreen extends ConsumerWidget {
  const BookingsManagementScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pendingCount =
        ref.watch(pendingBookingsCountProvider).valueOrNull ?? 0;

    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 14, 24, 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          BusinessSiteHeader(
            title: 'Đặt bàn & Đặt lịch tư vấn',
            subtitle:
                'Quản lý lịch hẹn khách hàng, kiểm tra khung giờ trống chống trùng lịch và cấu hình dịch vụ.',
            actions: [
              if (pendingCount > 0)
                StatusPill(
                  label: '$pendingCount lịch chờ xác nhận',
                  color: Colors.orange,
                ),
              FilledButton.icon(
                onPressed: () => CreateBookingDialog.show(context),
                icon: const Icon(Icons.add, size: 18),
                label: const Text('Tạo lịch hẹn / Đặt bàn'),
              ),
            ],
          ),
          const SizedBox(height: 18),
          Expanded(
            child: AppTabs(
              tabs: const [
                Tab(text: 'Danh sách lịch hẹn'),
                Tab(text: 'Cấu hình dịch vụ & Khung giờ'),
              ],
              children: const [
                _BookingsListTab(),
                _BookingConfigTab(),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _BookingsListTab extends ConsumerStatefulWidget {
  const _BookingsListTab();

  @override
  ConsumerState<_BookingsListTab> createState() => _BookingsListTabState();
}

class _BookingsListTabState extends ConsumerState<_BookingsListTab> {
  final _searchCtrl = TextEditingController();
  String _status = 'all';
  String _dateYmd = '';
  String _query = '';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  Color _statusColor(String status) => switch (status) {
    'pending' => Colors.orange,
    'confirmed' => Colors.teal,
    'completed' => Colors.green,
    'cancelled' => Colors.redAccent,
    'no_show' => Colors.grey,
    _ => Colors.blueGrey,
  };

  Future<void> _pickFilterDate() async {
    final now = DateTime.now();
    final picked = await showDatePicker(
      context: context,
      firstDate: DateTime(now.year - 1),
      lastDate: DateTime(now.year + 2),
      initialDate: _dateYmd.isEmpty
          ? now
          : (DateTime.tryParse(_dateYmd) ?? now),
    );
    if (picked == null || !mounted) return;
    setState(() => _dateYmd = DateFormat('yyyy-MM-dd').format(picked));
  }

  Future<void> _changeStatus(BookingRecord item, String nextStatus) async {
    try {
      await ref
          .read(businessActionsProvider)
          .updateBookingStatus(bookingId: item.id, status: nextStatus);
      if (mounted) {
        AppToast.show(
          context,
          'Đã cập nhật lịch hẹn của "${item.customerName}" sang ${bookingStatusLabel(nextStatus)}.',
        );
      }
    } catch (err) {
      if (mounted) AppToast.show(context, apiErrorMessage(err), error: true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final filter = (status: _status, date: _dateYmd, query: _query);
    final resultAsync = ref.watch(bookingsListProvider(filter));

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 12,
          runSpacing: 10,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            SizedBox(
              width: 260,
              child: TextField(
                controller: _searchCtrl,
                decoration: const InputDecoration(
                  hintText: 'Tìm tên khách, SĐT, dịch vụ...',
                  prefixIcon: Icon(Icons.search, size: 19),
                  isDense: true,
                ),
                onChanged: (v) => setState(() => _query = v.trim()),
              ),
            ),
            SizedBox(
              width: 190,
              child: DropdownButtonFormField<String>(
                initialValue: _status,
                decoration: const InputDecoration(
                  labelText: 'Trạng thái',
                  isDense: true,
                ),
                items: const [
                  DropdownMenuItem(value: 'all', child: Text('Tất cả lịch')),
                  DropdownMenuItem(
                    value: 'pending',
                    child: Text('Chờ xác nhận'),
                  ),
                  DropdownMenuItem(
                    value: 'confirmed',
                    child: Text('Đã xác nhận'),
                  ),
                  DropdownMenuItem(
                    value: 'completed',
                    child: Text('Đã hoàn thành'),
                  ),
                  DropdownMenuItem(value: 'cancelled', child: Text('Đã hủy')),
                  DropdownMenuItem(
                    value: 'no_show',
                    child: Text('Khách vắng mặt'),
                  ),
                ],
                onChanged: (v) => setState(() => _status = v ?? 'all'),
              ),
            ),
            OutlinedButton.icon(
              onPressed: _pickFilterDate,
              icon: const Icon(Icons.calendar_month_outlined, size: 18),
              label: Text(
                _dateYmd.isEmpty ? 'Lọc theo ngày' : 'Ngày: $_dateYmd',
              ),
            ),
            if (_dateYmd.isNotEmpty)
              IconButton(
                tooltip: 'Xóa lọc ngày',
                onPressed: () => setState(() => _dateYmd = ''),
                icon: const Icon(Icons.clear),
              ),
            IconButton(
              tooltip: 'Làm mới',
              onPressed: () {
                ref.invalidate(bookingsListProvider(filter));
                ref.invalidate(pendingBookingsCountProvider);
              },
              icon: const Icon(Icons.refresh),
            ),
          ],
        ),
        const SizedBox(height: 14),
        Expanded(
          child: resultAsync.when(
            loading: () => const Center(child: CircularProgressIndicator()),
            error: (err, _) => AsyncErrorRetryCard(
              error: err,
              onRetry: () => ref.invalidate(bookingsListProvider(filter)),
            ),
            data: (result) {
              if (result.items.isEmpty) {
                return EmptyStateView(
                  title: 'Chưa có lịch hẹn nào',
                  description:
                      'Khách đặt lịch từ block Form đặt lịch trên Website hoặc tạo mới tại đây sẽ xuất hiện tức thì.',
                  icon: Icons.event_note_outlined,
                  action: FilledButton.icon(
                    onPressed: () => CreateBookingDialog.show(context),
                    icon: const Icon(Icons.add),
                    label: const Text('Tạo lịch hẹn đầu tiên'),
                  ),
                );
              }
              return ListView.separated(
                itemCount: result.items.length,
                separatorBuilder: (_, __) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final item = result.items[index];
                  final color = _statusColor(item.status);
                  return Card(
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          CircleAvatar(
                            backgroundColor: color.withValues(alpha: 0.15),
                            child: Icon(Icons.event_outlined, color: color),
                          ),
                          const SizedBox(width: 14),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 6,
                                  crossAxisAlignment: WrapCrossAlignment.center,
                                  children: [
                                    Text(
                                      item.serviceName,
                                      style: Theme.of(context)
                                          .textTheme
                                          .titleMedium
                                          ?.copyWith(
                                            fontWeight: FontWeight.w700,
                                          ),
                                    ),
                                    StatusPill(
                                      label: bookingStatusLabel(item.status),
                                      color: color,
                                    ),
                                    if (item.partySize != null)
                                      Chip(
                                        label: Text('${item.partySize} khách'),
                                        visualDensity: VisualDensity.compact,
                                      ),
                                  ],
                                ),
                                const SizedBox(height: 6),
                                Text(
                                  'Thời gian: ${formatDateTimeShort(item.startsAt)} → ${formatDateTimeShort(item.endsAt)}',
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  'Khách hàng: ${item.customerName}'
                                  '${item.customerPhone.isNotEmpty ? ' • ${item.customerPhone}' : ''}'
                                  '${item.customerEmail.isNotEmpty ? ' • ${item.customerEmail}' : ''}',
                                ),
                                if (item.notes.isNotEmpty) ...[
                                  const SizedBox(height: 4),
                                  Text(
                                    'Ghi chú: ${item.notes}',
                                    style: Theme.of(
                                      context,
                                    ).textTheme.bodySmall,
                                  ),
                                ],
                              ],
                            ),
                          ),
                          const SizedBox(width: 12),
                          Wrap(
                            spacing: 6,
                            runSpacing: 6,
                            children: [
                              if (item.status == 'pending')
                                FilledButton.tonalIcon(
                                  onPressed: () =>
                                      _changeStatus(item, 'confirmed'),
                                  icon: const Icon(Icons.check, size: 17),
                                  label: const Text('Xác nhận'),
                                ),
                              if (item.status == 'confirmed')
                                FilledButton.tonalIcon(
                                  onPressed: () =>
                                      _changeStatus(item, 'completed'),
                                  icon: const Icon(Icons.done_all, size: 17),
                                  label: const Text('Hoàn thành'),
                                ),
                              if (item.status == 'pending' ||
                                  item.status == 'confirmed')
                                OutlinedButton.icon(
                                  onPressed: () =>
                                      _changeStatus(item, 'cancelled'),
                                  icon: const Icon(Icons.close, size: 17),
                                  label: const Text('Hủy lịch'),
                                ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  );
                },
              );
            },
          ),
        ),
      ],
    );
  }
}

class _ServiceRowDraft {
  _ServiceRowDraft({
    required this.id,
    required String name,
    required String duration,
    required String price,
    required String description,
  }) : nameCtrl = TextEditingController(text: name),
       durationCtrl = TextEditingController(text: duration),
       priceCtrl = TextEditingController(text: price),
       descCtrl = TextEditingController(text: description);

  final String id;
  final TextEditingController nameCtrl;
  final TextEditingController durationCtrl;
  final TextEditingController priceCtrl;
  final TextEditingController descCtrl;

  void dispose() {
    nameCtrl.dispose();
    durationCtrl.dispose();
    priceCtrl.dispose();
    descCtrl.dispose();
  }
}

class _BookingConfigTab extends ConsumerStatefulWidget {
  const _BookingConfigTab();

  @override
  ConsumerState<_BookingConfigTab> createState() => _BookingConfigTabState();
}

class _BookingConfigTabState extends ConsumerState<_BookingConfigTab> {
  final _slotDurationCtrl = TextEditingController();
  final _maxConcurrentCtrl = TextEditingController();
  final _openTimeCtrl = TextEditingController();
  final _closeTimeCtrl = TextEditingController();
  final List<_ServiceRowDraft> _services = [];
  Set<int> _workingDays = {0, 1, 2, 3, 4, 5, 6};
  String? _hydratedKey;
  bool _saving = false;

  static const _dayLabels = <int, String>{
    1: 'Thứ 2',
    2: 'Thứ 3',
    3: 'Thứ 4',
    4: 'Thứ 5',
    5: 'Thứ 6',
    6: 'Thứ 7',
    0: 'Chủ nhật',
  };

  @override
  void dispose() {
    _slotDurationCtrl.dispose();
    _maxConcurrentCtrl.dispose();
    _openTimeCtrl.dispose();
    _closeTimeCtrl.dispose();
    for (final s in _services) {
      s.dispose();
    }
    super.dispose();
  }

  void _hydrateFromModel(BookingConfigModel model, String siteKey) {
    if (_hydratedKey == siteKey) return;
    _hydratedKey = siteKey;
    _slotDurationCtrl.text = model.slotDurationMinutes.toString();
    _maxConcurrentCtrl.text = model.maxConcurrentBookings.toString();
    _openTimeCtrl.text = model.openTime;
    _closeTimeCtrl.text = model.closeTime;
    _workingDays = model.workingDays.toSet();
    for (final s in _services) {
      s.dispose();
    }
    _services
      ..clear()
      ..addAll(
        model.services.map(
          (s) => _ServiceRowDraft(
            id: s.id,
            name: s.name,
            duration: s.durationMinutes.toString(),
            price: s.priceMinor.toString(),
            description: s.description,
          ),
        ),
      );
  }

  Future<void> _save(int tzOffset) async {
    if (_workingDays.isEmpty) {
      AppToast.show(context, 'Chọn ít nhất 1 ngày làm việc.', error: true);
      return;
    }
    final validServices = _services
        .where((s) => s.nameCtrl.text.trim().isNotEmpty)
        .map(
          (s) => BookingServiceOption(
            id: s.id,
            name: s.nameCtrl.text.trim(),
            durationMinutes:
                (int.tryParse(s.durationCtrl.text.trim()) ?? 60).clamp(15, 360),
            priceMinor:
                (int.tryParse(s.priceCtrl.text.trim()) ?? 0).clamp(0, 999999999),
            description: s.descCtrl.text.trim(),
          ),
        )
        .toList();
    if (validServices.isEmpty) {
      AppToast.show(
        context,
        'Cần có ít nhất 1 dịch vụ để khách đặt lịch.',
        error: true,
      );
      return;
    }

    setState(() => _saving = true);
    try {
      final next = BookingConfigModel(
        slotDurationMinutes:
            (int.tryParse(_slotDurationCtrl.text.trim()) ?? 60).clamp(15, 240),
        maxConcurrentBookings:
            (int.tryParse(_maxConcurrentCtrl.text.trim()) ?? 1).clamp(1, 50),
        openTime: _openTimeCtrl.text.trim(),
        closeTime: _closeTimeCtrl.text.trim(),
        timezoneOffsetMinutes: tzOffset,
        workingDays: _workingDays.toList()..sort(),
        services: validServices,
      );
      await ref.read(businessActionsProvider).saveBookingConfig(next);
      if (mounted) {
        AppToast.show(context, 'Đã lưu cấu hình dịch vụ & khung giờ.');
      }
    } catch (err) {
      if (mounted) AppToast.show(context, apiErrorMessage(err), error: true);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final siteId = ref.watch(activeBusinessSiteIdProvider) ?? 'default';
    final configAsync = ref.watch(bookingConfigProvider);

    return configAsync.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (err, _) => AsyncErrorRetryCard(
        error: err,
        onRetry: () => ref.invalidate(bookingConfigProvider),
      ),
      data: (config) {
        _hydrateFromModel(config, '$siteId:${config.services.length}');
        return SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(18),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Khung giờ hoạt động & Sức chứa chống trùng lịch',
                        style: Theme.of(context).textTheme.titleMedium
                            ?.copyWith(fontWeight: FontWeight.w700),
                      ),
                      const SizedBox(height: 14),
                      Wrap(
                        spacing: 14,
                        runSpacing: 12,
                        children: [
                          SizedBox(
                            width: 170,
                            child: AppTextField(
                              controller: _openTimeCtrl,
                              label: 'Giờ mở nhận lịch (HH:mm)',
                            ),
                          ),
                          SizedBox(
                            width: 170,
                            child: AppTextField(
                              controller: _closeTimeCtrl,
                              label: 'Giờ ngưng nhận (HH:mm)',
                            ),
                          ),
                          SizedBox(
                            width: 190,
                            child: AppTextField(
                              controller: _slotDurationCtrl,
                              label: 'Bước nhảy mỗi ca (phút)',
                              keyboardType: TextInputType.number,
                            ),
                          ),
                          SizedBox(
                            width: 240,
                            child: AppTextField(
                              controller: _maxConcurrentCtrl,
                              label: 'Số lịch tối đa cùng khung giờ',
                              keyboardType: TextInputType.number,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 14),
                      const Text('Các ngày nhận đặt lịch trong tuần:'),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: _dayLabels.entries.map((entry) {
                          final selected = _workingDays.contains(entry.key);
                          return FilterChip(
                            label: Text(entry.value),
                            selected: selected,
                            onSelected: (v) {
                              setState(() {
                                if (v) {
                                  _workingDays.add(entry.key);
                                } else {
                                  _workingDays.remove(entry.key);
                                }
                              });
                            },
                          );
                        }).toList(growable: false),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 14),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Danh sách dịch vụ / Loại bàn (${_services.length})',
                    style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  OutlinedButton.icon(
                    onPressed: () {
                      setState(() {
                        _services.add(
                          _ServiceRowDraft(
                            id: 'svc-${DateTime.now().millisecondsSinceEpoch}',
                            name: 'Dịch vụ mới',
                            duration: _slotDurationCtrl.text.trim().isEmpty
                                ? '60'
                                : _slotDurationCtrl.text.trim(),
                            price: '0',
                            description: '',
                          ),
                        );
                      });
                    },
                    icon: const Icon(Icons.add),
                    label: const Text('Thêm dịch vụ'),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              for (var i = 0; i < _services.length; i++)
                Card(
                  margin: const EdgeInsets.only(bottom: 10),
                  child: Padding(
                    padding: const EdgeInsets.all(14),
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Expanded(
                              flex: 2,
                              child: AppTextField(
                                controller: _services[i].nameCtrl,
                                label: 'Tên dịch vụ / loại bàn',
                              ),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: AppTextField(
                                controller: _services[i].durationCtrl,
                                label: 'Thời lượng (phút)',
                                keyboardType: TextInputType.number,
                              ),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: AppTextField(
                                controller: _services[i].priceCtrl,
                                label: 'Phí dự kiến (₫)',
                                keyboardType: TextInputType.number,
                              ),
                            ),
                            IconButton(
                              onPressed: _services.length <= 1
                                  ? null
                                  : () {
                                      setState(() {
                                        final removed = _services.removeAt(i);
                                        removed.dispose();
                                      });
                                    },
                              icon: Icon(
                                Icons.delete_outline,
                                color: Theme.of(context).colorScheme.error,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 10),
                        AppTextField(
                          controller: _services[i].descCtrl,
                          label: 'Mô tả dịch vụ',
                        ),
                      ],
                    ),
                  ),
                ),
              const SizedBox(height: 10),
              Align(
                alignment: Alignment.centerRight,
                child: FilledButton.icon(
                  onPressed: _saving
                      ? null
                      : () => _save(config.timezoneOffsetMinutes),
                  icon: _saving
                      ? const SizedBox.square(
                          dimension: 16,
                          child: CircularProgressIndicator(strokeWidth: 2),
                        )
                      : const Icon(Icons.save_outlined),
                  label: const Text('Lưu cấu hình lịch hẹn'),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}
