import 'package:flutter/material.dart';
import 'package:video_player/video_player.dart';

import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../shared/widgets/app_components.dart';
import 'block_types.dart';
import 'media_asset_image.dart';
import 'responsive_block.dart';

abstract final class VideoTransitionBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'image_smooth_transition': _definition(
      type: 'image_smooth_transition',
      label: 'Chuyển cảnh mượt',
      icon: Icons.swap_horiz,
      mode: 'transition',
    ),
    'video_frame': _definition(
      type: 'video_frame',
      label: 'Khung Video',
      icon: Icons.ondemand_video_outlined,
      mode: 'video',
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
    category: '06 · Ảnh & Video',
    icon: icon,
    defaultProps: {
      'title': label,
      'imageIds': '',
      'videoUrl': '',
      'caption': '',
      'transitionDuration': 600,
      'autoplay': false,
      'muted': true,
      'radius': 14,
    },
    defaultStyle: const BlockStyle(
      backgroundColor: '#0D2030',
      foregroundColor: '#EAF4F7',
      borderRadius: 14,
      padding: BlockSpacing(top: 20, right: 20, bottom: 20, left: 20),
    ),
    defaultResponsive: const ResponsiveStyle(
      mobile: BlockStyle(
        padding: BlockSpacing(top: 12, right: 10, bottom: 12, left: 10),
      ),
    ),
    propertySchema: const [
      BlockProperty(key: 'title', label: 'Tiêu đề', kind: PropertyKind.text),
      BlockProperty(
        key: 'imageIds',
        label: 'Ảnh chuyển cảnh',
        kind: PropertyKind.imageList,
      ),
      BlockProperty(
        key: 'videoUrl',
        label: 'URL video',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'caption',
        label: 'Chú thích',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'transitionDuration',
        label: 'Thời lượng chuyển cảnh (ms)',
        kind: PropertyKind.number,
        min: 150,
        max: 1800,
        defaultValue: 600,
      ),
      BlockProperty(
        key: 'autoplay',
        label: 'Tự phát video',
        kind: PropertyKind.toggle,
        defaultValue: false,
      ),
      BlockProperty(
        key: 'muted',
        label: 'Tắt tiếng video',
        kind: PropertyKind.toggle,
        defaultValue: true,
      ),
      BlockProperty(
        key: 'radius',
        label: 'Bo góc',
        kind: PropertyKind.number,
        min: 0,
        max: 40,
        defaultValue: 14,
      ),
      BlockProperty(
        key: 'backgroundColor',
        label: 'Màu nền',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#0D2030',
      ),
      BlockProperty(
        key: 'padding',
        label: 'Khoảng cách',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 80,
        defaultValue: 20,
      ),
    ],
    builder: (node, context) => VideoTransitionBlock(node: node, mode: mode),
  );
}

class VideoTransitionBlock extends StatelessWidget {
  const VideoTransitionBlock({
    required this.node,
    required this.mode,
    super.key,
  });

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context) => ResponsiveBlock(
    node: node,
    builder: (context, node, width) {
      final title = node.props['title']?.toString() ?? '';
      return Container(
        width: double.infinity,
        padding: blockPadding(node, fallback: 20),
        decoration: BoxDecoration(
          color: blockColor(
            node.style.backgroundColor,
            const Color(0xFF0D2030),
          ),
          borderRadius: BorderRadius.circular(node.style.borderRadius ?? 14),
        ),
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
              const SizedBox(height: 14),
            ],
            if (mode == 'video')
              _VideoFrame(node: node)
            else
              _SmoothImageTransition(node: node),
          ],
        ),
      );
    },
  );
}

class _SmoothImageTransition extends StatefulWidget {
  const _SmoothImageTransition({required this.node});

  final BlockNode node;

  @override
  State<_SmoothImageTransition> createState() => _SmoothImageTransitionState();
}

class _SmoothImageTransitionState extends State<_SmoothImageTransition> {
  int _index = 0;

  @override
  Widget build(BuildContext context) {
    final ids = (widget.node.props['imageIds']?.toString() ?? '')
        .split(RegExp(r'[,\n]'))
        .map((value) => value.trim())
        .where((value) => value.isNotEmpty)
        .toList(growable: false);
    if (ids.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa chọn ảnh chuyển cảnh',
        description: 'Chọn ít nhất một ảnh trong Media Library.',
        icon: Icons.image_search_outlined,
      );
    }
    if (_index >= ids.length) _index = 0;
    final milliseconds =
        ((widget.node.props['transitionDuration'] as num?) ?? 600).round();
    final duration = Duration(milliseconds: milliseconds.clamp(150, 1800));
    final radius = ((widget.node.props['radius'] as num?) ?? 14).toDouble();
    final caption = widget.node.props['caption']?.toString() ?? '';

    return Column(
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(radius),
          child: AnimatedSwitcher(
            duration: duration,
            switchInCurve: Curves.easeOutCubic,
            switchOutCurve: Curves.easeInCubic,
            transitionBuilder: (child, animation) => FadeTransition(
              opacity: animation,
              child: ScaleTransition(
                scale: Tween<double>(begin: .985, end: 1).animate(animation),
                child: child,
              ),
            ),
            child: MediaAssetImage(
              key: ValueKey(ids[_index]),
              mediaId: ids[_index],
              width: double.infinity,
              height: 380,
            ),
          ),
        ),
        if (caption.isNotEmpty) ...[const SizedBox(height: 8), Text(caption)],
        if (ids.length > 1) ...[
          const SizedBox(height: 10),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              IconButton(
                tooltip: 'Ảnh trước',
                onPressed: () => setState(
                  () => _index = (_index - 1 + ids.length) % ids.length,
                ),
                icon: const Icon(Icons.chevron_left),
              ),
              Text('${_index + 1} / ${ids.length}'),
              IconButton(
                tooltip: 'Ảnh tiếp theo',
                onPressed: () =>
                    setState(() => _index = (_index + 1) % ids.length),
                icon: const Icon(Icons.chevron_right),
              ),
            ],
          ),
        ],
      ],
    );
  }
}

class _VideoFrame extends StatefulWidget {
  const _VideoFrame({required this.node});

  final BlockNode node;

  @override
  State<_VideoFrame> createState() => _VideoFrameState();
}

class _VideoFrameState extends State<_VideoFrame> {
  VideoPlayerController? _controller;
  Object? _error;
  bool _loading = false;

  @override
  void initState() {
    super.initState();
    _initialize();
  }

  @override
  void didUpdateWidget(covariant _VideoFrame oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.node.props['videoUrl'] != widget.node.props['videoUrl'] ||
        oldWidget.node.props['muted'] != widget.node.props['muted'] ||
        oldWidget.node.props['autoplay'] != widget.node.props['autoplay']) {
      _releaseController();
      _error = null;
      _initialize();
    }
  }

  Future<void> _initialize() async {
    final url = widget.node.props['videoUrl']?.toString().trim() ?? '';
    if (url.isEmpty) return;
    final uri = Uri.tryParse(url);
    if (uri == null || !uri.hasScheme) {
      setState(() => _error = const FormatException('Video URL không hợp lệ.'));
      return;
    }
    final controller = VideoPlayerController.networkUrl(uri);
    _controller = controller;
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      await controller.initialize();
      if (!mounted || !identical(_controller, controller)) return;
      controller.addListener(_onVideoChanged);
      final muted = widget.node.props['muted'] == true;
      await controller.setVolume(muted ? 0 : 1);
      if (widget.node.props['autoplay'] == true) {
        await controller.play();
      }
      if (mounted) setState(() => _loading = false);
    } catch (error) {
      if (mounted) {
        setState(() {
          _loading = false;
          _error = error;
        });
      }
    }
  }

  void _releaseController() {
    final controller = _controller;
    _controller = null;
    if (controller != null) {
      controller.removeListener(_onVideoChanged);
      controller.dispose();
    }
  }

  void _onVideoChanged() {
    if (mounted) setState(() {});
  }

  @override
  void dispose() {
    _releaseController();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final url = widget.node.props['videoUrl']?.toString().trim() ?? '';
    final controller = _controller;
    final radius = ((widget.node.props['radius'] as num?) ?? 14).toDouble();
    if (url.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa cấu hình video',
        description: 'Nhập URL video trong Properties.',
        icon: Icons.video_library_outlined,
      );
    }
    if (_loading) {
      return const SizedBox(
        height: 280,
        child: Center(child: CircularProgressIndicator()),
      );
    }
    if (_error != null) {
      return EmptyStateView(
        title: 'Không tải được video',
        description: _error.toString(),
        icon: Icons.error_outline,
      );
    }
    if (controller == null || !controller.value.isInitialized) {
      return const SizedBox(
        height: 280,
        child: Center(child: CircularProgressIndicator()),
      );
    }
    return ClipRRect(
      borderRadius: BorderRadius.circular(radius),
      child: AspectRatio(
        aspectRatio: controller.value.aspectRatio,
        child: Stack(
          alignment: Alignment.bottomCenter,
          children: [
            VideoPlayer(controller),
            VideoProgressIndicator(controller, allowScrubbing: true),
            Align(
              alignment: Alignment.center,
              child: IconButton.filledTonal(
                tooltip: controller.value.isPlaying ? 'Tạm dừng' : 'Phát',
                onPressed: () async {
                  if (controller.value.isPlaying) {
                    await controller.pause();
                  } else {
                    await controller.play();
                  }
                },
                icon: Icon(
                  controller.value.isPlaying ? Icons.pause : Icons.play_arrow,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
