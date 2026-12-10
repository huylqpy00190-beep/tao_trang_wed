import 'dart:typed_data';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:video_player/video_player.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import 'block_types.dart';
import 'responsive_block.dart';

abstract final class BannerBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'hero_fullscreen': _definition(
      type: 'hero_fullscreen',
      label: 'Hero toàn màn hình',
      icon: Icons.fullscreen,
      mode: 'fullscreen',
      height: 560,
    ),
    'hero_split': _definition(
      type: 'hero_split',
      label: 'Hero chia đôi',
      icon: Icons.view_column_outlined,
      mode: 'split',
      height: 390,
    ),
    'hero_video': _definition(
      type: 'hero_video',
      label: 'Hero Video',
      icon: Icons.video_library_outlined,
      mode: 'video',
      height: 460,
    ),
    'hero_slider': _definition(
      type: 'hero_slider',
      label: 'Hero nhiều slide',
      icon: Icons.view_carousel_outlined,
      mode: 'slider',
      height: 430,
    ),
    'hero_cta': _definition(
      type: 'hero_cta',
      label: 'Banner CTA',
      icon: Icons.ads_click_outlined,
      mode: 'cta',
      height: 270,
    ),
    'hero_ad': _definition(
      type: 'hero_ad',
      label: 'Banner quảng cáo',
      icon: Icons.campaign_outlined,
      mode: 'ad',
      height: 220,
    ),
  };

  static BlockDefinition _definition({
    required String type,
    required String label,
    required IconData icon,
    required String mode,
    required double height,
  }) =>
      BlockDefinition(
        type: type,
        label: label,
        category: '02 · Banner đầu',
        icon: icon,
        defaultProps: {
          'title': 'Tạo ấn tượng đầu tiên',
          'subtitle': 'Giới thiệu doanh nghiệp bằng nội dung của bạn.',
          'buttonLabel': 'Khám phá ngay',
          'imageId': '',
          'videoUrl': '',
          'slideTitles': 'Không gian của bạn|Dịch vụ nổi bật|Ưu đãi mới',
          'badge': 'MỚI',
          'mobileLayout': mode == 'split' ? 'stack' : 'compact',
        },
        defaultStyle: const BlockStyle(
          backgroundColor: '#103044',
          foregroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: BlockSpacing(top: 52, right: 48, bottom: 52, left: 48),
        ),
        defaultResponsive: const ResponsiveStyle(
          tablet: BlockStyle(
            fontSize: 36,
            padding: BlockSpacing(top: 36, right: 32, bottom: 36, left: 32),
          ),
          mobile: BlockStyle(
            fontSize: 28,
            padding: BlockSpacing(top: 24, right: 20, bottom: 24, left: 20),
          ),
        ),
        propertySchema: const [
          BlockProperty(
            key: 'title',
            label: 'Tiêu đề',
            kind: PropertyKind.text,
            defaultValue: 'Tạo ấn tượng đầu tiên',
          ),
          BlockProperty(
            key: 'subtitle',
            label: 'Mô tả',
            kind: PropertyKind.multiline,
            defaultValue: 'Giới thiệu doanh nghiệp bằng nội dung của bạn.',
          ),
          BlockProperty(
            key: 'buttonLabel',
            label: 'Nhãn nút',
            kind: PropertyKind.text,
            defaultValue: 'Khám phá ngay',
          ),
          BlockProperty(key: 'imageId', label: 'Ảnh từ Media Library', kind: PropertyKind.image),
          BlockProperty(key: 'videoUrl', label: 'URL video', kind: PropertyKind.text),
          BlockProperty(key: 'slideTitles', label: 'Tiêu đề slide (dùng | để ngăn cách)', kind: PropertyKind.multiline),
          BlockProperty(key: 'badge', label: 'Nhãn quảng cáo', kind: PropertyKind.text, defaultValue: 'MỚI'),
          BlockProperty(
            key: 'mobileLayout',
            label: 'Bố cục mobile',
            kind: PropertyKind.choice,
            choices: ['compact', 'stack'],
            defaultValue: 'compact',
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
            key: 'fontSize',
            label: 'Cỡ tiêu đề',
            kind: PropertyKind.number,
            targetStyle: true,
            min: 20,
            max: 80,
            defaultValue: 42,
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
            label: 'Khoảng cách',
            kind: PropertyKind.number,
            targetStyle: true,
            min: 8,
            max: 120,
            defaultValue: 52,
          ),
        ],
        builder: (node, context) => BannerBlockWidget(
          node: node,
          mode: mode,
          minimumHeight: height,
        ),
      );
}

class BannerBlockWidget extends StatelessWidget {
  const BannerBlockWidget({
    required this.node,
    required this.mode,
    required this.minimumHeight,
    super.key,
  });

  final BlockNode node;
  final String mode;
  final double minimumHeight;

  @override
  Widget build(BuildContext context) => ResponsiveBlock(
        node: node,
        builder: (context, node, width) {
          final compact = width < 680;
          final foreground = blockColor(
            node.style.foregroundColor,
            Colors.white,
          );
          final background = blockColor(
            node.style.backgroundColor,
            const Color(0xFF103044),
          );
          final title = node.props['title']?.toString() ?? '';
          final subtitle = node.props['subtitle']?.toString() ?? '';
          final imageId = node.props['imageId']?.toString() ?? '';
          final padding = blockPadding(node, fallback: 44);

          if (mode == 'video') {
            return _VideoBanner(
              node: node,
              minimumHeight: minimumHeight,
              title: title,
              subtitle: subtitle,
              buttonLabel: node.props['buttonLabel']?.toString() ?? '',
            );
          }

          if (mode == 'slider') {
            final titles = (node.props['slideTitles']?.toString() ?? '')
                .split('|')
                .map((value) => value.trim())
                .where((value) => value.isNotEmpty)
                .toList(growable: false);
            final slides = titles.isEmpty ? <String>[title] : titles;
            return SizedBox(
              height: compact ? minimumHeight * .8 : minimumHeight,
              child: PageView.builder(
                itemCount: slides.length,
                itemBuilder: (context, index) => _BannerSurface(
                  node: node,
                  height: minimumHeight,
                  background: background,
                  foreground: foreground,
                  imageId: imageId,
                  padding: padding,
                  title: slides[index],
                  subtitle: subtitle,
                  buttonLabel: node.props['buttonLabel']?.toString() ?? '',
                  badge: null,
                ),
              ),
            );
          }

          if (mode == 'split') {
            return ClipRRect(
              borderRadius: BorderRadius.circular(node.style.borderRadius ?? 20),
              child: Flex(
                direction: compact ? Axis.vertical : Axis.horizontal,
                children: [
                  Expanded(
                    flex: compact ? 0 : 1,
                    child: Container(
                      constraints: BoxConstraints(
                        minHeight: compact ? 230 : minimumHeight,
                      ),
                      width: double.infinity,
                      color: background,
                      padding: padding,
                      child: _BannerCopy(
                        title: title,
                        subtitle: subtitle,
                        buttonLabel: node.props['buttonLabel']?.toString() ?? '',
                        foreground: foreground,
                        fontSize: node.style.fontSize ?? 42,
                      ),
                    ),
                  ),
                  Expanded(
                    flex: compact ? 0 : 1,
                    child: SizedBox(
                      height: compact ? 240 : minimumHeight,
                      width: double.infinity,
                      child: _MediaImage(imageId: imageId),
                    ),
                  ),
                ],
              ),
            );
          }

          return _BannerSurface(
            node: node,
            height: mode == 'fullscreen' ? minimumHeight : null,
            background: background,
            foreground: foreground,
            imageId: imageId,
            padding: padding,
            title: mode == 'ad' ? node.props['badge']?.toString() ?? title : title,
            subtitle: subtitle,
            buttonLabel: node.props['buttonLabel']?.toString() ?? '',
            badge: mode == 'ad' ? 'ƯU ĐÃI' : null,
            alignment: mode == 'cta' ? Alignment.center : Alignment.centerLeft,
            centered: mode == 'cta',
            mode: mode,
          );
        },
      );
}

class _BannerSurface extends StatelessWidget {
  const _BannerSurface({
    required this.node,
    required this.height,
    required this.background,
    required this.foreground,
    required this.imageId,
    required this.padding,
    required this.title,
    required this.subtitle,
    required this.buttonLabel,
    required this.badge,
    this.alignment = Alignment.centerLeft,
    this.centered = false,
    this.mode = 'hero',
  });

  final BlockNode node;
  final double? height;
  final Color background;
  final Color foreground;
  final String imageId;
  final EdgeInsets padding;
  final String title;
  final String subtitle;
  final String buttonLabel;
  final String? badge;
  final Alignment alignment;
  final bool centered;
  final String mode;

  @override
  Widget build(BuildContext context) => ClipRRect(
        borderRadius: BorderRadius.circular(node.style.borderRadius ?? 20),
        child: Stack(
          alignment: alignment,
          children: [
            Container(
              constraints: BoxConstraints(
                minHeight: height ?? (mode == 'cta' ? 220 : 280),
              ),
              width: double.infinity,
              color: background,
              child: imageId.isEmpty ? null : _MediaImage(imageId: imageId),
            ),
            Container(
              width: double.infinity,
              constraints: BoxConstraints(
                minHeight: height ?? (mode == 'cta' ? 220 : 280),
              ),
              padding: padding,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.centerLeft,
                  end: Alignment.centerRight,
                  colors: [
                    Colors.black.withValues(alpha: .62),
                    Colors.black.withValues(alpha: .12),
                  ],
                ),
              ),
              child: _BannerCopy(
                title: title,
                subtitle: subtitle,
                buttonLabel: buttonLabel,
                foreground: foreground,
                fontSize: node.style.fontSize ?? 42,
                centered: centered,
                badge: badge,
              ),
            ),
          ],
        ),
      );
}

class _BannerCopy extends StatelessWidget {
  const _BannerCopy({
    required this.title,
    required this.subtitle,
    required this.buttonLabel,
    required this.foreground,
    required this.fontSize,
    this.centered = false,
    this.badge,
  });

  final String title;
  final String subtitle;
  final String buttonLabel;
  final Color foreground;
  final double fontSize;
  final bool centered;
  final String? badge;

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment:
            centered ? CrossAxisAlignment.center : CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.center,
        mainAxisSize: MainAxisSize.min,
        children: [
          if (badge != null)
            Chip(
              label: Text(badge!),
              visualDensity: VisualDensity.compact,
            ),
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 720),
            child: Text(
              title,
              textAlign: centered ? TextAlign.center : TextAlign.start,
              style: TextStyle(
                color: foreground,
                fontSize: fontSize,
                fontWeight: FontWeight.w700,
                height: 1.08,
              ),
            ),
          ),
          if (subtitle.isNotEmpty) ...[
            const SizedBox(height: 12),
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 650),
              child: Text(
                subtitle,
                textAlign: centered ? TextAlign.center : TextAlign.start,
                style: TextStyle(
                  color: foreground.withValues(alpha: .86),
                  fontSize: 16,
                  height: 1.5,
                ),
              ),
            ),
          ],
          if (buttonLabel.isNotEmpty) ...[
            const SizedBox(height: 20),
            FilledButton.tonal(
              onPressed: () {},
              child: Text(buttonLabel),
            ),
          ],
        ],
      );
}

final _mediaBytesProvider = FutureProvider.family<Uint8List?, String>((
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

class _MediaImage extends ConsumerWidget {
  const _MediaImage({required this.imageId});

  final String imageId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final media = ref.watch(_mediaBytesProvider(imageId));
    return media.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => const Center(
        child: Icon(Icons.broken_image_outlined, color: Colors.white70),
      ),
      data: (bytes) => bytes == null
          ? const SizedBox.expand()
          : Image.memory(bytes, fit: BoxFit.cover, width: double.infinity),
    );
  }
}

class _VideoBanner extends StatefulWidget {
  const _VideoBanner({
    required this.node,
    required this.minimumHeight,
    required this.title,
    required this.subtitle,
    required this.buttonLabel,
  });

  final BlockNode node;
  final double minimumHeight;
  final String title;
  final String subtitle;
  final String buttonLabel;

  @override
  State<_VideoBanner> createState() => _VideoBannerState();
}

class _VideoBannerState extends State<_VideoBanner> {
  VideoPlayerController? _controller;
  Object? _error;

  @override
  void initState() {
    super.initState();
    _loadVideo();
  }

  @override
  void didUpdateWidget(covariant _VideoBanner oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.node.props['videoUrl'] != widget.node.props['videoUrl']) {
      _controller?.dispose();
      _controller = null;
      _error = null;
      _loadVideo();
    }
  }

  Future<void> _loadVideo() async {
    final url = widget.node.props['videoUrl']?.toString().trim() ?? '';
    if (url.isEmpty) return;
    final uri = Uri.tryParse(url);
    if (uri == null || !uri.hasScheme) {
      setState(() => _error = const FormatException('Video URL không hợp lệ.'));
      return;
    }
    final controller = VideoPlayerController.networkUrl(uri);
    _controller = controller;
    try {
      await controller.initialize();
      await controller.setLooping(true);
      await controller.setVolume(0);
      await controller.play();
      if (mounted) setState(() {});
    } catch (error) {
      if (mounted) setState(() => _error = error);
    }
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final foreground = blockColor(
      widget.node.style.foregroundColor,
      Colors.white,
    );
    final background = blockColor(
      widget.node.style.backgroundColor,
      const Color(0xFF103044),
    );
    final controller = _controller;
    return ClipRRect(
      borderRadius: BorderRadius.circular(widget.node.style.borderRadius ?? 20),
      child: SizedBox(
        width: double.infinity,
        height: widget.minimumHeight,
        child: Stack(
          fit: StackFit.expand,
          children: [
            ColoredBox(color: background),
            if (controller?.value.isInitialized == true)
              FittedBox(
                fit: BoxFit.cover,
                child: SizedBox(
                  width: controller!.value.size.width,
                  height: controller.value.size.height,
                  child: VideoPlayer(controller),
                ),
              )
            else
              const Center(child: Icon(Icons.play_circle_outline, size: 58)),
            ColoredBox(color: Colors.black.withValues(alpha: .48)),
            Padding(
              padding: blockPadding(widget.node, fallback: 48),
              child: _BannerCopy(
                title: widget.title,
                subtitle: _error == null ? widget.subtitle : 'Không tải được video.',
                buttonLabel: widget.buttonLabel,
                foreground: foreground,
                fontSize: widget.node.style.fontSize ?? 42,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
