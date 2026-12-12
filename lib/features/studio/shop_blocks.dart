import 'dart:typed_data';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import '../business_modules/business_models.dart';
import '../business_modules/business_providers.dart';
import '../business_modules/widgets/cart_checkout_sheet.dart';
import 'block_types.dart';
import 'responsive_block.dart';

abstract final class ShopBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'shop_product_list': _definition(
      type: 'shop_product_list',
      label: 'Danh sách sản phẩm',
      icon: Icons.view_list_outlined,
      mode: 'list',
    ),
    'shop_category_list': _definition(
      type: 'shop_category_list',
      label: 'Danh mục sản phẩm',
      icon: Icons.category_outlined,
      mode: 'categories',
    ),
    'shop_product_card': _definition(
      type: 'shop_product_card',
      label: 'Product Card',
      icon: Icons.credit_card_outlined,
      mode: 'card',
    ),
    'shop_product_grid': _definition(
      type: 'shop_product_grid',
      label: 'Product Grid',
      icon: Icons.grid_view_outlined,
      mode: 'grid',
    ),
    'restaurant_menu': _definition(
      type: 'restaurant_menu',
      label: 'Thực đơn nhà hàng',
      icon: Icons.restaurant_menu_outlined,
      mode: 'menu',
    ),
    'shop_featured_products': _definition(
      type: 'shop_featured_products',
      label: 'Sản phẩm nổi bật',
      icon: Icons.star_border_outlined,
      mode: 'featured',
    ),
    'shop_cart_summary': _definition(
      type: 'shop_cart_summary',
      label: 'Giỏ hàng',
      icon: Icons.shopping_bag_outlined,
      mode: 'cart',
    ),
  };

  static BlockDefinition _definition({
    required String type,
    required String label,
    required IconData icon,
    required String mode,
  }) => BlockDefinition(
    type: type,
    label: label,
    category: '03 · Thực đơn & Cửa hàng',
    icon: icon,
    defaultProps: {
      'title': label,
      'categoryId': '',
      'productId': '',
      'limit': 8,
      'columns': 4,
      'mobileColumns': 1,
      'currency': 'VND',
    },
    defaultStyle: const BlockStyle(
      backgroundColor: '#0D2030',
      foregroundColor: '#EAF4F7',
      borderColor: '#244253',
      borderWidth: 1,
      borderRadius: 14,
      padding: BlockSpacing(top: 24, right: 24, bottom: 24, left: 24),
    ),
    defaultResponsive: const ResponsiveStyle(
      tablet: BlockStyle(
        fontSize: 22,
        padding: BlockSpacing(top: 20, right: 20, bottom: 20, left: 20),
      ),
      mobile: BlockStyle(
        fontSize: 18,
        padding: BlockSpacing(top: 16, right: 14, bottom: 16, left: 14),
      ),
    ),
    propertySchema: const [
      BlockProperty(key: 'title', label: 'Tiêu đề', kind: PropertyKind.text),
      BlockProperty(
        key: 'categoryId',
        label: 'Lọc theo ID danh mục',
        kind: PropertyKind.text,
        defaultValue: '',
      ),
      BlockProperty(
        key: 'productId',
        label: 'ID sản phẩm (Product Card)',
        kind: PropertyKind.text,
        defaultValue: '',
      ),
      BlockProperty(
        key: 'limit',
        label: 'Số lượng sản phẩm',
        kind: PropertyKind.number,
        min: 1,
        max: 24,
        defaultValue: 8,
      ),
      BlockProperty(
        key: 'columns',
        label: 'Số cột Desktop',
        kind: PropertyKind.number,
        min: 2,
        max: 6,
        defaultValue: 4,
      ),
      BlockProperty(
        key: 'mobileColumns',
        label: 'Số cột Mobile',
        kind: PropertyKind.number,
        min: 1,
        max: 2,
        defaultValue: 1,
      ),
      BlockProperty(
        key: 'currency',
        label: 'Mã tiền tệ',
        kind: PropertyKind.choice,
        choices: ['VND', 'USD'],
        defaultValue: 'VND',
      ),
      BlockProperty(
        key: 'backgroundColor',
        label: 'Màu nền',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#0D2030',
      ),
      BlockProperty(
        key: 'foregroundColor',
        label: 'Màu chữ',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#EAF4F7',
      ),
      BlockProperty(
        key: 'borderRadius',
        label: 'Bo góc',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 48,
        defaultValue: 14,
      ),
      BlockProperty(
        key: 'padding',
        label: 'Khoảng cách',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 80,
        defaultValue: 24,
      ),
    ],
    builder: (node, context) => LiveShopBlock(node: node, mode: mode),
  );
}

typedef ShopResourceKey = ({String resource, String categoryId, int limit});

final shopResourcesProvider =
    FutureProvider.family<List<Map<String, dynamic>>, ShopResourceKey>((
      ref,
      key,
    ) async {
      final siteId = ref.watch(activeBusinessSiteIdProvider);
      final path = key.resource == 'categories'
          ? '/products/categories'
          : '/products';
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            path,
            queryParameters: {
              if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
              if (key.categoryId.isNotEmpty) 'categoryId': key.categoryId,
              if (key.resource == 'products') ...{
                'limit': key.limit,
                'status': 'active',
              },
            },
          );
      final raw = response.data?[key.resource];
      if (raw is! List) return const [];
      return raw
          .whereType<Map>()
          .map((value) => Map<String, dynamic>.from(value))
          .toList(growable: false);
    });

final cartResourceProvider = FutureProvider<Map<String, dynamic>?>((ref) async {
  final siteId = ref.watch(activeBusinessSiteIdProvider);
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>(
        '/cart',
        queryParameters: {
          if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
        },
      );
  final cart = response.data?['cart'];
  return cart is Map ? Map<String, dynamic>.from(cart) : null;
});

final _shopMediaBytesProvider = FutureProvider.family<Uint8List?, String>((
  ref,
  id,
) async {
  if (id.isEmpty) return null;
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<List<int>>(
        '/media/$id/file',
        options: Options(responseType: ResponseType.bytes),
      );
  final bytes = response.data;
  return bytes == null ? null : Uint8List.fromList(bytes);
});

Future<void> _handleAddProductToCart(
  BuildContext context,
  WidgetRef ref,
  Map<String, dynamic> product,
) async {
  final productId = product['id']?.toString() ?? '';
  if (productId.isEmpty) return;
  final rawPackages = product['packages'];
  String? packageId;
  if (rawPackages is List && rawPackages.isNotEmpty) {
    final pkgs = rawPackages
        .whereType<Map>()
        .map((e) => ProductPackageItem.fromJson(Map<String, dynamic>.from(e)))
        .toList(growable: false);
    if (pkgs.isNotEmpty) {
      packageId = await showDialog<String>(
        context: context,
        builder: (ctx) => SimpleDialog(
          title: Text('Chọn gói cho "${_itemName(product)}"'),
          children: [
            SimpleDialogOption(
              onPressed: () => Navigator.pop(ctx, ''),
              child: Text(
                'Giá tiêu chuẩn — ${formatMoney((product['priceMinor'] as num?) ?? 0)}',
              ),
            ),
            for (final pkg in pkgs)
              SimpleDialogOption(
                onPressed: () => Navigator.pop(ctx, pkg.id),
                child: Text(
                  '${pkg.name} — ${formatMoney(pkg.priceMinor, currency: pkg.currency)}${pkg.period}',
                ),
              ),
          ],
        ),
      );
      if (packageId == null) return;
    }
  }
  try {
    await ref
        .read(businessActionsProvider)
        .addToCart(
          productId: productId,
          packageId: (packageId != null && packageId.isNotEmpty)
              ? packageId
              : null,
        );
    if (context.mounted) {
      AppToast.show(
        context,
        'Đã thêm "${_itemName(product)}" vào giỏ hàng.',
      );
    }
  } catch (err) {
    if (context.mounted) {
      AppToast.show(context, apiErrorMessage(err), error: true);
    }
  }
}

class LiveShopBlock extends ConsumerWidget {
  const LiveShopBlock({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context, WidgetRef ref) => ResponsiveBlock(
    node: node,
    builder: (context, resolvedNode, width) {
      final title = resolvedNode.props['title']?.toString() ?? '';
      if (mode == 'cart') {
        return _ShopShell(
          node: resolvedNode,
          title: title,
          width: width,
          child: _LiveCartBlockBody(node: resolvedNode),
        );
      }

      final resource = mode == 'categories' ? 'categories' : 'products';
      final request = (
        resource: resource,
        categoryId: resolvedNode.props['categoryId']?.toString() ?? '',
        limit: ((resolvedNode.props['limit'] as num?) ?? 8).round(),
      );
      final value = ref.watch(shopResourcesProvider(request));
      return _ShopShell(
        node: resolvedNode,
        title: title,
        width: width,
        child: value.when(
          loading: () => const Center(
            child: Padding(
              padding: EdgeInsets.all(28),
              child: CircularProgressIndicator(),
            ),
          ),
          error: (error, stackTrace) => _ShopError(
            error: error,
            onRetry: () => ref.invalidate(shopResourcesProvider(request)),
          ),
          data: (items) {
            if (items.isEmpty) {
              return EmptyStateView(
                title: mode == 'categories'
                    ? 'Chưa có danh mục'
                    : 'Chưa có sản phẩm',
                description: mode == 'categories'
                    ? 'Tạo danh mục trong Cửa hàng & Đơn hàng để hiển thị tại đây.'
                    : 'Thêm sản phẩm trong Cửa hàng & Đơn hàng để hiển thị tại đây.',
                icon: mode == 'categories'
                    ? Icons.category_outlined
                    : Icons.inventory_2_outlined,
              );
            }
            final filtered = _filterForMode(items, mode, resolvedNode);
            if (filtered.isEmpty) {
              return const EmptyStateView(
                title: 'Không tìm thấy dữ liệu phù hợp',
              );
            }
            if (mode == 'categories') {
              return Wrap(
                spacing: 10,
                runSpacing: 10,
                children: filtered
                    .map(
                      (item) => Chip(
                        avatar: const Icon(Icons.folder_outlined, size: 17),
                        label: Text(
                          '${_itemName(item)}'
                          '${item['productCount'] != null ? ' (${item['productCount']})' : ''}',
                        ),
                      ),
                    )
                    .toList(growable: false),
              );
            }
            if (mode == 'list' || mode == 'menu') {
              return Column(
                children: filtered
                    .map(
                      (item) =>
                          _ProductListTile(product: item, node: resolvedNode),
                    )
                    .toList(growable: false),
              );
            }
            if (mode == 'card') {
              return Center(
                child: SizedBox(
                  width: width < 560 ? double.infinity : 300,
                  child: _ProductCard(
                    product: filtered.first,
                    node: resolvedNode,
                  ),
                ),
              );
            }
            final columns = width < 560
                ? ((resolvedNode.props['mobileColumns'] as num?) ?? 1).round()
                : width < 900
                ? 2
                : ((resolvedNode.props['columns'] as num?) ?? 4).round();
            return GridView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: filtered.length,
              gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: columns.clamp(1, 6),
                crossAxisSpacing: 14,
                mainAxisSpacing: 14,
                childAspectRatio: mode == 'menu' ? 2.4 : .70,
              ),
              itemBuilder: (context, index) => _ProductCard(
                product: filtered[index],
                node: resolvedNode,
                compact: mode == 'menu',
              ),
            );
          },
        ),
      );
    },
  );
}

class _LiveCartBlockBody extends ConsumerStatefulWidget {
  const _LiveCartBlockBody({required this.node});
  final BlockNode node;

  @override
  ConsumerState<_LiveCartBlockBody> createState() => _LiveCartBlockBodyState();
}

class _LiveCartBlockBodyState extends ConsumerState<_LiveCartBlockBody> {
  final _voucherCtrl = TextEditingController();
  bool _applying = false;
  String? _syncedCode;

  @override
  void dispose() {
    _voucherCtrl.dispose();
    super.dispose();
  }

  Future<void> _applyVoucher() async {
    setState(() => _applying = true);
    try {
      await ref
          .read(businessActionsProvider)
          .applyCartVoucher(_voucherCtrl.text.trim());
    } catch (err) {
      if (mounted) AppToast.show(context, apiErrorMessage(err), error: true);
    } finally {
      if (mounted) setState(() => _applying = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final cartAsync = ref.watch(cartResourceProvider);
    return cartAsync.when(
      loading: () => const LinearProgressIndicator(),
      error: (error, _) => _ShopError(
        error: error,
        onRetry: () => ref.invalidate(cartResourceProvider),
      ),
      data: (value) {
        if (value == null) {
          return const EmptyStateView(
            title: 'Giỏ hàng chưa sẵn sàng',
            description: 'API chưa trả dữ liệu giỏ hàng.',
            icon: Icons.shopping_cart_outlined,
          );
        }
        final items = value['items'] as List<dynamic>? ?? const [];
        if (items.isEmpty) {
          return const EmptyStateView(
            title: 'Giỏ hàng trống',
            description:
                'Nhấn "Thêm vào giỏ" trên các block Sản phẩm hoặc Gói dịch vụ để đặt mua.',
            icon: Icons.remove_shopping_cart_outlined,
          );
        }
        final code = value['voucherCode']?.toString() ?? '';
        if (_syncedCode != code) {
          _syncedCode = code;
          _voucherCtrl.text = code;
        }
        final discount = (value['discount'] as num?)?.toInt() ?? 0;
        final subtotal = (value['subtotal'] as num?)?.toInt() ?? 0;

        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            for (final item in items.whereType<Map>())
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(item['name']?.toString() ?? 'Sản phẩm'),
                subtitle: Text('Số lượng: ${item['quantity'] ?? 1}'),
                trailing: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    IconButton(
                      visualDensity: VisualDensity.compact,
                      onPressed: () => ref
                          .read(businessActionsProvider)
                          .updateCartQuantity(
                            itemKey: item['itemKey']?.toString() ?? '',
                            quantity:
                                ((item['quantity'] as num?)?.toInt() ?? 1) - 1,
                          ),
                      icon: const Icon(Icons.remove_circle_outline, size: 19),
                    ),
                    IconButton(
                      visualDensity: VisualDensity.compact,
                      onPressed: () => ref
                          .read(businessActionsProvider)
                          .updateCartQuantity(
                            itemKey: item['itemKey']?.toString() ?? '',
                            quantity:
                                ((item['quantity'] as num?)?.toInt() ?? 1) + 1,
                          ),
                      icon: const Icon(Icons.add_circle_outline, size: 19),
                    ),
                    const SizedBox(width: 6),
                    Text(_formatPrice(item['lineTotal'], widget.node)),
                  ],
                ),
              ),
            const Divider(),
            Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _voucherCtrl,
                    decoration: const InputDecoration(
                      labelText: 'Mã ưu đãi / Voucher',
                      isDense: true,
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                OutlinedButton(
                  onPressed: _applying ? null : _applyVoucher,
                  child: const Text('Áp mã'),
                ),
              ],
            ),
            const SizedBox(height: 10),
            if (discount > 0)
              ListTile(
                dense: true,
                contentPadding: EdgeInsets.zero,
                title: Text('Tạm tính (${_formatPrice(subtotal, widget.node)})'),
                trailing: Text(
                  'Giảm -${_formatPrice(discount, widget.node)}',
                  style: const TextStyle(color: Colors.teal),
                ),
              ),
            ListTile(
              contentPadding: EdgeInsets.zero,
              title: const Text('Tổng thanh toán'),
              trailing: Text(
                _formatPrice(value['total'], widget.node),
                style: Theme.of(
                  context,
                ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700),
              ),
            ),
            const SizedBox(height: 8),
            FilledButton.icon(
              onPressed: () => CartCheckoutDialog.show(context),
              icon: const Icon(Icons.shopping_cart_checkout_outlined, size: 18),
              label: const Text('Tiến hành Đặt hàng (Checkout)'),
            ),
          ],
        );
      },
    );
  }
}

List<Map<String, dynamic>> _filterForMode(
  List<Map<String, dynamic>> products,
  String mode,
  BlockNode node,
) {
  if (mode == 'card') {
    final id = node.props['productId']?.toString() ?? '';
    if (id.isNotEmpty) {
      return products
          .where((product) => product['id']?.toString() == id)
          .toList();
    }
    return products.take(1).toList();
  }
  if (mode == 'featured') {
    return products.where((product) {
      final metadata = product['metadata'];
      return product['isFeatured'] == true ||
          product['is_featured'] == true ||
          (metadata is Map && metadata['isFeatured'] == true);
    }).toList();
  }
  return products;
}

class _ShopShell extends StatelessWidget {
  const _ShopShell({
    required this.node,
    required this.title,
    required this.width,
    required this.child,
  });

  final BlockNode node;
  final String title;
  final double width;
  final Widget child;

  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    padding: blockPadding(node, fallback: 24),
    decoration: BoxDecoration(
      color: blockColor(node.style.backgroundColor, const Color(0xFF0D2030)),
      borderRadius: BorderRadius.circular(node.style.borderRadius ?? 14),
      border: Border.all(
        color: blockColor(
          node.style.borderColor,
          Theme.of(context).dividerColor,
        ),
        width: node.style.borderWidth ?? 1,
      ),
    ),
    child: Material(
      type: MaterialType.transparency,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (title.isNotEmpty) ...[
            Text(
              title,
              style: TextStyle(
                color: blockColor(
                  node.style.foregroundColor,
                  Theme.of(context).colorScheme.onSurface,
                ),
                fontSize: node.style.fontSize ?? 24,
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 16),
          ],
          child,
        ],
      ),
    ),
  );
}

class _ProductCard extends ConsumerWidget {
  const _ProductCard({
    required this.product,
    required this.node,
    this.compact = false,
  });

  final Map<String, dynamic> product;
  final BlockNode node;
  final bool compact;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final metadata = product['metadata'] is Map
        ? Map<String, dynamic>.from(product['metadata'] as Map)
        : const <String, dynamic>{};
    final imageId =
        (product['imageId'] ??
                product['image_id'] ??
                metadata['imageId'] ??
                metadata['image_id'])
            ?.toString() ??
        '';
    final media = ref.watch(_shopMediaBytesProvider(imageId));
    final name = _itemName(product);
    final price = _formatPrice(
      product['price'] ?? product['priceMinor'] ?? product['price_minor'],
      node,
    );
    if (compact) {
      return Row(
        children: [
          SizedBox(width: 88, height: 72, child: _productImage(media)),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(name, maxLines: 2, overflow: TextOverflow.ellipsis),
                const SizedBox(height: 6),
                Text(price, style: Theme.of(context).textTheme.titleSmall),
              ],
            ),
          ),
          IconButton(
            tooltip: 'Thêm vào giỏ',
            onPressed: () => _handleAddProductToCart(context, ref, product),
            icon: const Icon(Icons.add_shopping_cart_outlined),
          ),
        ],
      );
    }
    return Card(
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Expanded(child: _productImage(media)),
          Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name, maxLines: 1, overflow: TextOverflow.ellipsis),
                const SizedBox(height: 6),
                Text(price, style: Theme.of(context).textTheme.titleSmall),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.tonalIcon(
                    onPressed: () =>
                        _handleAddProductToCart(context, ref, product),
                    icon: const Icon(
                      Icons.add_shopping_cart_outlined,
                      size: 16,
                    ),
                    label: const Text('Thêm vào giỏ'),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _productImage(AsyncValue<Uint8List?> media) => media.when(
    loading: () => const ColoredBox(
      color: Color(0x1F000000),
      child: Center(child: CircularProgressIndicator()),
    ),
    error: (error, stackTrace) => const ColoredBox(
      color: Color(0x1F000000),
      child: Center(child: Icon(Icons.broken_image_outlined)),
    ),
    data: (bytes) => bytes == null
        ? const ColoredBox(
            color: Color(0x1F000000),
            child: Center(child: Icon(Icons.inventory_2_outlined)),
          )
        : Image.memory(bytes, fit: BoxFit.cover),
  );
}

class _ProductListTile extends ConsumerWidget {
  const _ProductListTile({required this.product, required this.node});

  final Map<String, dynamic> product;
  final BlockNode node;

  @override
  Widget build(BuildContext context, WidgetRef ref) => ListTile(
    contentPadding: EdgeInsets.zero,
    title: Text(_itemName(product)),
    subtitle: product['description'] == null
        ? null
        : Text(
            product['description'].toString(),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
    trailing: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(
          _formatPrice(
            product['price'] ?? product['priceMinor'] ?? product['price_minor'],
            node,
          ),
          style: const TextStyle(fontWeight: FontWeight.w700),
        ),
        const SizedBox(width: 8),
        IconButton(
          tooltip: 'Thêm vào giỏ',
          onPressed: () => _handleAddProductToCart(context, ref, product),
          icon: const Icon(Icons.add_shopping_cart_outlined),
        ),
      ],
    ),
  );
}

class _ShopError extends StatelessWidget {
  const _ShopError({required this.error, required this.onRetry});

  final Object error;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text(
        'Không tải được dữ liệu cửa hàng: ${apiErrorMessage(error)}',
        style: TextStyle(color: Theme.of(context).colorScheme.error),
      ),
      const SizedBox(height: 8),
      TextButton.icon(
        onPressed: onRetry,
        icon: const Icon(Icons.refresh),
        label: const Text('Thử lại'),
      ),
    ],
  );
}

String _itemName(Map<String, dynamic> item) =>
    item['name']?.toString() ?? item['title']?.toString() ?? '';

String _formatPrice(Object? raw, BlockNode node) {
  final amount = raw is num ? raw : num.tryParse(raw?.toString() ?? '');
  if (amount == null) return '';
  final currency = node.props['currency']?.toString() ?? 'VND';
  return formatMoney(amount, currency: currency);
}
