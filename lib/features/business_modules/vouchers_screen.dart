import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'business_models.dart';
import 'business_providers.dart';
import 'widgets/business_site_header.dart';

class VouchersScreen extends ConsumerWidget {
  const VouchersScreen({super.key});

  Future<void> _openVoucherForm(
    BuildContext context, {
    ShopVoucher? initial,
  }) async {
    final saved = await showDialog<bool>(
      context: context,
      builder: (_) => _VoucherFormDialog(initial: initial),
    );
    if (saved == true && context.mounted) {
      AppToast.show(
        context,
        initial == null ? 'Đã tạo mã ưu đãi mới.' : 'Đã cập nhật mã ưu đãi.',
      );
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final vouchersAsync = ref.watch(shopVouchersProvider);

    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 14, 24, 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          BusinessSiteHeader(
            title: 'Ưu đãi & Mã giảm giá (Voucher)',
            subtitle:
                'Tạo mã giảm theo số tiền hoặc %, giới hạn lượt dùng, thời gian hiệu lực và điều kiện đơn tối thiểu.',
            actions: [
              FilledButton.icon(
                onPressed: () => _openVoucherForm(context),
                icon: const Icon(Icons.add, size: 18),
                label: const Text('Tạo mã giảm giá'),
              ),
            ],
          ),
          const SizedBox(height: 18),
          Expanded(
            child: vouchersAsync.when(
              loading: () => const Center(child: CircularProgressIndicator()),
              error: (err, _) => AsyncErrorRetryCard(
                error: err,
                onRetry: () => ref.invalidate(shopVouchersProvider),
              ),
              data: (vouchers) {
                if (vouchers.isEmpty) {
                  return EmptyStateView(
                    title: 'Chưa có mã ưu đãi nào',
                    description:
                        'Tạo mã giảm giá để khách hàng nhập khi thanh toán trong Giỏ hàng.',
                    icon: Icons.confirmation_number_outlined,
                    action: FilledButton.icon(
                      onPressed: () => _openVoucherForm(context),
                      icon: const Icon(Icons.add),
                      label: const Text('Tạo Voucher đầu tiên'),
                    ),
                  );
                }
                return ListView.separated(
                  itemCount: vouchers.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 10),
                  itemBuilder: (context, index) {
                    final v = vouchers[index];
                    final statusColor = switch (v.status) {
                      'active' => Colors.teal,
                      'paused' => Colors.orange,
                      _ => Colors.redAccent,
                    };
                    final statusText = switch (v.status) {
                      'active' => 'Đang hoạt động',
                      'paused' => 'Đang tạm dừng',
                      'expired' => 'Hết hạn',
                      _ => v.status,
                    };
                    final discountLabel = v.discountType == 'percentage'
                        ? 'Giảm ${v.discountValue}%'
                              '${v.maxDiscountMinor > 0 ? ' (Tối đa ${formatMoney(v.maxDiscountMinor)})' : ''}'
                        : 'Giảm ${formatMoney(v.discountValue)}';

                    return Card(
                      child: Padding(
                        padding: const EdgeInsets.all(16),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            CircleAvatar(
                              radius: 22,
                              backgroundColor: Colors.teal.withValues(
                                alpha: 0.14,
                              ),
                              child: const Icon(
                                Icons.local_offer_outlined,
                                color: Colors.teal,
                              ),
                            ),
                            const SizedBox(width: 14),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Wrap(
                                    spacing: 10,
                                    runSpacing: 6,
                                    crossAxisAlignment:
                                        WrapCrossAlignment.center,
                                    children: [
                                      SelectableText(
                                        v.code,
                                        style: Theme.of(context)
                                            .textTheme
                                            .titleMedium
                                            ?.copyWith(
                                              fontWeight: FontWeight.w800,
                                              letterSpacing: 0.8,
                                            ),
                                      ),
                                      StatusPill(
                                        label: statusText,
                                        color: statusColor,
                                      ),
                                      StatusPill(
                                        label: discountLabel,
                                        color: Colors.blueAccent,
                                      ),
                                    ],
                                  ),
                                  if (v.description.isNotEmpty) ...[
                                    const SizedBox(height: 4),
                                    Text(v.description),
                                  ],
                                  const SizedBox(height: 8),
                                  Wrap(
                                    spacing: 16,
                                    runSpacing: 4,
                                    children: [
                                      Text(
                                        'Đơn tối thiểu: ${formatMoney(v.minOrderMinor)}',
                                      ),
                                      Text(
                                        'Lượt dùng: ${v.usageCount}/${v.usageLimit?.toString() ?? '∞'}',
                                      ),
                                      Text(
                                        'Hiệu lực: ${formatDateOnly(v.startsAt)} → ${formatDateOnly(v.endsAt)}',
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                            ),
                            Wrap(
                              spacing: 4,
                              children: [
                                if (v.status == 'active' ||
                                    v.status == 'paused')
                                  IconButton(
                                    tooltip: v.status == 'active'
                                        ? 'Tạm dừng mã'
                                        : 'Kích hoạt lại',
                                    onPressed: () async {
                                      try {
                                        await ref
                                            .read(businessActionsProvider)
                                            .updateVoucher(v.id, {
                                              'status': v.status == 'active'
                                                  ? 'paused'
                                                  : 'active',
                                            });
                                      } catch (err) {
                                        if (context.mounted) {
                                          AppToast.show(
                                            context,
                                            apiErrorMessage(err),
                                            error: true,
                                          );
                                        }
                                      }
                                    },
                                    icon: Icon(
                                      v.status == 'active'
                                          ? Icons.pause_circle_outline
                                          : Icons.play_circle_outline,
                                    ),
                                  ),
                                IconButton(
                                  tooltip: 'Chỉnh sửa',
                                  onPressed: () =>
                                      _openVoucherForm(context, initial: v),
                                  icon: const Icon(Icons.edit_outlined),
                                ),
                                IconButton(
                                  tooltip: 'Xóa',
                                  onPressed: () async {
                                    try {
                                      await ref
                                          .read(businessActionsProvider)
                                          .deleteVoucher(v.id);
                                      if (context.mounted) {
                                        AppToast.show(
                                          context,
                                          'Đã xóa mã ${v.code}.',
                                        );
                                      }
                                    } catch (err) {
                                      if (context.mounted) {
                                        AppToast.show(
                                          context,
                                          apiErrorMessage(err),
                                          error: true,
                                        );
                                      }
                                    }
                                  },
                                  icon: Icon(
                                    Icons.delete_outline,
                                    color: Theme.of(context).colorScheme.error,
                                  ),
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
      ),
    );
  }
}

class _VoucherFormDialog extends ConsumerStatefulWidget {
  const _VoucherFormDialog({this.initial});
  final ShopVoucher? initial;

  @override
  ConsumerState<_VoucherFormDialog> createState() => _VoucherFormDialogState();
}

class _VoucherFormDialogState extends ConsumerState<_VoucherFormDialog> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _codeCtrl;
  late final TextEditingController _valueCtrl;
  late final TextEditingController _limitCtrl;
  late final TextEditingController _minOrderCtrl;
  late final TextEditingController _maxDiscountCtrl;
  late final TextEditingController _descCtrl;

  late String _discountType;
  DateTime? _startsAt;
  DateTime? _endsAt;
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    final v = widget.initial;
    _codeCtrl = TextEditingController(text: v?.code ?? '');
    _valueCtrl = TextEditingController(
      text: v != null ? v.discountValue.toString() : '10',
    );
    _limitCtrl = TextEditingController(text: v?.usageLimit?.toString() ?? '');
    _minOrderCtrl = TextEditingController(
      text: (v?.minOrderMinor ?? 0).toString(),
    );
    _maxDiscountCtrl = TextEditingController(
      text: (v?.maxDiscountMinor ?? 0).toString(),
    );
    _descCtrl = TextEditingController(text: v?.description ?? '');
    _discountType = v?.discountType ?? 'percentage';
    _startsAt = v?.startsAt == null
        ? null
        : DateTime.tryParse(v!.startsAt!)?.toLocal();
    _endsAt = v?.endsAt == null
        ? null
        : DateTime.tryParse(v!.endsAt!)?.toLocal();
  }

  @override
  void dispose() {
    _codeCtrl.dispose();
    _valueCtrl.dispose();
    _limitCtrl.dispose();
    _minOrderCtrl.dispose();
    _maxDiscountCtrl.dispose();
    _descCtrl.dispose();
    super.dispose();
  }

  Future<void> _pickDate({required bool isStart}) async {
    final now = DateTime.now();
    final current = isStart ? _startsAt : _endsAt;
    final picked = await showDatePicker(
      context: context,
      firstDate: DateTime(now.year - 1),
      lastDate: DateTime(now.year + 5),
      initialDate: current ?? now,
    );
    if (picked == null || !mounted) return;
    setState(() {
      if (isStart) {
        _startsAt = DateTime(picked.year, picked.month, picked.day);
      } else {
        _endsAt = DateTime(picked.year, picked.month, picked.day, 23, 59, 59);
      }
    });
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    if (_startsAt != null && _endsAt != null && _endsAt!.isBefore(_startsAt!)) {
      AppToast.show(
        context,
        'Ngày kết thúc phải sau ngày bắt đầu.',
        error: true,
      );
      return;
    }
    setState(() => _saving = true);
    try {
      final limitStr = _limitCtrl.text.trim();
      final payload = <String, dynamic>{
        'code': _codeCtrl.text.trim().toUpperCase(),
        'discountType': _discountType,
        'discountValue': int.tryParse(_valueCtrl.text.trim()) ?? 0,
        'usageLimit': limitStr.isEmpty ? null : int.tryParse(limitStr),
        'minOrderMinor': int.tryParse(_minOrderCtrl.text.trim()) ?? 0,
        'maxDiscountMinor': int.tryParse(_maxDiscountCtrl.text.trim()) ?? 0,
        'description': _descCtrl.text.trim(),
        'startsAt': _startsAt?.toUtc().toIso8601String(),
        'endsAt': _endsAt?.toUtc().toIso8601String(),
      };
      final actions = ref.read(businessActionsProvider);
      if (widget.initial == null) {
        await actions.createVoucher(payload);
      } else {
        await actions.updateVoucher(widget.initial!.id, payload);
      }
      if (mounted) Navigator.pop(context, true);
    } catch (err) {
      if (mounted) AppToast.show(context, apiErrorMessage(err), error: true);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: Text(
      widget.initial == null ? 'Tạo mã giảm giá (Voucher)' : 'Chỉnh sửa Voucher',
    ),
    content: SizedBox(
      width: 540,
      child: Form(
        key: _formKey,
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                children: [
                  Expanded(
                    child: AppTextField(
                      controller: _codeCtrl,
                      label: 'Mã giảm giá (VD: SUMMER20) *',
                      validator: (v) => v == null || v.trim().length < 2
                          ? 'Nhập ít nhất 2 ký tự'
                          : null,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: DropdownButtonFormField<String>(
                      initialValue: _discountType,
                      decoration: const InputDecoration(labelText: 'Loại giảm'),
                      items: const [
                        DropdownMenuItem(
                          value: 'percentage',
                          child: Text('Theo phần trăm (%)'),
                        ),
                        DropdownMenuItem(
                          value: 'fixed',
                          child: Text('Số tiền cố định (₫)'),
                        ),
                      ],
                      onChanged: (v) {
                        if (v != null) setState(() => _discountType = v);
                      },
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: AppTextField(
                      controller: _valueCtrl,
                      label: _discountType == 'percentage'
                          ? 'Phần trăm giảm (1 - 100) *'
                          : 'Số tiền giảm (₫) *',
                      keyboardType: TextInputType.number,
                      validator: (v) {
                        final n = int.tryParse(v?.trim() ?? '');
                        if (n == null || n <= 0) return 'Phải lớn hơn 0';
                        if (_discountType == 'percentage' && n > 100) {
                          return 'Tối đa 100%';
                        }
                        return null;
                      },
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: AppTextField(
                      controller: _limitCtrl,
                      label: 'Giới hạn lượt dùng (trống = không giới hạn)',
                      keyboardType: TextInputType.number,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: AppTextField(
                      controller: _minOrderCtrl,
                      label: 'Đơn hàng tối thiểu (₫)',
                      keyboardType: TextInputType.number,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: AppTextField(
                      controller: _maxDiscountCtrl,
                      label: 'Giảm tối đa (₫, 0 = không trần)',
                      keyboardType: TextInputType.number,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () => _pickDate(isStart: true),
                      icon: const Icon(Icons.event_outlined, size: 18),
                      label: Text(
                        _startsAt == null
                            ? 'Bắt đầu: Ngay lập tức'
                            : 'Từ: ${formatDateOnly(_startsAt!.toIso8601String())}',
                      ),
                    ),
                  ),
                  if (_startsAt != null)
                    IconButton(
                      onPressed: () => setState(() => _startsAt = null),
                      icon: const Icon(Icons.clear, size: 18),
                    ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: () => _pickDate(isStart: false),
                      icon: const Icon(Icons.event_busy_outlined, size: 18),
                      label: Text(
                        _endsAt == null
                            ? 'Kết thúc: Không thời hạn'
                            : 'Đến: ${formatDateOnly(_endsAt!.toIso8601String())}',
                      ),
                    ),
                  ),
                  if (_endsAt != null)
                    IconButton(
                      onPressed: () => setState(() => _endsAt = null),
                      icon: const Icon(Icons.clear, size: 18),
                    ),
                ],
              ),
              const SizedBox(height: 12),
              AppTextField(
                controller: _descCtrl,
                label: 'Mô tả / Điều kiện hiển thị',
                maxLines: 2,
              ),
            ],
          ),
        ),
      ),
    ),
    actions: [
      TextButton(
        onPressed: _saving ? null : () => Navigator.pop(context, false),
        child: const Text('Hủy'),
      ),
      FilledButton(
        onPressed: _saving ? null : _submit,
        child: _saving
            ? const SizedBox.square(
                dimension: 16,
                child: CircularProgressIndicator(strokeWidth: 2),
              )
            : const Text('Lưu Voucher'),
      ),
    ],
  );
}
