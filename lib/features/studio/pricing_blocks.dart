import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import '../business_modules/business_models.dart';
import '../business_modules/business_providers.dart';
import 'block_types.dart';
import 'responsive_block.dart';

abstract final class PricingBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'pricing_card': _definition(
      type: 'pricing_card',
      label: 'Pricing Card',
      icon: Icons.sell_outlined,
      mode: 'card',
    ),
    'pricing_comparison': _definition(
      type: 'pricing_comparison',
      label: 'Bảng so sánh',
      icon: Icons.table_chart_outlined,
      mode: 'comparison',
    ),
    'service_packages': _definition(
      type: 'service_packages',
      label: 'Gói dịch vụ',
      icon: Icons.card_membership_outlined,
      mode: 'packages',
    ),
    'pricing_promotion': _definition(
      type: 'pricing_promotion',
      label: 'Giá khuyến mãi',
      icon: Icons.local_offer_outlined,
      mode: 'promotion',
    ),
    'pricing_columns': _definition(
      type: 'pricing_columns',
      label: 'Bảng giá nhiều cột',
      icon: Icons.view_column_outlined,
      mode: 'columns',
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
    category: '05 · Bảng giá',
    icon: icon,
    defaultProps: {
      'title': label,
      'description': '',
      'planName': '',
      'price': '',
      'oldPrice': '',
      'period': '',
      'features': '',
      'plans': '',
      'featureRows': '',
      'buttonLabel': '',
      'currency': 'VND',
      'columns': 3,
      'featured': false,
      'promotionLabel': '',
    },
    defaultStyle: const BlockStyle(
      backgroundColor: '#0D2030',
      foregroundColor: '#EAF4F7',
      borderColor: '#244253',
      borderWidth: 1,
      borderRadius: 16,
      padding: BlockSpacing(top: 28, right: 24, bottom: 28, left: 24),
    ),
    defaultResponsive: const ResponsiveStyle(
      tablet: BlockStyle(
        fontSize: 22,
        padding: BlockSpacing(top: 22, right: 18, bottom: 22, left: 18),
      ),
      mobile: BlockStyle(
        fontSize: 19,
        padding: BlockSpacing(top: 16, right: 12, bottom: 16, left: 12),
      ),
    ),
    propertySchema: const [
      BlockProperty(key: 'title', label: 'Tiêu đề', kind: PropertyKind.text),
      BlockProperty(
        key: 'description',
        label: 'Mô tả',
        kind: PropertyKind.multiline,
      ),
      BlockProperty(key: 'planName', label: 'Tên gói', kind: PropertyKind.text),
      BlockProperty(
        key: 'price',
        label: 'Giá hiện tại',
        kind: PropertyKind.text,
      ),
      BlockProperty(key: 'oldPrice', label: 'Giá cũ', kind: PropertyKind.text),
      BlockProperty(
        key: 'period',
        label: 'Chu kỳ thanh toán',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'features',
        label: 'Quyền lợi (mỗi dòng một mục)',
        kind: PropertyKind.multiline,
      ),
      BlockProperty(
        key: 'plans',
        label:
            'Các gói thủ công (trống = tự động lấy Gói dịch vụ thật từ Cửa hàng)',
        kind: PropertyKind.multiline,
      ),
      BlockProperty(
        key: 'featureRows',
        label: 'Hàng so sánh (tính năng | giá trị từng gói)',
        kind: PropertyKind.multiline,
      ),
      BlockProperty(
        key: 'promotionLabel',
        label: 'Nhãn ưu đãi',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'buttonLabel',
        label: 'Nhãn nút',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'featured',
        label: 'Đánh dấu gói nổi bật',
        kind: PropertyKind.toggle,
        defaultValue: false,
      ),
      BlockProperty(
        key: 'currency',
        label: 'Mã tiền tệ',
        kind: PropertyKind.choice,
        choices: ['VND', 'USD'],
        defaultValue: 'VND',
      ),
      BlockProperty(
        key: 'columns',
        label: 'Số cột Desktop',
        kind: PropertyKind.number,
        min: 1,
        max: 5,
        defaultValue: 3,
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
        defaultValue: 16,
      ),
      BlockProperty(
        key: 'padding',
        label: 'Khoảng cách',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 80,
        defaultValue: 28,
      ),
    ],
    builder: (node, context) => PricingBlock(node: node, mode: mode),
  );
}

class PricingBlock extends StatelessWidget {
  const PricingBlock({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context) => ResponsiveBlock(
    node: node,
    builder: (context, node, width) {
      final title = node.props['title']?.toString() ?? '';
      final description = node.props['description']?.toString() ?? '';
      return Container(
        width: double.infinity,
        padding: blockPadding(node, fallback: 24),
        decoration: BoxDecoration(
          color: blockColor(
            node.style.backgroundColor,
            const Color(0xFF0D2030),
          ),
          borderRadius: BorderRadius.circular(node.style.borderRadius ?? 16),
          border: Border.all(
            color: blockColor(
              node.style.borderColor,
              Theme.of(context).dividerColor,
            ),
            width: node.style.borderWidth ?? 1,
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (title.isNotEmpty)
              Text(
                title,
                style: TextStyle(
                  color: blockColor(
                    node.style.foregroundColor,
                    Theme.of(context).colorScheme.onSurface,
                  ),
                  fontSize: node.style.fontSize ?? 26,
                  fontWeight: FontWeight.w700,
                ),
              ),
            if (description.isNotEmpty) ...[
              const SizedBox(height: 7),
              Text(description),
            ],
            if (title.isNotEmpty || description.isNotEmpty)
              const SizedBox(height: 18),
            switch (mode) {
              'card' => _SinglePricingCard(node: node),
              'promotion' => _PromotionCard(node: node),
              'comparison' => _ComparisonTable(node: node),
              _ => _PricingPlanGrid(node: node, width: width),
            },
          ],
        ),
      );
    },
  );
}

class _SinglePricingCard extends StatelessWidget {
  const _SinglePricingCard({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context) {
    final name = node.props['planName']?.toString() ?? '';
    final price = node.props['price']?.toString() ?? '';
    final period = node.props['period']?.toString() ?? '';
    final features = _lines(node.props['features']?.toString() ?? '');
    if (name.isEmpty && price.isEmpty && features.isEmpty) {
      return const EmptyStateView(
        title: 'Hoàn thiện thẻ giá',
        description: 'Nhập tên gói, giá và quyền lợi trong Properties.',
        icon: Icons.sell_outlined,
      );
    }
    return _PlanCard(
      node: node,
      name: name,
      price: price,
      period: period,
      description: '',
      features: features,
      featured: node.props['featured'] == true,
      buttonLabel: node.props['buttonLabel']?.toString() ?? '',
      onSelect: null,
    );
  }
}

class _PromotionCard extends StatelessWidget {
  const _PromotionCard({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context) {
    final price = node.props['price']?.toString() ?? '';
    final oldPrice = node.props['oldPrice']?.toString() ?? '';
    final label = node.props['promotionLabel']?.toString() ?? '';
    if (price.isEmpty && oldPrice.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa có giá ưu đãi',
        description: 'Nhập giá hiện tại và giá gốc trong Properties.',
        icon: Icons.local_offer_outlined,
      );
    }
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (label.isNotEmpty)
              Chip(
                avatar: const Icon(Icons.local_fire_department_outlined),
                label: Text(label),
              ),
            Text(
              price,
              style: Theme.of(
                context,
              ).textTheme.headlineMedium?.copyWith(fontWeight: FontWeight.w700),
            ),
            if (oldPrice.isNotEmpty)
              Text(
                oldPrice,
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                  decoration: TextDecoration.lineThrough,
                  color: Theme.of(context).colorScheme.outline,
                ),
              ),
            if ((node.props['period']?.toString() ?? '').isNotEmpty)
              Text(node.props['period'].toString()),
          ],
        ),
      ),
    );
  }
}

class _PricingPlanGrid extends ConsumerWidget {
  const _PricingPlanGrid({required this.node, required this.width});

  final BlockNode node;
  final double width;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final manualPlans = _plans(node.props['plans']?.toString() ?? '');
    final requested = ((node.props['columns'] as num?) ?? 3).round();
    final columns = width < 560
        ? 1
        : width < 900
        ? 2
        : requested.clamp(1, 5);

    if (manualPlans.isNotEmpty) {
      return GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        itemCount: manualPlans.length,
        gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: columns,
          crossAxisSpacing: 14,
          mainAxisSpacing: 14,
          mainAxisExtent: 390,
        ),
        itemBuilder: (context, index) {
          final plan = manualPlans[index];
          return _PlanCard(
            node: node,
            name: plan.$1,
            price: plan.$2,
            period: plan.$3,
            description: plan.$4,
            features: plan.$5,
            featured: false,
            buttonLabel: node.props['buttonLabel']?.toString() ?? '',
            onSelect: null,
          );
        },
      );
    }

    const filter = (categoryId: '', status: 'active', query: '');
    final productsAsync = ref.watch(shopProductsProvider(filter));
    return productsAsync.when(
      loading: () => const Center(
        child: Padding(
          padding: EdgeInsets.all(24),
          child: CircularProgressIndicator(),
        ),
      ),
      error: (err, _) => Column(
        children: [
          Text(
            'Không tải được gói dịch vụ: ${apiErrorMessage(err)}',
            style: TextStyle(color: Theme.of(context).colorScheme.error),
          ),
          TextButton.icon(
            onPressed: () => ref.invalidate(shopProductsProvider(filter)),
            icon: const Icon(Icons.refresh),
            label: const Text('Thử lại'),
          ),
        ],
      ),
      data: (products) {
        final liveCards =
            <({
              String productId,
              String? packageId,
              String name,
              String price,
              String period,
              String description,
              List<String> features,
              bool featured,
            })>[];

        for (final p in products) {
          if (p.packages.isNotEmpty) {
            for (final pkg in p.packages) {
              liveCards.add((
                productId: p.id,
                packageId: pkg.id,
                name: '${p.name} • ${pkg.name}',
                price: formatMoney(pkg.priceMinor, currency: pkg.currency),
                period: pkg.period,
                description: pkg.description.isNotEmpty
                    ? pkg.description
                    : p.description,
                features: pkg.features,
                featured: pkg.isPopular || p.isFeatured,
              ));
            }
          } else if (p.itemKind == 'service_package') {
            liveCards.add((
              productId: p.id,
              packageId: null,
              name: p.name,
              price: formatMoney(p.priceMinor, currency: p.currency),
              period: '',
              description: p.description,
              features: const <String>[],
              featured: p.isFeatured,
            ));
          }
        }

        if (liveCards.isEmpty) {
          return const EmptyStateView(
            title: 'Chưa có gói dịch vụ nào',
            description:
                'Thêm Gói dịch vụ trong mục Cửa hàng & Đơn hàng hoặc nhập thủ công trong Properties.',
            icon: Icons.card_membership_outlined,
          );
        }

        final btnLabel =
            (node.props['buttonLabel']?.toString().trim().isNotEmpty ?? false)
            ? node.props['buttonLabel'].toString().trim()
            : 'Chọn gói này';

        return GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: liveCards.length,
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: columns,
            crossAxisSpacing: 14,
            mainAxisSpacing: 14,
            mainAxisExtent: 390,
          ),
          itemBuilder: (context, index) {
            final item = liveCards[index];
            return _PlanCard(
              node: node,
              name: item.name,
              price: item.price,
              period: item.period,
              description: item.description,
              features: item.features,
              featured: item.featured,
              buttonLabel: btnLabel,
              onSelect: () async {
                try {
                  await ref
                      .read(businessActionsProvider)
                      .addToCart(
                        productId: item.productId,
                        packageId: item.packageId,
                      );
                  if (context.mounted) {
                    AppToast.show(
                      context,
                      'Đã thêm "${item.name}" vào giỏ hàng.',
                    );
                  }
                } catch (err) {
                  if (context.mounted) {
                    AppToast.show(context, apiErrorMessage(err), error: true);
                  }
                }
              },
            );
          },
        );
      },
    );
  }
}

class _PlanCard extends StatelessWidget {
  const _PlanCard({
    required this.node,
    required this.name,
    required this.price,
    required this.period,
    required this.description,
    required this.features,
    required this.featured,
    required this.buttonLabel,
    required this.onSelect,
  });

  final BlockNode node;
  final String name;
  final String price;
  final String period;
  final String description;
  final List<String> features;
  final bool featured;
  final String buttonLabel;
  final VoidCallback? onSelect;

  @override
  Widget build(BuildContext context) => Card(
    clipBehavior: Clip.antiAlias,
    child: Container(
      decoration: BoxDecoration(
        border: featured
            ? Border.all(color: Theme.of(context).colorScheme.primary, width: 2)
            : null,
      ),
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (featured)
            const Chip(
              label: Text('Nổi bật'),
              visualDensity: VisualDensity.compact,
            ),
          Text(
            name,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: Theme.of(context).textTheme.titleLarge,
          ),
          if (price.isNotEmpty)
            Text(
              price,
              style: Theme.of(
                context,
              ).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w700),
            ),
          if (period.isNotEmpty) Text(period),
          if (description.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(description, maxLines: 2, overflow: TextOverflow.ellipsis),
          ],
          const Divider(height: 24),
          Expanded(
            child: features.isEmpty
                ? const EmptyStateView(
                    title: 'Gói tiêu chuẩn',
                    icon: Icons.verified_outlined,
                  )
                : ListView(
                    children: features
                        .map(
                          (feature) => Padding(
                            padding: const EdgeInsets.symmetric(vertical: 5),
                            child: Row(
                              children: [
                                const Icon(Icons.check, size: 17),
                                const SizedBox(width: 8),
                                Expanded(child: Text(feature)),
                              ],
                            ),
                          ),
                        )
                        .toList(growable: false),
                  ),
          ),
          if (buttonLabel.isNotEmpty)
            SizedBox(
              width: double.infinity,
              child: featured
                  ? FilledButton(onPressed: onSelect, child: Text(buttonLabel))
                  : OutlinedButton(
                      onPressed: onSelect,
                      child: Text(buttonLabel),
                    ),
            ),
        ],
      ),
    ),
  );
}

class _ComparisonTable extends StatelessWidget {
  const _ComparisonTable({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context) {
    final rows = _lines(node.props['featureRows']?.toString() ?? '')
        .map((line) => line.split('|').map((value) => value.trim()).toList())
        .where((parts) => parts.first.isNotEmpty)
        .toList(growable: false);
    final plans = _lines(node.props['plans']?.toString() ?? '')
        .map((line) => line.split('|').first.trim())
        .where((name) => name.isNotEmpty)
        .toList(growable: false);
    if (rows.isEmpty || plans.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa có dữ liệu so sánh',
        description: 'Nhập các gói và hàng so sánh trong Properties.',
        icon: Icons.table_chart_outlined,
      );
    }
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: DataTable(
        columns: [
          const DataColumn(label: Text('Tính năng')),
          ...plans.map((plan) => DataColumn(label: Text(plan))),
        ],
        rows: rows
            .map((parts) {
              return DataRow(
                cells: [
                  DataCell(Text(parts.first)),
                  for (var index = 0; index < plans.length; index++)
                    DataCell(
                      index + 1 < parts.length
                          ? Text(parts[index + 1])
                          : const Icon(Icons.remove, size: 16),
                    ),
                ],
              );
            })
            .toList(growable: false),
      ),
    );
  }
}

List<String> _lines(String value) => value
    .split('\n')
    .map((line) => line.trim())
    .where((line) => line.isNotEmpty)
    .toList(growable: false);

List<(String, String, String, String, List<String>)> _plans(String value) =>
    _lines(value)
        .map((line) => line.split('|').map((part) => part.trim()).toList())
        .map(
          (parts) => (
            parts.isNotEmpty ? parts[0] : '',
            parts.length > 1 ? parts[1] : '',
            parts.length > 2 ? parts[2] : '',
            parts.length > 3 ? parts[3] : '',
            parts.length > 4 ? parts.skip(4).toList() : <String>[],
          ),
        )
        .toList(growable: false);
