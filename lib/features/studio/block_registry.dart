import 'dart:typed_data';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';

import 'banner_blocks.dart';
import 'block_types.dart';
import 'highlight_blocks.dart';
import 'image_blocks.dart';
import 'pricing_blocks.dart';
import 'navigation_blocks.dart';
import 'shop_blocks.dart';
import 'video_transition_blocks.dart';
import 'trust_blocks.dart';
import 'booking_map_blocks.dart';
import 'news_footer_blocks.dart';

export 'block_types.dart';

abstract final class BlockRegistry {
  static final Map<String, BlockDefinition> definitions = {
    ...NavigationBlockDefinitions.all,
    ...BannerBlockDefinitions.all,
    ...ShopBlockDefinitions.all,
    ...HighlightBlockDefinitions.all,
    ...PricingBlockDefinitions.all,
    ...ImageBlockDefinitions.all,
    ...VideoTransitionBlockDefinitions.all,
    ...TrustBlockDefinitions.all,
    ...BookingMapBlockDefinitions.all,
    ...NewsFooterBlockDefinitions.all,
    'heading': BlockDefinition(
      type: 'heading',
      label: 'Heading',
      category: 'Nội dung',
      icon: Icons.title,
      defaultProps: const {'text': 'A clear headline for your business'},
      defaultStyle: const BlockStyle(
        fontSize: 42,
        fontFamily: 'Inter',
        foregroundColor: '#EAF4F7',
        padding: BlockSpacing(top: 20, right: 24, bottom: 20, left: 24),
      ),
      propertySchema: const [
        BlockProperty(
          key: 'text',
          label: 'Nội dung',
          kind: PropertyKind.text,
          defaultValue: 'Heading',
        ),
        BlockProperty(
          key: 'fontSize',
          label: 'Cỡ chữ',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 16,
          max: 96,
          defaultValue: 42,
        ),
        BlockProperty(
          key: 'fontFamily',
          label: 'Font',
          kind: PropertyKind.text,
          targetStyle: true,
          defaultValue: 'Inter',
        ),
        BlockProperty(
          key: 'foregroundColor',
          label: 'Màu chữ',
          kind: PropertyKind.color,
          targetStyle: true,
          defaultValue: '#EAF4F7',
        ),
        BlockProperty(
          key: 'padding',
          label: 'Padding',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 0,
          max: 120,
          defaultValue: 20,
        ),
        BlockProperty(
          key: 'margin',
          label: 'Margin',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 0,
          max: 120,
          defaultValue: 0,
        ),
      ],
      builder: (node, context) => _HeadingBlock(node: node),
    ),
    'text': BlockDefinition(
      type: 'text',
      label: 'Text',
      category: 'Nội dung',
      icon: Icons.notes_outlined,
      defaultProps: const {
        'text': 'Add helpful details about your products, services, or story.',
      },
      defaultStyle: const BlockStyle(
        fontSize: 16,
        lineHeight: 1.6,
        foregroundColor: '#C0D0D8',
        padding: BlockSpacing(top: 12, right: 24, bottom: 12, left: 24),
      ),
      propertySchema: const [
        BlockProperty(
          key: 'text',
          label: 'Nội dung',
          kind: PropertyKind.multiline,
          defaultValue: 'Your text',
        ),
        BlockProperty(
          key: 'fontSize',
          label: 'Cỡ chữ',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 10,
          max: 40,
          defaultValue: 16,
        ),
        BlockProperty(
          key: 'lineHeight',
          label: 'Chiều cao dòng',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 1,
          max: 2.5,
          defaultValue: 1.6,
        ),
        BlockProperty(
          key: 'foregroundColor',
          label: 'Màu chữ',
          kind: PropertyKind.color,
          targetStyle: true,
          defaultValue: '#C0D0D8',
        ),
        BlockProperty(
          key: 'padding',
          label: 'Padding',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 0,
          max: 120,
          defaultValue: 12,
        ),
      ],
      builder: (node, context) => _TextBlock(node: node),
    ),
    'hero_banner': BlockDefinition(
      type: 'hero_banner',
      label: 'Hero Banner',
      category: 'Banner đầu',
      icon: Icons.photo_size_select_large_outlined,
      defaultProps: const {
        'title': 'Make your next visit memorable',
        'subtitle': 'A welcoming place for good food and good company.',
        'buttonLabel': 'Explore more',
        'imageId': '',
      },
      defaultStyle: const BlockStyle(
        backgroundColor: '#103044',
        foregroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: BlockSpacing(top: 76, right: 56, bottom: 76, left: 56),
      ),
      defaultResponsive: const ResponsiveStyle(
        tablet: BlockStyle(
          fontSize: 36,
          padding: BlockSpacing(top: 48, right: 36, bottom: 48, left: 36),
        ),
        mobile: BlockStyle(
          fontSize: 28,
          padding: BlockSpacing(top: 32, right: 20, bottom: 32, left: 20),
        ),
      ),
      propertySchema: const [
        BlockProperty(
          key: 'title',
          label: 'Tiêu đề',
          kind: PropertyKind.text,
          defaultValue: 'Hero title',
        ),
        BlockProperty(
          key: 'subtitle',
          label: 'Mô tả',
          kind: PropertyKind.multiline,
          defaultValue: 'Hero description',
        ),
        BlockProperty(
          key: 'buttonLabel',
          label: 'Nhãn nút',
          kind: PropertyKind.text,
          defaultValue: 'Learn more',
        ),
        BlockProperty(
          key: 'imageId',
          label: 'Ảnh nền',
          kind: PropertyKind.image,
        ),
        BlockProperty(
          key: 'backgroundColor',
          label: 'Màu nền',
          kind: PropertyKind.color,
          targetStyle: true,
          defaultValue: '#103044',
        ),
        BlockProperty(
          key: 'foregroundColor',
          label: 'Màu chữ',
          kind: PropertyKind.color,
          targetStyle: true,
          defaultValue: '#FFFFFF',
        ),
        BlockProperty(
          key: 'borderRadius',
          label: 'Bo góc',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 0,
          max: 48,
          defaultValue: 20,
        ),
        BlockProperty(
          key: 'padding',
          label: 'Padding',
          kind: PropertyKind.number,
          targetStyle: true,
          min: 0,
          max: 160,
          defaultValue: 76,
        ),
      ],
      builder: (node, context) => _HeroBlock(node: node),
    ),
  };

  static BlockDefinition? get(String type) => definitions[type];

  static List<BlockDefinition> get all =>
      definitions.values.toList(growable: false);
}

final _mediaPreviewProvider = FutureProvider.family<Uint8List?, String>((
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

class _HeadingBlock extends StatelessWidget {
  const _HeadingBlock({required this.node});
  final BlockNode node;

  @override
  Widget build(BuildContext context) => Padding(
    padding: EdgeInsets.fromLTRB(
      node.style.padding?.left ?? 24,
      node.style.padding?.top ?? 20,
      node.style.padding?.right ?? 24,
      node.style.padding?.bottom ?? 20,
    ),
    child: Text(
      node.props['text']?.toString() ?? 'Heading',
      style: TextStyle(
        color: _color(node.style.foregroundColor, Colors.white),
        fontSize: node.style.fontSize ?? 42,
        fontFamily: node.style.fontFamily,
        fontWeight: FontWeight.w700,
        height: node.style.lineHeight ?? 1.15,
        letterSpacing: node.style.letterSpacing,
      ),
    ),
  );
}

class _TextBlock extends StatelessWidget {
  const _TextBlock({required this.node});
  final BlockNode node;

  @override
  Widget build(BuildContext context) => Padding(
    padding: EdgeInsets.fromLTRB(
      node.style.padding?.left ?? 24,
      node.style.padding?.top ?? 12,
      node.style.padding?.right ?? 24,
      node.style.padding?.bottom ?? 12,
    ),
    child: Text(
      node.props['text']?.toString() ?? '',
      style: TextStyle(
        color: _color(node.style.foregroundColor, const Color(0xFFC0D0D8)),
        fontSize: node.style.fontSize ?? 16,
        fontFamily: node.style.fontFamily,
        height: node.style.lineHeight ?? 1.6,
      ),
    ),
  );
}

class _HeroBlock extends ConsumerWidget {
  const _HeroBlock({required this.node});
  final BlockNode node;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final imageId = node.props['imageId']?.toString() ?? '';
    final image = imageId.isEmpty
        ? const AsyncData<Uint8List?>(null)
        : ref.watch(_mediaPreviewProvider(imageId));
    return ClipRRect(
      borderRadius: BorderRadius.circular(node.style.borderRadius ?? 20),
      child: Container(
        constraints: const BoxConstraints(minHeight: 250),
        width: double.infinity,
        decoration: BoxDecoration(
          color: _color(node.style.backgroundColor, const Color(0xFF103044)),
          image: image.valueOrNull == null
              ? null
              : DecorationImage(
                  image: MemoryImage(image.valueOrNull!),
                  fit: BoxFit.cover,
                  colorFilter: ColorFilter.mode(
                    Colors.black.withValues(alpha: .38),
                    BlendMode.darken,
                  ),
                ),
        ),
        padding: EdgeInsets.all(node.style.padding?.top ?? 48),
        child: Align(
          alignment: Alignment.centerLeft,
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 620),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.center,
              mainAxisSize: MainAxisSize.min,
              children: [
                if (image.hasError)
                  const Text(
                    'Không tải được ảnh nền',
                    style: TextStyle(color: Colors.white70),
                  ),
                Text(
                  node.props['title']?.toString() ?? 'Hero title',
                  style: TextStyle(
                    color: _color(node.style.foregroundColor, Colors.white),
                    fontSize: node.style.fontSize ?? 42,
                    fontWeight: FontWeight.w700,
                    height: 1.1,
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  node.props['subtitle']?.toString() ?? '',
                  style: TextStyle(
                    color: _color(
                      node.style.foregroundColor,
                      Colors.white,
                    ).withValues(alpha: .82),
                    fontSize: 16,
                    height: 1.5,
                  ),
                ),
                const SizedBox(height: 20),
                FilledButton(
                  onPressed: null,
                  child: Text(
                    node.props['buttonLabel']?.toString() ?? 'Learn more',
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

Color _color(String? value, Color fallback) {
  if (value == null) return fallback;
  final normalized = value.replaceFirst('#', '');
  final parsed = int.tryParse(normalized, radix: 16);
  if (parsed == null) return fallback;
  return Color(normalized.length == 6 ? 0xFF000000 | parsed : parsed);
}
