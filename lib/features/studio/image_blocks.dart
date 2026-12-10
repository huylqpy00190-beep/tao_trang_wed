import 'package:flutter/material.dart';

import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../shared/widgets/app_components.dart';
import 'block_types.dart';
import 'media_asset_image.dart';
import 'responsive_block.dart';

abstract final class ImageBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'image_mosaic': _definition(
      type: 'image_mosaic',
      label: 'Ảnh Mosaic',
      icon: Icons.grid_on_outlined,
      mode: 'mosaic',
    ),
    'image_expanded': _definition(
      type: 'image_expanded',
      label: 'Ảnh mở rộng',
      icon: Icons.zoom_out_map_outlined,
      mode: 'expanded',
    ),
    'image_3d_slide': _definition(
      type: 'image_3d_slide',
      label: 'Trượt 3D',
      icon: Icons.view_carousel_outlined,
      mode: 'slide_3d',
    ),
    'image_3d_circle': _definition(
      type: 'image_3d_circle',
      label: 'Vòng tròn 3D',
      icon: Icons.panorama_fish_eye_outlined,
      mode: 'circle_3d',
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
      'imageId': '',
      'imageIds': '',
      'caption': '',
      'columns': 3,
      'fit': 'cover',
      'radius': 14,
    },
    defaultStyle: const BlockStyle(
      backgroundColor: '#0D2030',
      foregroundColor: '#EAF4F7',
      borderRadius: 14,
      padding: BlockSpacing(top: 20, right: 20, bottom: 20, left: 20),
    ),
    defaultResponsive: const ResponsiveStyle(
      tablet: BlockStyle(
        padding: BlockSpacing(top: 16, right: 16, bottom: 16, left: 16),
      ),
      mobile: BlockStyle(
        padding: BlockSpacing(top: 12, right: 10, bottom: 12, left: 10),
      ),
    ),
    propertySchema: const [
      BlockProperty(key: 'title', label: 'Tiêu đề', kind: PropertyKind.text),
      BlockProperty(
        key: 'imageId',
        label: 'Ảnh chính',
        kind: PropertyKind.image,
      ),
      BlockProperty(
        key: 'imageIds',
        label: 'Ảnh Mosaic / Gallery',
        kind: PropertyKind.imageList,
      ),
      BlockProperty(
        key: 'caption',
        label: 'Chú thích',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'columns',
        label: 'Số cột',
        kind: PropertyKind.number,
        min: 1,
        max: 5,
        defaultValue: 3,
      ),
      BlockProperty(
        key: 'fit',
        label: 'Cách hiển thị',
        kind: PropertyKind.choice,
        choices: ['cover', 'contain'],
        defaultValue: 'cover',
      ),
      BlockProperty(
        key: 'radius',
        label: 'Bo góc ảnh',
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
        key: 'foregroundColor',
        label: 'Màu chữ',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#EAF4F7',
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
    builder: (node, context) => ImageGalleryBlock(node: node, mode: mode),
  );
}

class ImageGalleryBlock extends StatelessWidget {
  const ImageGalleryBlock({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context) => ResponsiveBlock(
    node: node,
    builder: (context, node, width) {
      final ids = _imageIds(node);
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
            switch (mode) {
              'mosaic' => _MosaicGallery(node: node, ids: ids, width: width),
              'expanded' => _ExpandedImage(node: node),
              'slide_3d' => _Carousel3D(node: node, ids: ids, circular: false),
              'circle_3d' => _Carousel3D(node: node, ids: ids, circular: true),
              _ => const SizedBox.shrink(),
            },
          ],
        ),
      );
    },
  );
}

class _MosaicGallery extends StatelessWidget {
  const _MosaicGallery({
    required this.node,
    required this.ids,
    required this.width,
  });

  final BlockNode node;
  final List<String> ids;
  final double width;

  @override
  Widget build(BuildContext context) {
    if (ids.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa chọn ảnh',
        description: 'Chọn ảnh trong Properties để tạo mosaic.',
        icon: Icons.photo_library_outlined,
      );
    }
    final requested = ((node.props['columns'] as num?) ?? 3).round();
    final columns = width < 560
        ? 2
        : width < 900
        ? 3
        : requested.clamp(1, 5);
    final fit = node.props['fit'] == 'contain' ? BoxFit.contain : BoxFit.cover;
    final radius = ((node.props['radius'] as num?) ?? 14).toDouble();
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: ids.length,
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: columns,
        crossAxisSpacing: 10,
        mainAxisSpacing: 10,
        childAspectRatio: 1.2,
      ),
      itemBuilder: (context, index) => ClipRRect(
        borderRadius: BorderRadius.circular(radius),
        child: MediaAssetImage(
          mediaId: ids[index],
          fit: fit,
          width: double.infinity,
          height: 220,
        ),
      ),
    );
  }
}

class _ExpandedImage extends StatelessWidget {
  const _ExpandedImage({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context) {
    final id = node.props['imageId']?.toString() ?? '';
    if (id.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa chọn ảnh',
        description: 'Chọn một ảnh trong Media Library để hiển thị lớn.',
        icon: Icons.image_search_outlined,
      );
    }
    final radius = ((node.props['radius'] as num?) ?? 14).toDouble();
    final fit = node.props['fit'] == 'contain' ? BoxFit.contain : BoxFit.cover;
    return ClipRRect(
      borderRadius: BorderRadius.circular(radius),
      child: InteractiveViewer(
        minScale: 1,
        maxScale: 4,
        child: MediaAssetImage(
          mediaId: id,
          fit: fit,
          width: double.infinity,
          height: 480,
        ),
      ),
    );
  }
}

class _Carousel3D extends StatefulWidget {
  const _Carousel3D({
    required this.node,
    required this.ids,
    required this.circular,
  });

  final BlockNode node;
  final List<String> ids;
  final bool circular;

  @override
  State<_Carousel3D> createState() => _Carousel3DState();
}

class _Carousel3DState extends State<_Carousel3D> {
  late final PageController _controller;

  @override
  void initState() {
    super.initState();
    _controller = PageController(viewportFraction: widget.circular ? .52 : .72);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (widget.ids.isEmpty) {
      return EmptyStateView(
        title: 'Chưa chọn ảnh',
        description: 'Chọn nhiều ảnh trong Properties để tạo hiệu ứng 3D.',
        icon: widget.circular
            ? Icons.panorama_fish_eye_outlined
            : Icons.view_carousel_outlined,
      );
    }
    final height = widget.circular ? 300.0 : 340.0;
    return SizedBox(
      height: height,
      child: PageView.builder(
        controller: _controller,
        itemCount: widget.ids.length,
        itemBuilder: (context, index) => AnimatedBuilder(
          animation: _controller,
          child: _Image3DCard(
            imageId: widget.ids[index],
            caption: widget.node.props['caption']?.toString() ?? '',
            radius: ((widget.node.props['radius'] as num?) ?? 14).toDouble(),
          ),
          builder: (context, child) {
            final page = _controller.hasClients
                ? _controller.page ?? _controller.initialPage.toDouble()
                : _controller.initialPage.toDouble();
            final distance = (page - index).abs().clamp(0.0, 1.0);
            final angle = (page - index).clamp(-1.0, 1.0) * .38;
            final scale = 1 - distance * (widget.circular ? .15 : .1);
            final transform = Matrix4.identity()
              ..setEntry(3, 2, .0015)
              ..rotateY(angle)
              ..scale(scale);
            if (widget.circular) {
              transform.translate(0.0, distance * 26);
            }
            return Transform(
              alignment: Alignment.center,
              transform: transform,
              child: child,
            );
          },
        ),
      ),
    );
  }
}

class _Image3DCard extends StatelessWidget {
  const _Image3DCard({
    required this.imageId,
    required this.caption,
    required this.radius,
  });

  final String imageId;
  final String caption;
  final double radius;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 16),
    child: ClipRRect(
      borderRadius: BorderRadius.circular(radius),
      child: Stack(
        fit: StackFit.expand,
        children: [
          MediaAssetImage(
            mediaId: imageId,
            fit: BoxFit.cover,
            width: double.infinity,
            height: double.infinity,
          ),
          if (caption.isNotEmpty)
            Align(
              alignment: Alignment.bottomCenter,
              child: Container(
                width: double.infinity,
                padding: const EdgeInsets.all(12),
                color: Colors.black54,
                child: Text(
                  caption,
                  style: const TextStyle(color: Colors.white),
                ),
              ),
            ),
        ],
      ),
    ),
  );
}

List<String> _imageIds(BlockNode node) =>
    (node.props['imageIds']?.toString() ?? '')
        .split(RegExp(r'[,\n]'))
        .map((id) => id.trim())
        .where((id) => id.isNotEmpty)
        .toList(growable: false);
