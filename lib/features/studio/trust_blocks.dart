import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../shared/widgets/app_components.dart';
import 'block_types.dart';
import 'highlight_blocks.dart';
import 'media_asset_image.dart';
import 'responsive_block.dart';

abstract final class TrustBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'trust_reviews': _definition(
      type: 'trust_reviews',
      label: 'Đánh giá khách hàng',
      icon: Icons.star_outline,
      mode: 'reviews',
    ),
    'trust_partner_logos': _definition(
      type: 'trust_partner_logos',
      label: 'Logo đối tác',
      icon: Icons.handshake_outlined,
      mode: 'logos',
    ),
    'trust_certificates': _definition(
      type: 'trust_certificates',
      label: 'Chứng nhận',
      icon: Icons.verified_outlined,
      mode: 'certificates',
    ),
    'trust_faq': _definition(
      type: 'trust_faq',
      label: 'FAQ Accordion',
      icon: Icons.question_answer_outlined,
      mode: 'faq',
    ),
    'trust_testimonials': _definition(
      type: 'trust_testimonials',
      label: 'Testimonials',
      icon: Icons.record_voice_over_outlined,
      mode: 'testimonials',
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
    category: '07 · Uy tín & FAQ',
    icon: icon,
    defaultProps: {
      'title': label,
      'description': '',
      'entries': '',
      'imageIds': '',
      'limit': 6,
    },
    defaultStyle: const BlockStyle(
      backgroundColor: '#0D2030',
      foregroundColor: '#EAF4F7',
      borderColor: '#244253',
      borderWidth: 1,
      borderRadius: 16,
      padding: BlockSpacing(top: 26, right: 24, bottom: 26, left: 24),
    ),
    defaultResponsive: const ResponsiveStyle(
      tablet: BlockStyle(
        fontSize: 22,
        padding: BlockSpacing(top: 20, right: 18, bottom: 20, left: 18),
      ),
      mobile: BlockStyle(
        fontSize: 19,
        padding: BlockSpacing(top: 16, right: 12, bottom: 16, left: 12),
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
      if (mode == 'faq')
        const BlockProperty(
          key: 'entries',
          label: 'Câu hỏi | Câu trả lời (mỗi dòng một mục)',
          kind: PropertyKind.multiline,
          defaultValue: '',
        ),
      if (mode == 'logos' || mode == 'certificates')
        const BlockProperty(
          key: 'imageIds',
          label: 'Ảnh từ Media Library',
          kind: PropertyKind.imageList,
          defaultValue: '',
        ),
      if (mode == 'reviews' || mode == 'testimonials')
        const BlockProperty(
          key: 'limit',
          label: 'Số mục cần tải',
          kind: PropertyKind.number,
          min: 1,
          max: 20,
          defaultValue: 6,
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
        defaultValue: 26,
      ),
    ],
    builder: (node, context) => TrustBlock(node: node, mode: mode),
  );
}

typedef TrustQuery = ({String resource, int limit});

final trustDataProvider =
    FutureProvider.family<List<Map<String, dynamic>>, TrustQuery>((
      ref,
      query,
    ) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/${query.resource}',
            queryParameters: {'limit': query.limit},
          );
      final raw = response.data?[query.resource];
      if (raw is! List) return const [];
      return raw
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .toList(growable: false);
    });

class TrustBlock extends ConsumerWidget {
  const TrustBlock({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context, WidgetRef ref) => ResponsiveBlock(
    node: node,
    builder: (context, node, width) {
      final title = node.props['title']?.toString() ?? '';
      final child = switch (mode) {
        'faq' => _FaqItems(node: node),
        'logos' || 'certificates' => _MediaTrustItems(
          node: node,
          mode: mode,
          width: width,
        ),
        'reviews' => _ReviewTrustItems(node: node),
        'testimonials' => _RemoteTrustItems(
          node: node,
          resource: 'testimonials',
        ),
        _ => const SizedBox.shrink(),
      };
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
                    fontSize: node.style.fontSize ?? 25,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              if ((node.props['description']?.toString() ?? '').isNotEmpty) ...[
                const SizedBox(height: 6),
                Text(node.props['description'].toString()),
              ],
              if (title.isNotEmpty) const SizedBox(height: 16),
              child,
            ],
          ),
        ),
      );
    },
  );
}

class _FaqItems extends StatelessWidget {
  const _FaqItems({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context) {
    final entries = (node.props['entries']?.toString() ?? '')
        .split('\n')
        .map((line) => line.split('|').map((value) => value.trim()).toList())
        .where((parts) => parts.first.isNotEmpty)
        .toList(growable: false);
    if (entries.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa có câu hỏi thường gặp',
        description: 'Nhập câu hỏi và câu trả lời trong Properties.',
        icon: Icons.question_answer_outlined,
      );
    }
    return Column(
      children: [
        for (final entry in entries)
          ExpansionTile(
            tilePadding: EdgeInsets.zero,
            title: Text(entry.first),
            childrenPadding: const EdgeInsets.only(bottom: 12),
            children: [
              Align(
                alignment: Alignment.centerLeft,
                child: Text(entry.length > 1 ? entry[1] : ''),
              ),
            ],
          ),
      ],
    );
  }
}

class _MediaTrustItems extends StatelessWidget {
  const _MediaTrustItems({
    required this.node,
    required this.mode,
    required this.width,
  });

  final BlockNode node;
  final String mode;
  final double width;

  @override
  Widget build(BuildContext context) {
    final ids = (node.props['imageIds']?.toString() ?? '')
        .split(RegExp(r'[,\n]'))
        .map((value) => value.trim())
        .where((value) => value.isNotEmpty)
        .toList(growable: false);
    if (ids.isEmpty) {
      return EmptyStateView(
        title: mode == 'logos'
            ? 'Chưa chọn logo đối tác'
            : 'Chưa chọn chứng nhận',
        description: 'Chọn ảnh trong Media Library bằng Properties.',
        icon: mode == 'logos'
            ? Icons.handshake_outlined
            : Icons.verified_outlined,
      );
    }
    final columns = width < 560
        ? 2
        : width < 900
        ? 3
        : 5;
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: ids.length,
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: columns,
        crossAxisSpacing: 12,
        mainAxisSpacing: 12,
        childAspectRatio: mode == 'logos' ? 1.8 : 1.25,
      ),
      itemBuilder: (context, index) => Card(
        child: Padding(
          padding: const EdgeInsets.all(10),
          child: MediaAssetImage(
            mediaId: ids[index],
            fit: mode == 'logos' ? BoxFit.contain : BoxFit.cover,
            width: double.infinity,
            height: 130,
          ),
        ),
      ),
    );
  }
}

class _ReviewTrustItems extends ConsumerWidget {
  const _ReviewTrustItems({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final query = (limit: ((node.props['limit'] as num?) ?? 6).round());
    final reviews = ref.watch(businessReviewsProvider(query));
    return reviews.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => _TrustError(
        error: error,
        onRetry: () => ref.invalidate(businessReviewsProvider(query)),
      ),
      data: (items) => items.isEmpty
          ? const EmptyStateView(
              title: 'Chưa có đánh giá',
              icon: Icons.rate_review_outlined,
            )
          : _ReviewTiles(items: items),
    );
  }
}

class _RemoteTrustItems extends ConsumerWidget {
  const _RemoteTrustItems({required this.node, required this.resource});

  final BlockNode node;
  final String resource;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final query = (
      resource: resource,
      limit: ((node.props['limit'] as num?) ?? 6).round(),
    );
    final value = ref.watch(trustDataProvider(query));
    return value.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => _TrustError(
        error: error,
        onRetry: () => ref.invalidate(trustDataProvider(query)),
      ),
      data: (items) => items.isEmpty
          ? const EmptyStateView(
              title: 'Chưa có lời chứng thực',
              icon: Icons.record_voice_over_outlined,
            )
          : _ReviewTiles(items: items),
    );
  }
}

class _ReviewTiles extends StatelessWidget {
  const _ReviewTiles({required this.items});

  final List<Map<String, dynamic>> items;

  @override
  Widget build(BuildContext context) => Column(
    children: items
        .map((item) {
          final author =
              item['customerName']?.toString() ??
              item['customer_name']?.toString() ??
              item['author']?.toString() ??
              '';
          final text =
              item['message']?.toString() ?? item['content']?.toString() ?? '';
          final rating = (item['rating'] as num?)?.round() ?? 0;
          return Card(
            child: ListTile(
              leading: const Icon(Icons.format_quote_outlined),
              title: Text(text),
              subtitle: Text(author),
              trailing: rating > 0 ? Text('★ ${rating.clamp(1, 5)}') : null,
            ),
          );
        })
        .toList(growable: false),
  );
}

class _TrustError extends StatelessWidget {
  const _TrustError({required this.error, required this.onRetry});

  final Object error;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      Text(
        'Không tải được dữ liệu: $error',
        style: TextStyle(color: Theme.of(context).colorScheme.error),
      ),
      TextButton.icon(
        onPressed: onRetry,
        icon: const Icon(Icons.refresh),
        label: const Text('Thử lại'),
      ),
    ],
  );
}
