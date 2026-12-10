import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';

import '../../core/models/block_node.dart';
import '../../core/models/site_settings_model.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import '../studio/block_registry.dart';
import '../studio/responsive_block.dart';
import 'public_site_models.dart';
import 'public_site_providers.dart';

final _moneyFmt = NumberFormat.decimalPattern('vi_VN');

String _formatVnd(int minor, [String currency = 'VND']) =>
    currency.toUpperCase() == 'VND'
        ? '${_moneyFmt.format(minor)} ₫'
        : '${_moneyFmt.format(minor)} $currency';

class PublicInteractiveBlockDispatcher extends StatelessWidget {
  const PublicInteractiveBlockDispatcher({
    required this.node,
    required this.siteSlug,
    required this.theme,
    required this.onOpenCart,
    super.key,
  });

  final BlockNode node;
  final String siteSlug;
  final SiteThemeConfig theme;
  final VoidCallback onOpenCart;

  static const _shopTypes = <String>{
    'shop_product_list',
    'shop_product_grid',
    'shop_product_card',
    'shop_featured_products',
    'restaurant_menu',
    'shop_category_list',
    'shop_cart_summary',
  };

  @override
  Widget build(BuildContext context) {
    if (_shopTypes.contains(node.type)) {
      return PublicShopBlockView(
        node: node,
        siteSlug: siteSlug,
        theme: theme,
        onOpenCart: onOpenCart,
      );
    }
    if (node.type == 'service_packages') {
      return PublicServicePackagesBlockView(
        node: node,
        siteSlug: siteSlug,
        theme: theme,
        onOpenCart: onOpenCart,
      );
    }
    if (node.type == 'booking_form') {
      return PublicBookingFormBlockView(
        node: node,
        siteSlug: siteSlug,
        theme: theme,
      );
    }
    if (node.type == 'contact_form') {
      return PublicContactFormBlockView(
        node: node,
        siteSlug: siteSlug,
        theme: theme,
      );
    }

    return BlockRegistry.get(node.type)?.builder(node, context) ??
        const SizedBox.shrink();
  }
}

class PublicShopBlockView extends ConsumerStatefulWidget {
  const PublicShopBlockView({
    required this.node,
    required this.siteSlug,
    required this.theme,
    required this.onOpenCart,
    super.key,
  });

  final BlockNode node;
  final String siteSlug;
  final SiteThemeConfig theme;
  final VoidCallback onOpenCart;

  @override
  ConsumerState<PublicShopBlockView> createState() =>
      _PublicShopBlockViewState();
}

class _PublicShopBlockViewState extends ConsumerState<PublicShopBlockView> {
  String _selectedCategoryId = '';

  @override
  Widget build(BuildContext context) {
    final catalogAsync = ref.watch(publicSiteCatalogProvider(widget.siteSlug));
    final cart = ref.watch(publicCartProvider(widget.siteSlug));
    final props = widget.node.props;
    final title = props['title']?.toString() ?? 'Cửa hàng';

    if (widget.node.type == 'shop_cart_summary') {
      return ResponsiveBlock(
        node: widget.node,
        builder: (context, styledNode, _) => _PublicCartSummaryInline(
          node: styledNode,
          title: title,
          cart: cart,
          theme: widget.theme,
          onOpenCart: widget.onOpenCart,
        ),
      );
    }

    return ResponsiveBlock(
      node: widget.node,
      builder: (context, styledNode, width) {
        final hasBg = styledNode.style.backgroundColor != null;
        final fg = blockColor(
          styledNode.style.foregroundColor,
          widget.theme.text,
        );
        return Container(
          padding: blockPadding(styledNode, fallback: 24),
          decoration: BoxDecoration(
            color: hasBg
                ? blockColor(
                    styledNode.style.backgroundColor,
                    widget.theme.background,
                  )
                : null,
            borderRadius: styledNode.style.borderRadius != null
                ? BorderRadius.circular(styledNode.style.borderRadius!)
                : null,
            border: (styledNode.style.borderWidth ?? 0) > 0
                ? Border.all(
                    color: blockColor(
                      styledNode.style.borderColor,
                      widget.theme.text.withValues(alpha: 0.16),
                    ),
                    width: styledNode.style.borderWidth!,
                  )
                : null,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      title,
                      style: TextStyle(
                        fontSize: styledNode.style.fontSize ?? 24,
                        fontWeight: FontWeight.w800,
                        color: fg,
                      ),
                    ),
                  ),
                  FilledButton.tonalIcon(
                    onPressed: widget.onOpenCart,
                    icon: const Icon(Icons.shopping_bag_outlined, size: 18),
                    label: Text('Giỏ hàng (${cart.totalQuantity})'),
                  ),
                ],
              ),
          const SizedBox(height: 16),
          catalogAsync.when(
            loading: () => const Padding(
              padding: EdgeInsets.all(32),
              child: Center(child: CircularProgressIndicator()),
            ),
            error: (err, _) => EmptyStateView(
              title: 'Không tải được danh sách sản phẩm',
              description: apiErrorMessage(err),
              action: AppButton(
                label: 'Thử lại',
                onPressed: () => ref.invalidate(
                  publicSiteCatalogProvider(widget.siteSlug),
                ),
              ),
            ),
            data: (catalog) {
              if (widget.node.type == 'shop_category_list') {
                if (catalog.categories.isEmpty) {
                  return const Text('Chưa có danh mục sản phẩm nào.');
                }
                return Wrap(
                  spacing: 12,
                  runSpacing: 12,
                  children: [
                    for (final cat in catalog.categories)
                      Container(
                        width: 220,
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(14),
                          border: Border.all(
                            color: widget.theme.text.withValues(alpha: 0.14),
                          ),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Icon(
                              Icons.category_outlined,
                              color: widget.theme.primary,
                            ),
                            const SizedBox(height: 8),
                            Text(
                              cat.name,
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                                fontSize: 15,
                              ),
                            ),
                            if (cat.description.isNotEmpty) ...[
                              const SizedBox(height: 4),
                              Text(
                                cat.description,
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(fontSize: 12),
                              ),
                            ],
                          ],
                        ),
                      ),
                  ],
                );
              }

              final configuredCat = props['categoryId']?.toString() ?? '';
              final activeCat = _selectedCategoryId.isNotEmpty
                  ? _selectedCategoryId
                  : configuredCat;
              final limit = ((props['limit'] as num?)?.toInt() ?? 12).clamp(
                1,
                60,
              );

              var items = catalog.products
                  .where((p) => p.itemType != 'package')
                  .toList();
              if (items.isEmpty) {
                items = catalog.products;
              }
              if (activeCat.isNotEmpty) {
                items = items.where((p) => p.categoryId == activeCat).toList();
              }
              items = items.take(limit).toList();

              if (catalog.products.isEmpty) {
                return const Padding(
                  padding: EdgeInsets.symmetric(vertical: 20),
                  child: Text('Hiện chưa có sản phẩm nào đang mở bán.'),
                );
              }

              return Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (catalog.categories.isNotEmpty && configuredCat.isEmpty)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 16),
                      child: Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: [
                          ChoiceChip(
                            label: const Text('Tất cả'),
                            selected: _selectedCategoryId.isEmpty,
                            onSelected: (_) =>
                                setState(() => _selectedCategoryId = ''),
                          ),
                          for (final cat in catalog.categories)
                            ChoiceChip(
                              label: Text(cat.name),
                              selected: _selectedCategoryId == cat.id,
                              onSelected: (_) =>
                                  setState(() => _selectedCategoryId = cat.id),
                            ),
                        ],
                      ),
                    ),
                  if (widget.node.type == 'restaurant_menu' ||
                      widget.node.type == 'shop_product_list')
                    Column(
                      children: [
                        for (final item in items)
                          _PublicProductRowTile(
                            product: item,
                            theme: widget.theme,
                            onAdd: (pkg) {
                              ref
                                  .read(
                                    publicCartProvider(
                                      widget.siteSlug,
                                    ).notifier,
                                  )
                                  .addItem(product: item, package: pkg);
                              AppToast.show(
                                context,
                                'Đã thêm "${item.name}" vào giỏ hàng.',
                              );
                            },
                          ),
                      ],
                    )
                  else
                    LayoutBuilder(
                      builder: (context, constraints) {
                        final cols = constraints.maxWidth < 600
                            ? 1
                            : (constraints.maxWidth < 920 ? 2 : 3);
                        final cardWidth =
                            (constraints.maxWidth - (cols - 1) * 16) / cols;
                        return Wrap(
                          spacing: 16,
                          runSpacing: 16,
                          children: [
                            for (final item in items)
                              SizedBox(
                                width: cardWidth,
                                child: _PublicProductCard(
                                  product: item,
                                  theme: widget.theme,
                                  onAdd: (pkg) {
                                    ref
                                        .read(
                                          publicCartProvider(
                                            widget.siteSlug,
                                          ).notifier,
                                        )
                                        .addItem(product: item, package: pkg);
                                    AppToast.show(
                                      context,
                                      'Đã thêm "${item.name}" vào giỏ hàng.',
                                    );
                                  },
                                ),
                              ),
                          ],
                        );
                      },
                    ),
                ],
              );
            },
          ),
        ],
      ),
    );
      },
    );
  }
}

class _PublicProductCard extends StatefulWidget {
  const _PublicProductCard({
    required this.product,
    required this.theme,
    required this.onAdd,
  });

  final PublicProductItem product;
  final SiteThemeConfig theme;
  final ValueChanged<PublicPackageItem?> onAdd;

  @override
  State<_PublicProductCard> createState() => _PublicProductCardState();
}

class _PublicProductCardState extends State<_PublicProductCard> {
  PublicPackageItem? _selectedPkg;

  @override
  void initState() {
    super.initState();
    if (widget.product.packages.isNotEmpty) {
      _selectedPkg = widget.product.packages.first;
    }
  }

  @override
  Widget build(BuildContext context) {
    final p = widget.product;
    final imgUrl = resolvePublicImageUrl(p.imageUrl);
    final displayPrice = _selectedPkg?.priceMinor ?? p.priceMinor;

    return Container(
      decoration: BoxDecoration(
        color: widget.theme.isDark
            ? Colors.white.withValues(alpha: 0.04)
            : Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: widget.theme.text.withValues(alpha: 0.12)),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (imgUrl.isNotEmpty)
            SizedBox(
              height: 170,
              child: Image.network(
                imgUrl,
                fit: BoxFit.cover,
                errorBuilder: (_, __, ___) => Container(
                  color: widget.theme.primary.withValues(alpha: 0.1),
                  child: Icon(
                    Icons.shopping_bag_outlined,
                    size: 40,
                    color: widget.theme.primary,
                  ),
                ),
              ),
            )
          else
            Container(
              height: 130,
              color: widget.theme.primary.withValues(alpha: 0.1),
              child: Icon(
                Icons.shopping_bag_outlined,
                size: 40,
                color: widget.theme.primary,
              ),
            ),
          Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (p.badge.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 6),
                    child: StatusPill(
                      label: p.badge,
                      color: widget.theme.primary,
                    ),
                  ),
                Text(
                  p.name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontWeight: FontWeight.w700,
                    fontSize: 16,
                  ),
                ),
                if (p.description.isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(
                    p.description,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontSize: 13,
                      color: widget.theme.text.withValues(alpha: 0.72),
                    ),
                  ),
                ],
                if (p.packages.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 6,
                    runSpacing: 6,
                    children: [
                      for (final pkg in p.packages)
                        ChoiceChip(
                          label: Text(
                            pkg.name,
                            style: const TextStyle(fontSize: 11),
                          ),
                          selected: _selectedPkg?.id == pkg.id,
                          onSelected: (_) =>
                              setState(() => _selectedPkg = pkg),
                        ),
                    ],
                  ),
                ],
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        _formatVnd(displayPrice, p.currency),
                        style: TextStyle(
                          fontWeight: FontWeight.w800,
                          fontSize: 16,
                          color: widget.theme.primary,
                        ),
                      ),
                    ),
                    FilledButton.icon(
                      style: FilledButton.styleFrom(
                        backgroundColor: widget.theme.primary,
                        foregroundColor: Colors.white,
                      ),
                      onPressed: p.isAvailable
                          ? () => widget.onAdd(_selectedPkg)
                          : null,
                      icon: const Icon(Icons.add_shopping_cart, size: 16),
                      label: Text(p.isAvailable ? 'Chọn mua' : 'Hết hàng'),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _PublicProductRowTile extends StatelessWidget {
  const _PublicProductRowTile({
    required this.product,
    required this.theme,
    required this.onAdd,
  });

  final PublicProductItem product;
  final SiteThemeConfig theme;
  final ValueChanged<PublicPackageItem?> onAdd;

  @override
  Widget build(BuildContext context) {
    final pkg = product.packages.isNotEmpty ? product.packages.first : null;
    final price = pkg?.priceMinor ?? product.priceMinor;
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: theme.text.withValues(alpha: 0.12)),
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  product.name,
                  style: const TextStyle(
                    fontWeight: FontWeight.w700,
                    fontSize: 15,
                  ),
                ),
                if (product.description.isNotEmpty)
                  Text(
                    product.description,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontSize: 13,
                      color: theme.text.withValues(alpha: 0.72),
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          Text(
            _formatVnd(price, product.currency),
            style: TextStyle(
              fontWeight: FontWeight.w800,
              color: theme.primary,
            ),
          ),
          const SizedBox(width: 12),
          FilledButton(
            style: FilledButton.styleFrom(
              backgroundColor: theme.primary,
              foregroundColor: Colors.white,
            ),
            onPressed: product.isAvailable ? () => onAdd(pkg) : null,
            child: Text(product.isAvailable ? 'Đặt món' : 'Hết'),
          ),
        ],
      ),
    );
  }
}

class _PublicCartSummaryInline extends StatelessWidget {
  const _PublicCartSummaryInline({
    required this.node,
    required this.title,
    required this.cart,
    required this.theme,
    required this.onOpenCart,
  });

  final BlockNode node;
  final String title;
  final PublicCartState cart;
  final SiteThemeConfig theme;
  final VoidCallback onOpenCart;

  @override
  Widget build(BuildContext context) => Container(
    padding: blockPadding(node, fallback: 20),
    decoration: BoxDecoration(
      color: node.style.backgroundColor != null
          ? blockColor(node.style.backgroundColor, theme.background)
          : null,
      borderRadius: BorderRadius.circular(node.style.borderRadius ?? 14),
      border: Border.all(
        color: blockColor(
          node.style.borderColor,
          theme.primary.withValues(alpha: 0.35),
        ),
        width: node.style.borderWidth ?? 1,
      ),
    ),
    child: Row(
      children: [
        Icon(Icons.shopping_cart_checkout, color: theme.primary, size: 28),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontWeight: FontWeight.w700,
                  fontSize: 16,
                ),
              ),
              Text(
                cart.lines.isEmpty
                    ? 'Chưa có sản phẩm trong giỏ hàng.'
                    : '${cart.totalQuantity} sản phẩm · Tạm tính: ${_formatVnd(cart.totalMinor, cart.currency)}',
              ),
            ],
          ),
        ),
        FilledButton(
          style: FilledButton.styleFrom(
            backgroundColor: theme.primary,
            foregroundColor: Colors.white,
          ),
          onPressed: onOpenCart,
          child: const Text('Xem giỏ & Thanh toán'),
        ),
      ],
    ),
  );
}

class PublicServicePackagesBlockView extends ConsumerWidget {
  const PublicServicePackagesBlockView({
    required this.node,
    required this.siteSlug,
    required this.theme,
    required this.onOpenCart,
    super.key,
  });

  final BlockNode node;
  final String siteSlug;
  final SiteThemeConfig theme;
  final VoidCallback onOpenCart;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final catalogAsync = ref.watch(publicSiteCatalogProvider(siteSlug));
    return catalogAsync.when(
      loading: () => const Padding(
        padding: EdgeInsets.all(24),
        child: Center(child: CircularProgressIndicator()),
      ),
      error: (_, __) =>
          BlockRegistry.get(node.type)?.builder(node, context) ??
          const SizedBox.shrink(),
      data: (catalog) {
        final pkgItems = catalog.products
            .where((p) => p.itemType == 'package' || p.packages.isNotEmpty)
            .toList();
        if (pkgItems.isEmpty) {
          return BlockRegistry.get(node.type)?.builder(node, context) ??
              const SizedBox.shrink();
        }
        final title = node.props['title']?.toString() ?? 'Gói dịch vụ';
        return ResponsiveBlock(
          node: node,
          builder: (context, styledNode, _) => Container(
            padding: blockPadding(styledNode, fallback: 24),
            decoration: BoxDecoration(
              color: styledNode.style.backgroundColor != null
                  ? blockColor(
                      styledNode.style.backgroundColor,
                      theme.background,
                    )
                  : null,
              borderRadius: styledNode.style.borderRadius != null
                  ? BorderRadius.circular(styledNode.style.borderRadius!)
                  : null,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  title,
                  style: TextStyle(
                    fontSize: styledNode.style.fontSize ?? 24,
                    fontWeight: FontWeight.w800,
                    color: blockColor(
                      styledNode.style.foregroundColor,
                      theme.text,
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Wrap(
                  spacing: 16,
                  runSpacing: 16,
                  children: [
                    for (final item in pkgItems)
                      SizedBox(
                        width: 300,
                        child: _PublicProductCard(
                          product: item,
                          theme: theme,
                          onAdd: (pkg) {
                            ref
                                .read(publicCartProvider(siteSlug).notifier)
                                .addItem(product: item, package: pkg);
                            onOpenCart();
                          },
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
  }
}

class PublicBookingFormBlockView extends ConsumerStatefulWidget {
  const PublicBookingFormBlockView({
    required this.node,
    required this.siteSlug,
    required this.theme,
    super.key,
  });

  final BlockNode node;
  final String siteSlug;
  final SiteThemeConfig theme;

  @override
  ConsumerState<PublicBookingFormBlockView> createState() =>
      _PublicBookingFormBlockViewState();
}

class _PublicBookingFormBlockViewState
    extends ConsumerState<PublicBookingFormBlockView> {
  final _nameCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _notesCtrl = TextEditingController();

  late DateTime _selectedDate;
  String _selectedService = '';
  PublicBookingSlot? _selectedSlot;
  int _partySize = 2;
  bool _submitting = false;
  Map<String, dynamic>? _confirmedBooking;

  @override
  void initState() {
    super.initState();
    _selectedDate = DateTime.now();
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _phoneCtrl.dispose();
    _emailCtrl.dispose();
    _notesCtrl.dispose();
    super.dispose();
  }

  String get _dateYmd =>
      '${_selectedDate.year.toString().padLeft(4, '0')}-'
      '${_selectedDate.month.toString().padLeft(2, '0')}-'
      '${_selectedDate.day.toString().padLeft(2, '0')}';

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate,
      firstDate: DateTime.now(),
      lastDate: DateTime.now().add(const Duration(days: 90)),
    );
    if (picked != null) {
      setState(() {
        _selectedDate = picked;
        _selectedSlot = null;
      });
    }
  }

  Future<void> _submit(List<String> availableServices) async {
    final slot = _selectedSlot;
    if (slot == null) {
      AppToast.show(context, 'Vui lòng chọn khung giờ còn trống.', error: true);
      return;
    }
    if (_nameCtrl.text.trim().isEmpty || _phoneCtrl.text.trim().isEmpty) {
      AppToast.show(
        context,
        'Vui lòng nhập họ tên và số điện thoại.',
        error: true,
      );
      return;
    }
    final service = _selectedService.isNotEmpty
        ? _selectedService
        : (availableServices.isNotEmpty
              ? availableServices.first
              : 'Đặt lịch tư vấn');

    setState(() => _submitting = true);
    try {
      final created = await ref.read(publicSiteActionsProvider).submitBooking(
        siteSlug: widget.siteSlug,
        serviceName: service,
        startsAt: slot.startsAt,
        endsAt: slot.endsAt,
        fullName: _nameCtrl.text.trim(),
        phone: _phoneCtrl.text.trim(),
        email: _emailCtrl.text.trim(),
        partySize: _partySize,
        notes: _notesCtrl.text.trim(),
      );
      ref.invalidate(
        publicBookingSlotsProvider((
          siteSlug: widget.siteSlug,
          dateYmd: _dateYmd,
          serviceName: _selectedService,
        )),
      );
      if (!mounted) return;
      setState(() {
        _confirmedBooking = created;
        _selectedSlot = null;
      });
      AppToast.show(context, 'Đặt lịch thành công!');
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final slotsKey = (
      siteSlug: widget.siteSlug,
      dateYmd: _dateYmd,
      serviceName: _selectedService,
    );
    final availabilityAsync = ref.watch(publicBookingSlotsProvider(slotsKey));
    final title =
        widget.node.props['title']?.toString() ?? 'Đặt bàn / Đặt lịch hẹn';
    final desc = widget.node.props['description']?.toString() ?? '';

    return ResponsiveBlock(
      node: widget.node,
      builder: (context, styledNode, _) {
        final fg = blockColor(
          styledNode.style.foregroundColor,
          widget.theme.text,
        );
        return Container(
          padding: blockPadding(styledNode, fallback: 24),
          decoration: BoxDecoration(
            color: blockColor(
              styledNode.style.backgroundColor,
              widget.theme.isDark
                  ? Colors.white.withValues(alpha: 0.04)
                  : Colors.white,
            ),
            borderRadius: BorderRadius.circular(
              styledNode.style.borderRadius ?? 16,
            ),
            border: Border.all(
              color: blockColor(
                styledNode.style.borderColor,
                widget.theme.text.withValues(alpha: 0.14),
              ),
              width: styledNode.style.borderWidth ?? 1,
            ),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                title,
                style: TextStyle(
                  fontSize: styledNode.style.fontSize ?? 22,
                  fontWeight: FontWeight.w800,
                  color: fg,
                ),
              ),
              if (desc.isNotEmpty) ...[
                const SizedBox(height: 6),
                Text(desc, style: TextStyle(color: fg.withValues(alpha: 0.82))),
              ],
          const SizedBox(height: 16),
          if (_confirmedBooking != null)
            Container(
              margin: const EdgeInsets.only(bottom: 16),
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: const Color(0xFF16A34A).withValues(alpha: 0.12),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Row(
                children: [
                  const Icon(Icons.check_circle, color: Color(0xFF16A34A)),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      'Đã ghi nhận lịch hẹn "${_confirmedBooking!['serviceName']}" cho ${_nameCtrl.text.trim()}. Chúng tôi sẽ liên hệ xác nhận sớm nhất!',
                    ),
                  ),
                  TextButton(
                    onPressed: () => setState(() => _confirmedBooking = null),
                    child: const Text('Đặt lịch mới'),
                  ),
                ],
              ),
            ),
          availabilityAsync.when(
            loading: () => const Padding(
              padding: EdgeInsets.all(20),
              child: Center(child: CircularProgressIndicator()),
            ),
            error: (err, _) => Text(apiErrorMessage(err)),
            data: (avail) {
              if (_selectedService.isEmpty && avail.services.isNotEmpty) {
                WidgetsBinding.instance.addPostFrameCallback((_) {
                  if (mounted && _selectedService.isEmpty) {
                    setState(() => _selectedService = avail.services.first);
                  }
                });
              }

              return Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Wrap(
                    spacing: 12,
                    runSpacing: 12,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: [
                      OutlinedButton.icon(
                        onPressed: _pickDate,
                        icon: const Icon(Icons.calendar_today, size: 17),
                        label: Text('Ngày: $_dateYmd'),
                      ),
                      if (avail.services.isNotEmpty)
                        SizedBox(
                          width: 260,
                          child: DropdownButtonFormField<String>(
                            value: avail.services.contains(_selectedService)
                                ? _selectedService
                                : avail.services.first,
                            decoration: const InputDecoration(
                              isDense: true,
                              labelText: 'Dịch vụ',
                            ),
                            items: avail.services
                                .map(
                                  (s) => DropdownMenuItem(
                                    value: s,
                                    child: Text(s),
                                  ),
                                )
                                .toList(),
                            onChanged: (val) {
                              if (val != null) {
                                setState(() {
                                  _selectedService = val;
                                  _selectedSlot = null;
                                });
                              }
                            },
                          ),
                        ),
                      Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Text('Số khách: '),
                          IconButton(
                            onPressed: _partySize > 1
                                ? () => setState(() => _partySize--)
                                : null,
                            icon: const Icon(Icons.remove_circle_outline),
                          ),
                          Text(
                            '$_partySize',
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                          IconButton(
                            onPressed: _partySize < 30
                                ? () => setState(() => _partySize++)
                                : null,
                            icon: const Icon(Icons.add_circle_outline),
                          ),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 14),
                  if (!avail.isWorkingDay || avail.slots.isEmpty)
                    const Text(
                      'Ngày đã chọn không có khung giờ làm việc. Vui lòng chọn ngày khác.',
                    )
                  else
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        for (final slot in avail.slots)
                          ChoiceChip(
                            label: Text(
                              slot.available
                                  ? '${slot.label} (còn ${slot.remainingCapacity})'
                                  : '${slot.label} (Kín)',
                            ),
                            selected: _selectedSlot?.startsAt == slot.startsAt,
                            onSelected: slot.available
                                ? (_) => setState(() => _selectedSlot = slot)
                                : null,
                          ),
                      ],
                    ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _nameCtrl,
                          decoration: const InputDecoration(
                            labelText: 'Họ và tên *',
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: TextField(
                          controller: _phoneCtrl,
                          decoration: const InputDecoration(
                            labelText: 'Số điện thoại *',
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _emailCtrl,
                          decoration: const InputDecoration(
                            labelText: 'Email (tùy chọn)',
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: TextField(
                          controller: _notesCtrl,
                          decoration: const InputDecoration(
                            labelText: 'Ghi chú yêu cầu',
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Align(
                    alignment: Alignment.centerRight,
                    child: FilledButton.icon(
                      style: FilledButton.styleFrom(
                        backgroundColor: widget.theme.primary,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 22,
                          vertical: 14,
                        ),
                      ),
                      onPressed: _submitting
                          ? null
                          : () => _submit(avail.services),
                      icon: const Icon(Icons.event_available, size: 18),
                      label: Text(
                        widget.node.props['buttonLabel']?.toString() ??
                            'Xác nhận đặt lịch',
                      ),
                    ),
                  ),
                ],
              );
            },
          ),
        ],
      ),
    );
      },
    );
  }
}

class PublicContactFormBlockView extends ConsumerStatefulWidget {
  const PublicContactFormBlockView({
    required this.node,
    required this.siteSlug,
    required this.theme,
    super.key,
  });

  final BlockNode node;
  final String siteSlug;
  final SiteThemeConfig theme;

  @override
  ConsumerState<PublicContactFormBlockView> createState() =>
      _PublicContactFormBlockViewState();
}

class _PublicContactFormBlockViewState
    extends ConsumerState<PublicContactFormBlockView> {
  final _nameCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _msgCtrl = TextEditingController();
  bool _sending = false;

  @override
  void dispose() {
    _nameCtrl.dispose();
    _phoneCtrl.dispose();
    _emailCtrl.dispose();
    _msgCtrl.dispose();
    super.dispose();
  }

  Future<void> _send() async {
    if (_nameCtrl.text.trim().isEmpty || _phoneCtrl.text.trim().isEmpty) {
      AppToast.show(
        context,
        'Vui lòng nhập họ tên và số điện thoại.',
        error: true,
      );
      return;
    }
    setState(() => _sending = true);
    try {
      final reply = await ref
          .read(publicSiteActionsProvider)
          .submitContactLead(
            siteSlug: widget.siteSlug,
            fullName: _nameCtrl.text.trim(),
            phone: _phoneCtrl.text.trim(),
            email: _emailCtrl.text.trim(),
            message: _msgCtrl.text.trim(),
          );
      _msgCtrl.clear();
      if (mounted) AppToast.show(context, reply);
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final title = widget.node.props['title']?.toString() ?? 'Liên hệ tư vấn';
    return ResponsiveBlock(
      node: widget.node,
      builder: (context, styledNode, width) {
        final fg = blockColor(
          styledNode.style.foregroundColor,
          widget.theme.text,
        );
        final stackInputs = width < 520;
        return Container(
          padding: blockPadding(styledNode, fallback: 24),
          decoration: BoxDecoration(
            color: styledNode.style.backgroundColor != null
                ? blockColor(
                    styledNode.style.backgroundColor,
                    widget.theme.background,
                  )
                : null,
            borderRadius: BorderRadius.circular(
              styledNode.style.borderRadius ?? 16,
            ),
            border: Border.all(
              color: blockColor(
                styledNode.style.borderColor,
                widget.theme.text.withValues(alpha: 0.14),
              ),
              width: styledNode.style.borderWidth ?? 1,
            ),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                title,
                style: TextStyle(
                  fontSize: styledNode.style.fontSize ?? 20,
                  fontWeight: FontWeight.w800,
                  color: fg,
                ),
              ),
              const SizedBox(height: 14),
              if (stackInputs) ...[
                TextField(
                  controller: _nameCtrl,
                  decoration: const InputDecoration(labelText: 'Họ và tên *'),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _phoneCtrl,
                  decoration: const InputDecoration(
                    labelText: 'Số điện thoại *',
                  ),
                ),
              ] else
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _nameCtrl,
                        decoration: const InputDecoration(
                          labelText: 'Họ và tên *',
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: TextField(
                        controller: _phoneCtrl,
                        decoration: const InputDecoration(
                          labelText: 'Số điện thoại *',
                        ),
                      ),
                    ),
                  ],
                ),
              const SizedBox(height: 12),
              TextField(
                controller: _emailCtrl,
                decoration: const InputDecoration(labelText: 'Email'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _msgCtrl,
                maxLines: 3,
                decoration: const InputDecoration(
                  labelText: 'Nội dung cần hỗ trợ',
                ),
              ),
              const SizedBox(height: 14),
              Align(
                alignment: Alignment.centerRight,
                child: FilledButton.icon(
                  style: FilledButton.styleFrom(
                    backgroundColor: widget.theme.primary,
                    foregroundColor: Colors.white,
                  ),
                  onPressed: _sending ? null : _send,
                  icon: const Icon(Icons.send_outlined, size: 17),
                  label: const Text('Gửi thông tin'),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}

class PublicCartCheckoutDialog extends ConsumerStatefulWidget {
  const PublicCartCheckoutDialog({
    required this.siteSlug,
    required this.theme,
    super.key,
  });

  final String siteSlug;
  final SiteThemeConfig theme;

  @override
  ConsumerState<PublicCartCheckoutDialog> createState() =>
      _PublicCartCheckoutDialogState();
}

class _PublicCartCheckoutDialogState
    extends ConsumerState<PublicCartCheckoutDialog> {
  final _voucherCtrl = TextEditingController();
  final _nameCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _addressCtrl = TextEditingController();
  final _notesCtrl = TextEditingController();

  Map<String, dynamic>? _completedOrder;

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

  Future<void> _submitCheckout() async {
    if (_nameCtrl.text.trim().isEmpty || _phoneCtrl.text.trim().isEmpty) {
      AppToast.show(
        context,
        'Vui lòng nhập họ tên và số điện thoại nhận hàng.',
        error: true,
      );
      return;
    }
    try {
      final order = await ref
          .read(publicCartProvider(widget.siteSlug).notifier)
          .checkout(
            fullName: _nameCtrl.text.trim(),
            phone: _phoneCtrl.text.trim(),
            email: _emailCtrl.text.trim(),
            address: _addressCtrl.text.trim(),
            notes: _notesCtrl.text.trim(),
          );
      if (mounted) {
        setState(() => _completedOrder = order);
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final cart = ref.watch(publicCartProvider(widget.siteSlug));
    final notifier = ref.read(publicCartProvider(widget.siteSlug).notifier);

    return AlertDialog(
      title: const Row(
        children: [
          Icon(Icons.shopping_bag_outlined),
          SizedBox(width: 10),
          Text('Giỏ hàng & Thanh toán'),
        ],
      ),
      content: SizedBox(
        width: 580,
        child: _completedOrder != null
            ? Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(
                    Icons.verified,
                    color: Color(0xFF16A34A),
                    size: 56,
                  ),
                  const SizedBox(height: 12),
                  Text(
                    'Đặt hàng thành công!',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'Mã đơn hàng: ${_completedOrder!['orderNumber']} · Tổng thanh toán: ${_formatVnd((_completedOrder!['totalMinor'] as num?)?.toInt() ?? 0)}',
                  ),
                ],
              )
            : cart.lines.isEmpty
            ? const SizedBox(
                height: 180,
                child: EmptyStateView(
                  title: 'Giỏ hàng đang trống',
                  description:
                      'Hãy chọn sản phẩm hoặc gói dịch vụ trên trang để đặt hàng.',
                  icon: Icons.shopping_cart_outlined,
                ),
              )
            : SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    for (final line in cart.lines)
                      ListTile(
                        contentPadding: EdgeInsets.zero,
                        title: Text(line.displayName),
                        subtitle: Text(
                          '${_formatVnd(line.unitPriceMinor, line.currency)} × ${line.quantity}',
                        ),
                        trailing: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            IconButton(
                              onPressed: () => notifier.updateQuantity(
                                line.lineKey,
                                line.quantity - 1,
                              ),
                              icon: const Icon(Icons.remove_circle_outline),
                            ),
                            Text('${line.quantity}'),
                            IconButton(
                              onPressed: () => notifier.updateQuantity(
                                line.lineKey,
                                line.quantity + 1,
                              ),
                              icon: const Icon(Icons.add_circle_outline),
                            ),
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
                              isDense: true,
                              labelText: 'Mã giảm giá (Voucher)',
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        OutlinedButton(
                          onPressed: cart.validatingVoucher
                              ? null
                              : () =>
                                    notifier.applyVoucher(_voucherCtrl.text),
                          child: const Text('Áp mã'),
                        ),
                      ],
                    ),
                    if (cart.voucherMessage != null)
                      Padding(
                        padding: const EdgeInsets.only(top: 6),
                        child: Text(
                          cart.voucherMessage!,
                          style: TextStyle(
                            fontSize: 12,
                            color: cart.discountMinor > 0
                                ? const Color(0xFF16A34A)
                                : Theme.of(context).colorScheme.error,
                          ),
                        ),
                      ),
                    const SizedBox(height: 10),
                    Text(
                      'Tạm tính: ${_formatVnd(cart.subtotalMinor, cart.currency)}'
                      '${cart.effectiveDiscountMinor > 0 ? '  |  Giảm giá: -${_formatVnd(cart.effectiveDiscountMinor, cart.currency)}' : ''}',
                    ),
                    Text(
                      'Tổng thanh toán: ${_formatVnd(cart.totalMinor, cart.currency)}',
                      style: TextStyle(
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                        color: widget.theme.primary,
                      ),
                    ),
                    const Divider(height: 22),
                    Row(
                      children: [
                        Expanded(
                          child: TextField(
                            controller: _nameCtrl,
                            decoration: const InputDecoration(
                              labelText: 'Họ và tên người nhận *',
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: TextField(
                            controller: _phoneCtrl,
                            decoration: const InputDecoration(
                              labelText: 'Số điện thoại *',
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _emailCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Email nhận hóa đơn',
                      ),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _addressCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Địa chỉ giao hàng',
                      ),
                    ),
                    const SizedBox(height: 10),
                    TextField(
                      controller: _notesCtrl,
                      decoration: const InputDecoration(
                        labelText: 'Ghi chú đơn hàng',
                      ),
                    ),
                  ],
                ),
              ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Đóng'),
        ),
        if (_completedOrder == null && cart.lines.isNotEmpty)
          FilledButton.icon(
            style: FilledButton.styleFrom(
              backgroundColor: widget.theme.primary,
              foregroundColor: Colors.white,
            ),
            onPressed: cart.submittingOrder ? null : _submitCheckout,
            icon: const Icon(Icons.check_circle_outline, size: 18),
            label: const Text('Xác nhận Đặt hàng'),
          ),
      ],
    );
  }
}
