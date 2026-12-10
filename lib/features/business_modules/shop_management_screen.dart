import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'business_models.dart';
import 'business_providers.dart';
import 'widgets/business_site_header.dart';
import 'widgets/cart_checkout_sheet.dart';
import 'widgets/product_form_dialog.dart';

class ShopManagementScreen extends ConsumerWidget {
  const ShopManagementScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final cartAsync = ref.watch(shopCartProvider);
    final itemCount = cartAsync.valueOrNull?.itemCount ?? 0;

    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 14, 24, 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          BusinessSiteHeader(
            title: 'Cửa hàng, Gói dịch vụ & Đơn hàng',
            subtitle:
                'Quản lý danh mục, sản phẩm/gói dịch vụ, giỏ hàng thử nghiệm và xử lý đơn hàng thực tế.',
            actions: [
              Badge(
                isLabelVisible: itemCount > 0,
                label: Text('$itemCount'),
                child: FilledButton.tonalIcon(
                  onPressed: () => CartCheckoutDialog.show(context),
                  icon: const Icon(Icons.shopping_bag_outlined, size: 18),
                  label: Text(
                    itemCount > 0 ? 'Giỏ hàng ($itemCount)' : 'Giỏ hàng',
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 18),
          Expanded(
            child: AppTabs(
              tabs: const [
                Tab(text: 'Sản phẩm & Gói dịch vụ'),
                Tab(text: 'Danh mục'),
                Tab(text: 'Đơn hàng'),
              ],
              children: const [
                _ProductsTab(),
                _CategoriesTab(),
                _OrdersTab(),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ProductsTab extends ConsumerStatefulWidget {
  const _ProductsTab();

  @override
  ConsumerState<_ProductsTab> createState() => _ProductsTabState();
}

class _ProductsTabState extends ConsumerState<_ProductsTab> {
  final _searchCtrl = TextEditingController();
  String _selectedCategory = '';
  String _selectedStatus = 'all';
  String _searchQuery = '';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  Future<void> _openProductDialog(
    List<ShopCategory> categories, {
    ShopProduct? initial,
  }) async {
    final saved = await showDialog<bool>(
      context: context,
      builder: (_) =>
          ProductFormDialog(categories: categories, initial: initial),
    );
    if (saved == true && mounted) {
      AppToast.show(
        context,
        initial == null
            ? 'Đã tạo sản phẩm / gói mới.'
            : 'Đã cập nhật sản phẩm / gói.',
      );
    }
  }

  Future<void> _confirmDeleteProduct(ShopProduct product) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Lưu trữ / Xóa sản phẩm'),
        content: Text(
          'Bạn có chắc muốn xóa "${product.name}" khỏi danh sách mở bán?',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Hủy'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Xóa'),
          ),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    try {
      await ref.read(businessActionsProvider).deleteProduct(product.id);
      if (mounted) AppToast.show(context, 'Đã xóa "${product.name}".');
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }

  Future<void> _addToCartWithChoice(ShopProduct product) async {
    String? chosenPackageId;
    if (product.packages.isNotEmpty) {
      chosenPackageId = await showDialog<String>(
        context: context,
        builder: (ctx) => SimpleDialog(
          title: Text('Chọn gói cho "${product.name}"'),
          children: [
            SimpleDialogOption(
              onPressed: () => Navigator.pop(ctx, ''),
              child: Text(
                'Giá cơ bản — ${formatMoney(product.priceMinor, currency: product.currency)}',
              ),
            ),
            for (final pkg in product.packages)
              SimpleDialogOption(
                onPressed: () => Navigator.pop(ctx, pkg.id),
                child: Text(
                  '${pkg.name} — ${formatMoney(pkg.priceMinor, currency: pkg.currency)}${pkg.period}',
                ),
              ),
          ],
        ),
      );
      if (chosenPackageId == null) return;
    }
    try {
      await ref
          .read(businessActionsProvider)
          .addToCart(
            productId: product.id,
            packageId: (chosenPackageId != null && chosenPackageId.isNotEmpty)
                ? chosenPackageId
                : null,
          );
      if (mounted) {
        AppToast.show(context, 'Đã thêm "${product.name}" vào giỏ hàng.');
      }
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final categoriesAsync = ref.watch(shopCategoriesProvider);
    final categories = categoriesAsync.valueOrNull ?? const <ShopCategory>[];
    final filter = (
      categoryId: _selectedCategory,
      status: _selectedStatus,
      query: _searchQuery,
    );
    final productsAsync = ref.watch(shopProductsProvider(filter));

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
                decoration: InputDecoration(
                  hintText: 'Tìm tên sản phẩm / gói...',
                  prefixIcon: const Icon(Icons.search, size: 19),
                  isDense: true,
                  suffixIcon: _searchQuery.isEmpty
                      ? null
                      : IconButton(
                          icon: const Icon(Icons.clear, size: 18),
                          onPressed: () {
                            _searchCtrl.clear();
                            setState(() => _searchQuery = '');
                          },
                        ),
                ),
                onChanged: (v) => setState(() => _searchQuery = v.trim()),
              ),
            ),
            SizedBox(
              width: 200,
              child: DropdownButtonFormField<String>(
                initialValue:
                    categories.any((c) => c.id == _selectedCategory)
                    ? _selectedCategory
                    : '',
                decoration: const InputDecoration(
                  labelText: 'Danh mục',
                  isDense: true,
                ),
                items: [
                  const DropdownMenuItem(value: '', child: Text('Tất cả')),
                  ...categories.map(
                    (c) => DropdownMenuItem(value: c.id, child: Text(c.name)),
                  ),
                ],
                onChanged: (v) => setState(() => _selectedCategory = v ?? ''),
              ),
            ),
            SizedBox(
              width: 170,
              child: DropdownButtonFormField<String>(
                initialValue: _selectedStatus,
                decoration: const InputDecoration(
                  labelText: 'Trạng thái',
                  isDense: true,
                ),
                items: const [
                  DropdownMenuItem(value: 'all', child: Text('Tất cả')),
                  DropdownMenuItem(value: 'active', child: Text('Đang mở bán')),
                  DropdownMenuItem(value: 'draft', child: Text('Bản nháp')),
                  DropdownMenuItem(
                    value: 'out_of_stock',
                    child: Text('Hết hàng'),
                  ),
                ],
                onChanged: (v) =>
                    setState(() => _selectedStatus = v ?? 'all'),
              ),
            ),
            FilledButton.icon(
              onPressed: () => _openProductDialog(categories),
              icon: const Icon(Icons.add, size: 18),
              label: const Text('Thêm sản phẩm / gói'),
            ),
          ],
        ),
        const SizedBox(height: 16),
        Expanded(
          child: productsAsync.when(
            loading: () => const Center(child: CircularProgressIndicator()),
            error: (err, _) => AsyncErrorRetryCard(
              error: err,
              onRetry: () => ref.invalidate(shopProductsProvider(filter)),
            ),
            data: (products) {
              if (products.isEmpty) {
                return EmptyStateView(
                  title: 'Chưa có sản phẩm hoặc gói dịch vụ',
                  description:
                      'Tạo sản phẩm hoặc gói dịch vụ đầu tiên để hiển thị trên Website và bán hàng.',
                  icon: Icons.inventory_2_outlined,
                  action: FilledButton.icon(
                    onPressed: () => _openProductDialog(categories),
                    icon: const Icon(Icons.add),
                    label: const Text('Tạo sản phẩm đầu tiên'),
                  ),
                );
              }
              return ListView.separated(
                itemCount: products.length,
                separatorBuilder: (_, __) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final p = products[index];
                  final statusColor = switch (p.status) {
                    'active' => Colors.teal,
                    'out_of_stock' => Colors.redAccent,
                    _ => Colors.orange,
                  };
                  final statusText = switch (p.status) {
                    'active' => 'Đang bán',
                    'out_of_stock' => 'Hết hàng',
                    'draft' => 'Bản nháp',
                    _ => p.status,
                  };
                  return Card(
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          CircleAvatar(
                            radius: 22,
                            child: Icon(
                              p.itemKind == 'service_package'
                                  ? Icons.card_membership_outlined
                                  : Icons.shopping_bag_outlined,
                            ),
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
                                      p.name,
                                      style: Theme.of(context)
                                          .textTheme
                                          .titleMedium
                                          ?.copyWith(
                                            fontWeight: FontWeight.w700,
                                          ),
                                    ),
                                    StatusPill(
                                      label: statusText,
                                      color: statusColor,
                                    ),
                                    if (p.isFeatured)
                                      const StatusPill(
                                        label: 'Nổi bật',
                                        color: Colors.amber,
                                      ),
                                    if (p.categoryName.isNotEmpty)
                                      Chip(
                                        label: Text(p.categoryName),
                                        visualDensity: VisualDensity.compact,
                                      ),
                                  ],
                                ),
                                if (p.description.isNotEmpty) ...[
                                  const SizedBox(height: 4),
                                  Text(
                                    p.description,
                                    maxLines: 2,
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ],
                                const SizedBox(height: 8),
                                Wrap(
                                  spacing: 14,
                                  runSpacing: 6,
                                  children: [
                                    Text(
                                      'Giá: ${formatMoney(p.priceMinor, currency: p.currency)}',
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w700,
                                      ),
                                    ),
                                    Text(
                                      p.inventoryQuantity == null
                                          ? 'Kho: Không giới hạn'
                                          : 'Kho: ${p.inventoryQuantity}',
                                    ),
                                    if (p.packages.isNotEmpty)
                                      Text(
                                        'Gói dịch vụ đi kèm: ${p.packages.map((e) => '${e.name} (${formatMoney(e.priceMinor, currency: e.currency)})').join(' • ')}',
                                      ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(width: 12),
                          Wrap(
                            spacing: 6,
                            children: [
                              OutlinedButton.icon(
                                onPressed: p.status == 'active'
                                    ? () => _addToCartWithChoice(p)
                                    : null,
                                icon: const Icon(
                                  Icons.add_shopping_cart_outlined,
                                  size: 17,
                                ),
                                label: const Text('Thêm giỏ'),
                              ),
                              IconButton(
                                tooltip: 'Sửa',
                                onPressed: () =>
                                    _openProductDialog(categories, initial: p),
                                icon: const Icon(Icons.edit_outlined),
                              ),
                              IconButton(
                                tooltip: 'Xóa',
                                onPressed: () => _confirmDeleteProduct(p),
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
    );
  }
}

class _CategoriesTab extends ConsumerWidget {
  const _CategoriesTab();

  Future<void> _showCategoryForm(
    BuildContext context,
    WidgetRef ref, {
    ShopCategory? initial,
  }) async {
    final saved = await showDialog<bool>(
      context: context,
      builder: (_) => _CategoryFormDialog(initial: initial),
    );
    if (saved == true && context.mounted) {
      AppToast.show(
        context,
        initial == null ? 'Đã tạo danh mục.' : 'Đã cập nhật danh mục.',
      );
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final categoriesAsync = ref.watch(shopCategoriesProvider);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Align(
          alignment: Alignment.centerRight,
          child: FilledButton.icon(
            onPressed: () => _showCategoryForm(context, ref),
            icon: const Icon(Icons.add, size: 18),
            label: const Text('Thêm danh mục'),
          ),
        ),
        const SizedBox(height: 14),
        Expanded(
          child: categoriesAsync.when(
            loading: () => const Center(child: CircularProgressIndicator()),
            error: (err, _) => AsyncErrorRetryCard(
              error: err,
              onRetry: () => ref.invalidate(shopCategoriesProvider),
            ),
            data: (categories) {
              if (categories.isEmpty) {
                return EmptyStateView(
                  title: 'Chưa có danh mục sản phẩm',
                  description:
                      'Phân nhóm thực đơn, sản phẩm hoặc gói dịch vụ bằng danh mục.',
                  icon: Icons.category_outlined,
                  action: FilledButton.icon(
                    onPressed: () => _showCategoryForm(context, ref),
                    icon: const Icon(Icons.add),
                    label: const Text('Tạo danh mục đầu tiên'),
                  ),
                );
              }
              return ListView.separated(
                itemCount: categories.length,
                separatorBuilder: (_, __) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final cat = categories[index];
                  return Card(
                    child: ListTile(
                      leading: const CircleAvatar(
                        child: Icon(Icons.folder_outlined),
                      ),
                      title: Text(
                        cat.name,
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
                      subtitle: Text(
                        cat.description.isEmpty
                            ? 'Slug: ${cat.slug} • ${cat.productCount} sản phẩm'
                            : '${cat.description} • ${cat.productCount} sản phẩm',
                      ),
                      trailing: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Chip(label: Text('${cat.productCount} SP')),
                          IconButton(
                            onPressed: () =>
                                _showCategoryForm(context, ref, initial: cat),
                            icon: const Icon(Icons.edit_outlined),
                          ),
                          IconButton(
                            onPressed: () async {
                              try {
                                await ref
                                    .read(businessActionsProvider)
                                    .deleteCategory(cat.id);
                                if (context.mounted) {
                                  AppToast.show(
                                    context,
                                    'Đã xóa danh mục "${cat.name}".',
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

class _CategoryFormDialog extends ConsumerStatefulWidget {
  const _CategoryFormDialog({this.initial});
  final ShopCategory? initial;

  @override
  ConsumerState<_CategoryFormDialog> createState() =>
      _CategoryFormDialogState();
}

class _CategoryFormDialogState extends ConsumerState<_CategoryFormDialog> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _nameCtrl;
  late final TextEditingController _descCtrl;
  late final TextEditingController _sortCtrl;
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    _nameCtrl = TextEditingController(text: widget.initial?.name ?? '');
    _descCtrl = TextEditingController(text: widget.initial?.description ?? '');
    _sortCtrl = TextEditingController(
      text: (widget.initial?.sortOrder ?? 0).toString(),
    );
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _descCtrl.dispose();
    _sortCtrl.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _saving = true);
    try {
      final actions = ref.read(businessActionsProvider);
      final sort = int.tryParse(_sortCtrl.text.trim()) ?? 0;
      if (widget.initial == null) {
        await actions.createCategory(
          name: _nameCtrl.text.trim(),
          description: _descCtrl.text.trim(),
          sortOrder: sort,
        );
      } else {
        await actions.updateCategory(
          categoryId: widget.initial!.id,
          name: _nameCtrl.text.trim(),
          description: _descCtrl.text.trim(),
          sortOrder: sort,
        );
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
      widget.initial == null ? 'Thêm danh mục mới' : 'Cập nhật danh mục',
    ),
    content: SizedBox(
      width: 420,
      child: Form(
        key: _formKey,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            AppTextField(
              controller: _nameCtrl,
              label: 'Tên danh mục *',
              validator: (v) =>
                  v == null || v.trim().isEmpty ? 'Nhập tên danh mục' : null,
            ),
            const SizedBox(height: 12),
            AppTextField(
              controller: _descCtrl,
              label: 'Mô tả',
              maxLines: 2,
            ),
            const SizedBox(height: 12),
            AppTextField(
              controller: _sortCtrl,
              label: 'Thứ tự hiển thị',
              keyboardType: TextInputType.number,
            ),
          ],
        ),
      ),
    ),
    actions: [
      TextButton(
        onPressed: _saving ? null : () => Navigator.pop(context, false),
        child: const Text('Hủy'),
      ),
      FilledButton(
        onPressed: _saving ? null : _save,
        child: const Text('Lưu'),
      ),
    ],
  );
}

class _OrdersTab extends ConsumerStatefulWidget {
  const _OrdersTab();

  @override
  ConsumerState<_OrdersTab> createState() => _OrdersTabState();
}

class _OrdersTabState extends ConsumerState<_OrdersTab> {
  final _searchCtrl = TextEditingController();
  String _status = 'all';
  String _query = '';

  @override
  void dispose() {
    _searchCtrl.dispose();
    super.dispose();
  }

  Color _orderColor(String status) => switch (status) {
    'pending' => Colors.orange,
    'confirmed' => Colors.blue,
    'paid' => Colors.teal,
    'fulfilled' => Colors.green,
    'cancelled' => Colors.redAccent,
    'refunded' => Colors.purple,
    _ => Colors.grey,
  };

  @override
  Widget build(BuildContext context) {
    final filter = (status: _status, query: _query);
    final ordersAsync = ref.watch(shopOrdersProvider(filter));

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 12,
          runSpacing: 10,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            SizedBox(
              width: 280,
              child: TextField(
                controller: _searchCtrl,
                decoration: const InputDecoration(
                  hintText: 'Tìm mã đơn, tên hoặc SĐT khách...',
                  prefixIcon: Icon(Icons.search, size: 19),
                  isDense: true,
                ),
                onChanged: (v) => setState(() => _query = v.trim()),
              ),
            ),
            SizedBox(
              width: 210,
              child: DropdownButtonFormField<String>(
                initialValue: _status,
                decoration: const InputDecoration(
                  labelText: 'Trạng thái đơn',
                  isDense: true,
                ),
                items: const [
                  DropdownMenuItem(value: 'all', child: Text('Tất cả đơn')),
                  DropdownMenuItem(
                    value: 'pending',
                    child: Text('Chờ xác nhận'),
                  ),
                  DropdownMenuItem(
                    value: 'confirmed',
                    child: Text('Đã xác nhận'),
                  ),
                  DropdownMenuItem(
                    value: 'paid',
                    child: Text('Đã thanh toán'),
                  ),
                  DropdownMenuItem(
                    value: 'fulfilled',
                    child: Text('Hoàn tất giao'),
                  ),
                  DropdownMenuItem(value: 'cancelled', child: Text('Đã hủy')),
                  DropdownMenuItem(
                    value: 'refunded',
                    child: Text('Đã hoàn tiền'),
                  ),
                ],
                onChanged: (v) => setState(() => _status = v ?? 'all'),
              ),
            ),
            IconButton(
              tooltip: 'Làm mới danh sách đơn',
              onPressed: () => ref.invalidate(shopOrdersProvider(filter)),
              icon: const Icon(Icons.refresh),
            ),
          ],
        ),
        const SizedBox(height: 14),
        Expanded(
          child: ordersAsync.when(
            loading: () => const Center(child: CircularProgressIndicator()),
            error: (err, _) => AsyncErrorRetryCard(
              error: err,
              onRetry: () => ref.invalidate(shopOrdersProvider(filter)),
            ),
            data: (orders) {
              if (orders.isEmpty) {
                return EmptyStateView(
                  title: 'Chưa có đơn hàng nào',
                  description:
                      'Thêm sản phẩm vào Giỏ hàng để đặt thử hoặc đặt trực tiếp từ block Giỏ hàng trong Studio.',
                  icon: Icons.receipt_long_outlined,
                  action: OutlinedButton.icon(
                    onPressed: () => CartCheckoutDialog.show(context),
                    icon: const Icon(Icons.shopping_cart_checkout_outlined),
                    label: const Text('Mở Giỏ hàng & Checkout'),
                  ),
                );
              }
              return ListView.separated(
                itemCount: orders.length,
                separatorBuilder: (_, __) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final order = orders[index];
                  return Card(
                    child: ExpansionTile(
                      leading: CircleAvatar(
                        backgroundColor: _orderColor(
                          order.status,
                        ).withValues(alpha: 0.16),
                        child: Icon(
                          Icons.receipt_outlined,
                          color: _orderColor(order.status),
                        ),
                      ),
                      title: Wrap(
                        spacing: 10,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        children: [
                          Text(
                            order.orderNumber,
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                          StatusPill(
                            label: orderStatusLabel(order.status),
                            color: _orderColor(order.status),
                          ),
                          if (order.voucherCode.isNotEmpty)
                            StatusPill(
                              label: 'Voucher: ${order.voucherCode}',
                              color: Colors.teal,
                            ),
                        ],
                      ),
                      subtitle: Text(
                        '${order.customerName} • ${order.customerPhone.isEmpty ? order.customerEmail : order.customerPhone} • ${formatDateTimeShort(order.createdAt)}',
                      ),
                      trailing: Text(
                        formatMoney(order.totalMinor, currency: order.currency),
                        style: Theme.of(context).textTheme.titleMedium
                            ?.copyWith(fontWeight: FontWeight.w700),
                      ),
                      childrenPadding: const EdgeInsets.fromLTRB(18, 0, 18, 16),
                      children: [
                        const Divider(),
                        for (final line in order.items)
                          Padding(
                            padding: const EdgeInsets.symmetric(vertical: 4),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Expanded(
                                  child: Text(
                                    '${line.quantity}x ${line.name}',
                                  ),
                                ),
                                Text(
                                  formatMoney(
                                    line.lineTotalMinor,
                                    currency: order.currency,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        const Divider(),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              'Tạm tính: ${formatMoney(order.subtotalMinor, currency: order.currency)}'
                              '${order.discountMinor > 0 ? ' • Giảm: -${formatMoney(order.discountMinor, currency: order.currency)}' : ''}',
                            ),
                            Text(
                              'Tổng cộng: ${formatMoney(order.totalMinor, currency: order.currency)}',
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ],
                        ),
                        if (order.customerAddress.isNotEmpty ||
                            order.customerNotes.isNotEmpty) ...[
                          const SizedBox(height: 8),
                          Align(
                            alignment: Alignment.centerLeft,
                            child: Text(
                              [
                                if (order.customerAddress.isNotEmpty)
                                  'Địa chỉ: ${order.customerAddress}',
                                if (order.customerNotes.isNotEmpty)
                                  'Ghi chú: ${order.customerNotes}',
                              ].join(' • '),
                              style: Theme.of(context).textTheme.bodySmall,
                            ),
                          ),
                        ],
                        const SizedBox(height: 12),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.end,
                          children: [
                            const Text('Cập nhật trạng thái: '),
                            const SizedBox(width: 10),
                            DropdownButton<String>(
                              value: order.status,
                              items:
                                  const [
                                        'pending',
                                        'confirmed',
                                        'paid',
                                        'fulfilled',
                                        'cancelled',
                                        'refunded',
                                      ]
                                      .map(
                                        (s) => DropdownMenuItem(
                                          value: s,
                                          child: Text(orderStatusLabel(s)),
                                        ),
                                      )
                                      .toList(growable: false),
                              onChanged: (next) async {
                                if (next == null || next == order.status) {
                                  return;
                                }
                                try {
                                  await ref
                                      .read(businessActionsProvider)
                                      .updateOrderStatus(
                                        orderId: order.id,
                                        status: next,
                                      );
                                  if (context.mounted) {
                                    AppToast.show(
                                      context,
                                      'Đã chuyển đơn ${order.orderNumber} sang "${orderStatusLabel(next)}".',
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
                            ),
                          ],
                        ),
                      ],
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
