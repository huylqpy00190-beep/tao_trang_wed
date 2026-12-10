import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';

import '../../../core/network/api_client.dart';
import '../../../shared/widgets/app_components.dart';
import '../business_models.dart';
import '../business_providers.dart';

class CreateBookingDialog extends ConsumerStatefulWidget {
  const CreateBookingDialog({super.key});

  static Future<BookingRecord?> show(BuildContext context) =>
      showDialog<BookingRecord>(
        context: context,
        builder: (_) => const CreateBookingDialog(),
      );

  @override
  ConsumerState<CreateBookingDialog> createState() =>
      _CreateBookingDialogState();
}

class _CreateBookingDialogState extends ConsumerState<CreateBookingDialog> {
  final _formKey = GlobalKey<FormState>();
  final _nameCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _partyCtrl = TextEditingController(text: '2');
  final _notesCtrl = TextEditingController();

  late DateTime _selectedDate;
  String _serviceName = '';
  BookingSlotItem? _selectedSlot;
  bool _submitting = false;

  @override
  void initState() {
    super.initState();
    final now = DateTime.now();
    _selectedDate = DateTime(now.year, now.month, now.day);
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _phoneCtrl.dispose();
    _emailCtrl.dispose();
    _partyCtrl.dispose();
    _notesCtrl.dispose();
    super.dispose();
  }

  String get _dateYmd => DateFormat('yyyy-MM-dd').format(_selectedDate);

  Future<void> _pickDate() async {
    final now = DateTime.now();
    final picked = await showDatePicker(
      context: context,
      firstDate: DateTime(now.year, now.month, now.day),
      lastDate: DateTime(now.year + 1, 12, 31),
      initialDate: _selectedDate,
    );
    if (picked == null || !mounted) return;
    setState(() {
      _selectedDate = DateTime(picked.year, picked.month, picked.day);
      _selectedSlot = null;
    });
  }

  Future<void> _submit(String effectiveService) async {
    if (!_formKey.currentState!.validate()) return;
    final slot = _selectedSlot;
    if (slot == null) {
      AppToast.show(context, 'Vui lòng chọn khung giờ còn trống.', error: true);
      return;
    }
    setState(() => _submitting = true);
    try {
      final created = await ref
          .read(businessActionsProvider)
          .createBooking(
            serviceName: effectiveService,
            startsAtIso: slot.startsAt,
            endsAtIso: slot.endsAt,
            fullName: _nameCtrl.text.trim(),
            phone: _phoneCtrl.text.trim(),
            email: _emailCtrl.text.trim(),
            partySize: int.tryParse(_partyCtrl.text.trim()),
            notes: _notesCtrl.text.trim(),
          );
      if (mounted) {
        AppToast.show(context, 'Đã tạo lịch hẹn cho ${created.customerName}.');
        Navigator.pop(context, created);
      }
    } catch (err) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(err), error: true);
        ref.invalidate(bookingAvailabilityProvider);
      }
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final configAsync = ref.watch(bookingConfigProvider);
    final services = configAsync.valueOrNull?.services ?? const [];
    final effectiveService =
        _serviceName.isNotEmpty && services.any((s) => s.name == _serviceName)
        ? _serviceName
        : (services.isNotEmpty ? services.first.name : 'Tư vấn');

    final availabilityFilter = (date: _dateYmd, serviceName: effectiveService);
    final slotsAsync = ref.watch(
      bookingAvailabilityProvider(availabilityFilter),
    );

    return AlertDialog(
      title: const Text('Tạo lịch hẹn / Đặt bàn mới'),
      content: SizedBox(
        width: 600,
        child: Form(
          key: _formKey,
          child: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: services.isEmpty
                          ? const LinearProgressIndicator()
                          : DropdownButtonFormField<String>(
                              initialValue: effectiveService,
                              decoration: const InputDecoration(
                                labelText: 'Dịch vụ / Loại bàn',
                              ),
                              items: services
                                  .map(
                                    (s) => DropdownMenuItem(
                                      value: s.name,
                                      child: Text(
                                        '${s.name} (${s.durationMinutes}p'
                                        '${s.priceMinor > 0 ? ' • ${formatMoney(s.priceMinor)}' : ''})',
                                      ),
                                    ),
                                  )
                                  .toList(growable: false),
                              onChanged: (v) {
                                if (v != null) {
                                  setState(() {
                                    _serviceName = v;
                                    _selectedSlot = null;
                                  });
                                }
                              },
                            ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: _pickDate,
                        icon: const Icon(Icons.calendar_today_outlined, size: 18),
                        label: Text(
                          DateFormat('dd/MM/yyyy').format(_selectedDate),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 14),
                Text(
                  'Chọn khung giờ trống (Chống trùng lịch tự động)',
                  style: Theme.of(
                    context,
                  ).textTheme.titleSmall?.copyWith(fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 8),
                slotsAsync.when(
                  loading: () => const Padding(
                    padding: EdgeInsets.all(16),
                    child: Center(child: CircularProgressIndicator()),
                  ),
                  error: (err, _) => Text(
                    'Không tải được lịch trống: ${apiErrorMessage(err)}',
                    style: TextStyle(
                      color: Theme.of(context).colorScheme.error,
                    ),
                  ),
                  data: (availability) {
                    if (!availability.isWorkingDay) {
                      return const Padding(
                        padding: EdgeInsets.symmetric(vertical: 12),
                        child: Text(
                          'Ngày đã chọn là ngày nghỉ theo cấu hình. Vui lòng chọn ngày khác.',
                        ),
                      );
                    }
                    if (availability.slots.isEmpty) {
                      return const Padding(
                        padding: EdgeInsets.symmetric(vertical: 12),
                        child: Text('Không có khung giờ khả dụng trong ngày.'),
                      );
                    }
                    return Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: availability.slots.map((slot) {
                        final isSelected =
                            _selectedSlot?.startsAt == slot.startsAt;
                        final subtitle = slot.isPast
                            ? ' (Đã qua)'
                            : (!slot.available
                                  ? ' (Kín)'
                                  : (availability.maxConcurrentBookings > 1
                                        ? ' (Còn ${slot.remainingCapacity})'
                                        : ''));
                        return ChoiceChip(
                          label: Text('${slot.label}$subtitle'),
                          selected: isSelected,
                          onSelected: slot.available
                              ? (_) => setState(() => _selectedSlot = slot)
                              : null,
                        );
                      }).toList(growable: false),
                    );
                  },
                ),
                const Divider(height: 24),
                Row(
                  children: [
                    Expanded(
                      child: AppTextField(
                        controller: _nameCtrl,
                        label: 'Họ tên khách *',
                        validator: (v) => v == null || v.trim().isEmpty
                            ? 'Nhập họ tên'
                            : null,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: AppTextField(
                        controller: _phoneCtrl,
                        label: 'Số điện thoại *',
                        keyboardType: TextInputType.phone,
                        validator: (v) => v == null || v.trim().isEmpty
                            ? 'Nhập số điện thoại'
                            : null,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: AppTextField(
                        controller: _emailCtrl,
                        label: 'Email khách hàng',
                        keyboardType: TextInputType.emailAddress,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: AppTextField(
                        controller: _partyCtrl,
                        label: 'Số lượng khách',
                        keyboardType: TextInputType.number,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                AppTextField(
                  controller: _notesCtrl,
                  label: 'Ghi chú yêu cầu',
                  maxLines: 2,
                ),
              ],
            ),
          ),
        ),
      ),
      actions: [
        TextButton(
          onPressed: _submitting ? null : () => Navigator.pop(context),
          child: const Text('Hủy'),
        ),
        FilledButton.icon(
          onPressed: _submitting ? null : () => _submit(effectiveService),
          icon: _submitting
              ? const SizedBox.square(
                  dimension: 16,
                  child: CircularProgressIndicator(strokeWidth: 2),
                )
              : const Icon(Icons.event_available_outlined, size: 18),
          label: const Text('Đặt lịch ngay'),
        ),
      ],
    );
  }
}
