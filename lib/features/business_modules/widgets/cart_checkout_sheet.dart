import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/network/api_client.dart';
import '../../../shared/widgets/app_components.dart';
import '../business_models.dart';
import '../business_providers.dart';

class CartCheckoutDialog extends ConsumerStatefulWidget {
  const CartCheckoutDialog({super.key});

  static Future<ShopOrder?> show(BuildContext context) =>
      showDialog<ShopOrder>(
        context: context,
        builder: (_) => const CartCheckoutDialog(),
      );

  @override
  ConsumerState<CartCheckoutDialog> createState() => _CartCheckoutDialogState();
}

class _CartCheckoutDialogState extends ConsumerState<CartCheckoutDialog> {
  final _formKey = GlobalKey<FormState>();
  final _voucherCtrl = TextEditingController();
  final _nameCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _addressCtrl = TextEditingController();
  final _notesCtrl = TextEditingController();

  bool _applyingVoucher = false;
  bool _submittingOrder = false;
  String? _syncedVoucherCode;

  @override
  void dispose() {
    _voucherCtrl.dispose();
    _nameCtrl.dispose();
    _phoneCtrl.dispose();
    _emailCtrl.dispose();
    _addressCtrl.dispose();
    _notesCtrl.dispose();
    super.dispose();
  }

  Future<void> _applyVoucher() async {
    setState(() => _applyingVoucher = true);
    try {
      await ref
          .read(businessActionsProvider)
          .applyCartVoucher(_voucherCtrl.text.trim());
      if (mounted) {
        AppToast.show(
          context,
          _voucherCtrl.text.trim().isEmpty
              ? 'Đã gỡ mã giảm giá.'
              : 'Đã áp dụng mã giảm giá.',
        );
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _applyingVoucher = false);
    }
  }

  Future<void> _checkout() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _submittingOrder = true);
    try {
      final order = await ref
          .read(businessActionsProvider)
          .checkoutFromCart(
            fullName: _nameCtrl.text.trim(),
            phone: _phoneCtrl.text.trim(),
            email: _emailCtrl.text.trim(),
            address: _addressCtrl.text.trim(),
            notes: _notesCtrl.text.trim(),
          );
      if (mounted) {
        AppToast.show(
          context,
          'Đặt hàng thành công! Mã đơn: ${order.orderNumber}',
        );
        Navigator.of(context).pop(order);
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _submittingOrder = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final cartAsync = ref.watch(shopCartProvider);

    return AlertDialog(
      title: Row(
        children: [
          const Icon(Icons.shopping_cart_checkout_outlined),
          const SizedBox(width: 10),
          const Expanded(child: Text('Giỏ hàng & Thanh toán (Checkout)')),
          IconButton(
            tooltip: 'Làm trống giỏ',
            onPressed: () async {
              await ref.read(businessActionsProvider).clearCart();
            },
            icon: const Icon(Icons.remove_shopping_cart_outlined),
          ),
        ],
      ),
      content: SizedBox(
        width: 640,
        child: cartAsync.when(
          loading: () => const SizedBox(
            height: 200,
            child: Center(child: CircularProgressIndicator()),
          ),
          error: (err, _) => Text('Lỗi tải giỏ hàng: ${apiErrorMessage(err)}'),
          data: (cart) {
            if (_syncedVoucherCode != cart.voucherCode) {
              _syncedVoucherCode = cart.voucherCode;
              _voucherCtrl.text = cart.voucherCode;
            }
            if (cart.items.isEmpty) {
              return const SizedBox(
                height: 220,
                child: EmptyStateView(
                  title: 'Giỏ hàng đang trống',
                  description:
                      'Thêm sản phẩm hoặc gói dịch vụ để tiến hành đặt hàng.',
                  icon: Icons.shopping_bag_outlined,
                ),
              );
            }
            return SingleChildScrollView(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  for (final item in cart.items)
                    ListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text(
                        item.name,
                        style: const TextStyle(fontWeight: FontWeight.w600),
                      ),
                      subtitle: Text(
                        'Đơn giá: ${formatMoney(item.unitPrice, currency: item.currency)}',
                      ),
                      trailing: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          IconButton(
                            visualDensity: VisualDensity.compact,
                            onPressed: () => ref
                                .read(businessActionsProvider)
                                .updateCartQuantity(
                                  itemKey: item.itemKey,
                                  quantity: item.quantity - 1,
                                ),
                            icon: const Icon(Icons.remove_circle_outline),
                          ),
                          Text(
                            '${item.quantity}',
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                          IconButton(
                            visualDensity: VisualDensity.compact,
                            onPressed: () => ref
                                .read(businessActionsProvider)
                                .updateCartQuantity(
                                  itemKey: item.itemKey,
                                  quantity: item.quantity + 1,
                                ),
                            icon: const Icon(Icons.add_circle_outline),
                          ),
                          const SizedBox(width: 8),
                          SizedBox(
                            width: 105,
                            child: Text(
                              formatMoney(
                                item.lineTotal,
                                currency: item.currency,
                              ),
                              textAlign: TextAlign.right,
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  const Divider(height: 24),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _voucherCtrl,
                          textCapitalization: TextCapitalization.characters,
                          decoration: const InputDecoration(
                            labelText: 'Mã ưu đãi / Voucher',
                            hintText: 'Nhập mã giảm giá...',
                            prefixIcon: Icon(Icons.confirmation_number_outlined),
                            isDense: true,
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      OutlinedButton(
                        onPressed: _applyingVoucher ? null : _applyVoucher,
                        child: _applyingVoucher
                            ? const SizedBox.square(
                                dimension: 16,
                                child: CircularProgressIndicator(
                                  strokeWidth: 2,
                                ),
                              )
                            : const Text('Áp mã'),
                      ),
                      if (cart.voucherCode.isNotEmpty) ...[
                        const SizedBox(width: 6),
                        IconButton(
                          tooltip: 'Gỡ mã',
                          onPressed: _applyingVoucher
                              ? null
                              : () {
                                  _voucherCtrl.clear();
                                  _applyVoucher();
                                },
                          icon: const Icon(Icons.close),
                        ),
                      ],
                    ],
                  ),
                  if (cart.voucherMessage != null) ...[
                    const SizedBox(height: 6),
                    Text(
                      cart.voucherMessage!,
                      style: TextStyle(
                        color: Theme.of(context).colorScheme.error,
                        fontSize: 12,
                      ),
                    ),
                  ],
                  const SizedBox(height: 14),
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: Theme.of(
                        context,
                      ).colorScheme.surfaceContainerHighest.withValues(alpha: .4),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Column(
                      children: [
                        _SummaryRow(
                          label: 'Tạm tính (${cart.itemCount} sản phẩm)',
                          value: formatMoney(
                            cart.subtotal,
                            currency: cart.currency,
                          ),
                        ),
                        if (cart.discount > 0) ...[
                          const SizedBox(height: 6),
                          _SummaryRow(
                            label: 'Giảm giá (${cart.voucherCode})',
                            value:
                                '-${formatMoney(cart.discount, currency: cart.currency)}',
                            highlight: Colors.teal,
                          ),
                        ],
                        const Divider(height: 18),
                        _SummaryRow(
                          label: 'Tổng thanh toán',
                          value: formatMoney(
                            cart.total,
                            currency: cart.currency,
                          ),
                          bold: true,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 18),
                  Text(
                    'Thông tin người nhận / khách hàng',
                    style: Theme.of(context).textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 10),
                  Form(
                    key: _formKey,
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: AppTextField(
                                controller: _nameCtrl,
                                label: 'Họ và tên *',
                                validator: (v) =>
                                    v == null || v.trim().isEmpty
                                    ? 'Vui lòng nhập họ tên'
                                    : null,
                              ),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: AppTextField(
                                controller: _phoneCtrl,
                                label: 'Số điện thoại *',
                                keyboardType: TextInputType.phone,
                                validator: (v) =>
                                    v == null || v.trim().isEmpty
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
                              child: AppTextField(
                                controller: _emailCtrl,
                                label: 'Email',
                                keyboardType: TextInputType.emailAddress,
                              ),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: AppTextField(
                                controller: _addressCtrl,
                                label: 'Địa chỉ giao hàng',
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 10),
                        AppTextField(
                          controller: _notesCtrl,
                          label: 'Ghi chú đơn hàng',
                          maxLines: 2,
                        ),
                      ],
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
          onPressed: _submittingOrder ? null : () => Navigator.pop(context),
          child: const Text('Đóng'),
        ),
        if ((cartAsync.valueOrNull?.items.isNotEmpty ?? false))
          FilledButton.icon(
            onPressed: _submittingOrder ? null : _checkout,
            icon: _submittingOrder
                ? const SizedBox.square(
                    dimension: 16,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : const Icon(Icons.check_circle_outline, size: 18),
            label: const Text('Xác nhận Đặt hàng'),
          ),
      ],
    );
  }
}

class _SummaryRow extends StatelessWidget {
  const _SummaryRow({
    required this.label,
    required this.value,
    this.bold = false,
    this.highlight,
  });

  final String label;
  final String value;
  final bool bold;
  final Color? highlight;

  @override
  Widget build(BuildContext context) => Row(
    mainAxisAlignment: MainAxisAlignment.spaceBetween,
    children: [
      Text(
        label,
        style: TextStyle(
          fontWeight: bold ? FontWeight.w700 : FontWeight.w400,
        ),
      ),
      Text(
        value,
        style: TextStyle(
          fontWeight: bold ? FontWeight.w700 : FontWeight.w600,
          fontSize: bold ? 16 : 14,
          color: highlight,
        ),
      ),
    ],
  );
}
