import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../shared/widgets/app_components.dart';
import 'block_types.dart';
import 'media_asset_image.dart';
import 'responsive_block.dart';

abstract final class HighlightBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'feature_icons': _definition(
      type: 'feature_icons',
      label: 'Icon Features',
      icon: Icons.auto_awesome_outlined,
      mode: 'features',
    ),
    'business_intro': _definition(
      type: 'business_intro',
      label: 'Giới thiệu',
      icon: Icons.info_outline,
      mode: 'intro',
    ),
    'business_statistics': _definition(
      type: 'business_statistics',
      label: 'Thống kê',
      icon: Icons.query_stats_outlined,
      mode: 'statistics',
    ),
    'business_reasons': _definition(
      type: 'business_reasons',
      label: 'Lý do chọn',
      icon: Icons.thumb_up_alt_outlined,
      mode: 'reasons',
    ),
    'business_achievements': _definition(
      type: 'business_achievements',
      label: 'Thành tựu',
      icon: Icons.workspace_premium_outlined,
      mode: 'achievements',
    ),
    'business_reviews': _definition(
      type: 'business_reviews',
      label: 'Đánh giá',
      icon: Icons.rate_review_outlined,
      mode: 'reviews',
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
    category: '04 · Điểm nhấn',
    icon: icon,
    defaultProps: {
      'title': label,
      'description': '',
      'entries': '',
      'imageId': '',
      'limit': 6,
      'columns': 3,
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
        padding: BlockSpacing(top: 24, right: 20, bottom: 24, left: 20),
      ),
      mobile: BlockStyle(
        fontSize: 19,
        padding: BlockSpacing(top: 18, right: 14, bottom: 18, left: 14),
      ),
    ),
    propertySchema: [
      BlockProperty(
        key: 'title',
        label: 'Tiêu đề',
        kind: PropertyKind.text,
        defaultValue: label,
      ),
      const BlockProperty(
        key: 'description',
        label: 'Mô tả',
        kind: PropertyKind.multiline,
        defaultValue: '',
      ),
      if (mode == 'intro')
        const BlockProperty(
          key: 'imageId',
          label: 'Ảnh từ Media Library',
          kind: PropertyKind.image,
        ),
      if (mode != 'reviews')
        const BlockProperty(
          key: 'entries',
          label: 'Nội dung (mỗi dòng: nhãn | mô tả | giá trị)',
          kind: PropertyKind.multiline,
          defaultValue: '',
        ),
      if (mode == 'reviews')
        const BlockProperty(
          key: 'limit',
          label: 'Số đánh giá cần tải',
          kind: PropertyKind.number,
          min: 1,
          max: 20,
          defaultValue: 6,
        ),
      const BlockProperty(
        key: 'columns',
        label: 'Số cột Desktop',
        kind: PropertyKind.number,
        min: 1,
        max: 4,
        defaultValue: 3,
      ),
      const BlockProperty(
        key: 'backgroundColor',
        label: 'Màu nền',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#0D2030',
      ),
      const BlockProperty(
        key: 'foregroundColor',
        label: 'Màu chữ',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#EAF4F7',
      ),
      const BlockProperty(
        key: 'borderRadius',
        label: 'Bo góc',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 48,
        defaultValue: 16,
      ),
      const BlockProperty(
        key: 'padding',
        label: 'Khoảng cách',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 80,
        defaultValue: 28,
      ),
    ],
    builder: (node, context) => HighlightBlock(node: node, mode: mode),
  );
}

typedef ReviewQuery = ({int limit});

final businessReviewsProvider =
    FutureProvider.family<List<Map<String, dynamic>>, ReviewQuery>((
      ref,
      query,
    ) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/reviews',
            queryParameters: {'limit': query.limit},
          );
      final raw = response.data?['reviews'];
      if (raw is! List) return const [];
      return raw
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .toList(growable: false);
    });

class HighlightBlock extends ConsumerWidget {
  const HighlightBlock({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context, WidgetRef ref) => ResponsiveBlock(
    node: node,
    builder: (context, node, width) {
      final title = node.props['title']?.toString() ?? '';
      final description = node.props['description']?.toString() ?? '';
      final shell = _HighlightShell(
        node: node,
        title: title,
        description: description,
        child: switch (mode) {
          'intro' => _IntroContent(node: node),
          'reviews' => _ReviewContent(node: node),
          _ => _EntryGrid(node: node, mode: mode, width: width),
        },
      );
      return shell;
    },
  );
}

class _HighlightShell extends StatelessWidget {
  const _HighlightShell({
    required this.node,
    required this.title,
    required this.description,
    required this.child,
  });

  final BlockNode node;
  final String title;
  final String description;
  final Widget child;

  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    padding: blockPadding(node, fallback: 24),
    decoration: BoxDecoration(
      color: blockColor(node.style.backgroundColor, const Color(0xFF0D2030)),
      borderRadius: BorderRadius.circular(node.style.borderRadius ?? 16),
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
            const SizedBox(height: 8),
            Text(description),
          ],
          if (title.isNotEmpty || description.isNotEmpty)
            const SizedBox(height: 18),
          child,
        ],
      ),
    ),
  );
}

class _IntroContent extends StatelessWidget {
  const _IntroContent({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context) {
    final text = node.props['entries']?.toString().trim() ?? '';
    final imageId = node.props['imageId']?.toString() ?? '';
    if (text.isEmpty && imageId.isEmpty) {
      return const EmptyStateView(
        title: 'Thêm nội dung giới thiệu',
        description:
            'Nhập nội dung hoặc chọn ảnh Media Library trong Properties.',
        icon: Icons.info_outline,
      );
    }
    return LayoutBuilder(
      builder: (context, constraints) {
        final image = imageId.isEmpty
            ? const SizedBox.shrink()
            : ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: MediaAssetImage(
                  mediaId: imageId,
                  height: constraints.maxWidth < 640 ? 220 : 300,
                  width: double.infinity,
                ),
              );
        final copy = text.isEmpty
            ? const SizedBox.shrink()
            : Text(text, style: Theme.of(context).textTheme.bodyLarge);
        if (constraints.maxWidth < 640) {
          return Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              if (imageId.isNotEmpty) image,
              if (text.isNotEmpty) ...[
                if (imageId.isNotEmpty) const SizedBox(height: 16),
                copy,
              ],
            ],
          );
        }
        return Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            if (imageId.isNotEmpty) Expanded(child: image),
            if (imageId.isNotEmpty && text.isNotEmpty)
              const SizedBox(width: 24),
            if (text.isNotEmpty) Expanded(child: copy),
          ],
        );
      },
    );
  }
}

class _EntryGrid extends StatelessWidget {
  const _EntryGrid({
    required this.node,
    required this.mode,
    required this.width,
  });

  final BlockNode node;
  final String mode;
  final double width;

  @override
  Widget build(BuildContext context) {
    final entries = _parseEntries(node.props['entries']?.toString() ?? '');
    if (entries.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa có nội dung',
        description: 'Nhập từng mục trong Properties, mỗi mục trên một dòng.',
        icon: Icons.add_circle_outline,
      );
    }
    final requested = ((node.props['columns'] as num?) ?? 3).round();
    final columns = width < 560
        ? 1
        : width < 900
        ? 2
        : requested.clamp(1, 4);
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: entries.length,
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: columns,
        crossAxisSpacing: 14,
        mainAxisSpacing: 14,
        mainAxisExtent: mode == 'statistics' ? 120 : 150,
      ),
      itemBuilder: (context, index) {
        final entry = entries[index];
        return _HighlightEntryCard(
          mode: mode,
          title: entry.$1,
          description: entry.$2,
          value: entry.$3,
          color: blockColor(
            node.style.foregroundColor,
            Theme.of(context).colorScheme.onSurface,
          ),
        );
      },
    );
  }
}

class _HighlightEntryCard extends StatelessWidget {
  const _HighlightEntryCard({
    required this.mode,
    required this.title,
    required this.description,
    required this.value,
    required this.color,
  });

  final String mode;
  final String title;
  final String description;
  final String value;
  final Color color;

  @override
  Widget build(BuildContext context) {
    final icon = _iconFor(value);
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: mode == 'statistics'
            ? Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    value,
                    style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                      color: color,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const Spacer(),
                  Text(title),
                ],
              )
            : Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (mode == 'features' || mode == 'reasons')
                    Icon(icon, color: color, size: 24),
                  if (mode == 'features' || mode == 'reasons')
                    const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          title,
                          style: const TextStyle(fontWeight: FontWeight.w700),
                        ),
                        if (description.isNotEmpty) ...[
                          const SizedBox(height: 6),
                          Text(description),
                        ],
                        if (mode == 'achievements' && value.isNotEmpty) ...[
                          const SizedBox(height: 6),
                          Text(
                            value,
                            style: Theme.of(context).textTheme.labelMedium,
                          ),
                        ],
                      ],
                    ),
                  ),
                ],
              ),
      ),
    );
  }
}

class _ReviewContent extends ConsumerWidget {
  const _ReviewContent({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final query = (limit: ((node.props['limit'] as num?) ?? 6).round());
    final reviews = ref.watch(businessReviewsProvider(query));
    return reviews.when(
      loading: () => const Center(
        child: Padding(
          padding: EdgeInsets.all(24),
          child: CircularProgressIndicator(),
        ),
      ),
      error: (error, stackTrace) => Column(
        children: [
          Text(
            'Không tải được đánh giá: $error',
            style: TextStyle(color: Theme.of(context).colorScheme.error),
          ),
          TextButton.icon(
            onPressed: () => ref.invalidate(businessReviewsProvider(query)),
            icon: const Icon(Icons.refresh),
            label: const Text('Thử lại'),
          ),
        ],
      ),
      data: (items) => items.isEmpty
          ? const EmptyStateView(
              title: 'Chưa có đánh giá',
              description: 'Đánh giá sẽ xuất hiện tại đây khi có dữ liệu.',
              icon: Icons.rate_review_outlined,
            )
          : Column(
              children: items
                  .map((review) {
                    final name =
                        review['customerName']?.toString() ??
                        review['customer_name']?.toString() ??
                        '';
                    final message =
                        review['message']?.toString() ??
                        review['content']?.toString() ??
                        '';
                    final rating = (review['rating'] as num?)?.round() ?? 0;
                    return ListTile(
                      leading: CircleAvatar(
                        child: Text(name.isEmpty ? '•' : name[0].toUpperCase()),
                      ),
                      title: Text(name),
                      subtitle: Text(message),
                      trailing: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: List.generate(
                          rating.clamp(0, 5),
                          (_) => const Icon(
                            Icons.star,
                            size: 15,
                            color: Colors.amber,
                          ),
                        ),
                      ),
                    );
                  })
                  .toList(growable: false),
            ),
    );
  }
}

List<(String, String, String)> _parseEntries(String source) => source
    .split('\n')
    .map((line) => line.split('|').map((part) => part.trim()).toList())
    .where((parts) => parts.any((part) => part.isNotEmpty))
    .map(
      (parts) => (
        parts.isNotEmpty ? parts[0] : '',
        parts.length > 1 ? parts[1] : '',
        parts.length > 2 ? parts[2] : '',
      ),
    )
    .toList(growable: false);

IconData _iconFor(String name) => switch (name.toLowerCase()) {
  'star' => Icons.star_outline,
  'clock' => Icons.schedule_outlined,
  'shield' => Icons.verified_user_outlined,
  'heart' => Icons.favorite_border,
  'leaf' => Icons.eco_outlined,
  'people' => Icons.groups_outlined,
  'check' => Icons.check_circle_outline,
  _ => Icons.auto_awesome_outlined,
};
