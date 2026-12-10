import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/models/block_style.dart';
import '../../core/models/site_settings_model.dart';
import '../../shared/widgets/app_components.dart';
import 'block_registry.dart';
import 'editor_provider.dart';
import 'site_chrome_widgets.dart';
import 'site_settings_provider.dart';

enum StudioViewport {
  desktop('Desktop', Icons.desktop_windows_outlined, 1200),
  laptop('Laptop', Icons.laptop_outlined, 1024),
  tablet('Tablet', Icons.tablet_outlined, 768),
  mobile('Mobile', Icons.phone_iphone_outlined, 390);

  const StudioViewport(this.label, this.icon, this.width);
  final String label;
  final IconData icon;
  final double width;
}

class StudioCanvas extends ConsumerStatefulWidget {
  const StudioCanvas({
    required this.pageId,
    required this.viewport,
    required this.transformationController,
    required this.previewMode,
    super.key,
  });

  final String pageId;
  final StudioViewport viewport;
  final TransformationController transformationController;
  final bool previewMode;

  @override
  ConsumerState<StudioCanvas> createState() => _StudioCanvasState();
}

class _StudioCanvasState extends ConsumerState<StudioCanvas> {
  bool _testingPopupOnCanvas = false;

  @override
  Widget build(BuildContext context) {
    final order = ref.watch(blockOrderProvider(widget.pageId));
    final page = ref.watch(pageEditorProvider(widget.pageId)).valueOrNull;
    final siteId = page?.siteId;
    final siteSettings = siteId == null
        ? const SiteSettingsModel()
        : (ref.watch(siteSettingsProvider(siteId)).valueOrNull ??
              const SiteSettingsModel());
    final siteTheme = siteSettings.theme;
    final siteThemeData = siteTheme.toThemeData();

    final outerBackground = Theme.of(context).brightness == Brightness.dark
        ? const Color(0xFF101A22)
        : const Color(0xFFE7EDF1);

    final isMobile = widget.viewport == StudioViewport.mobile;
    final leftSideWidth = siteSettings.layout.leftMenuWidth.clamp(
      180.0,
      widget.viewport.width * 0.28,
    );
    final rightSideWidth = siteSettings.layout.rightMenuWidth.clamp(
      180.0,
      widget.viewport.width * 0.28,
    );

    return LayoutBuilder(
      builder: (context, constraints) {
        final width = widget.viewport.width;
        const height = 820.0;
        return ColoredBox(
          color: outerBackground,
          child: InteractiveViewer(
            transformationController: widget.transformationController,
            constrained: false,
            minScale: .45,
            maxScale: 1.65,
            boundaryMargin: const EdgeInsets.all(180),
            child: CustomPaint(
              painter: StudioGridPainter(
                surfaceColor: Theme.of(context).colorScheme.surface,
                gridColor: Theme.of(
                  context,
                ).dividerColor.withValues(alpha: .32),
              ),
              child: Padding(
                padding: const EdgeInsets.only(
                  left: 36,
                  top: 30,
                  right: 40,
                  bottom: 40,
                ),
                child: SizedBox(
                  width: width,
                  height: height,
                  child: DragTarget<String>(
                    onWillAcceptWithDetails: (details) =>
                        !widget.previewMode && order.isEmpty,
                    onAcceptWithDetails: (details) {
                      final data = details.data;
                      if (data.startsWith('new:')) {
                        ref
                            .read(pageEditorProvider(widget.pageId).notifier)
                            .addBlock(data.substring(4));
                      } else if (!widget.previewMode) {
                        ref
                            .read(pageEditorProvider(widget.pageId).notifier)
                            .moveBlock(data, order.length);
                      }
                    },
                    builder: (context, candidates, rejected) => Theme(
                      data: siteThemeData,
                      child: DefaultTextStyle.merge(
                        style: TextStyle(color: siteTheme.text),
                        child: AnimatedContainer(
                          duration: const Duration(milliseconds: 120),
                          decoration: BoxDecoration(
                            color: siteTheme.background,
                            border: Border.all(
                              color: candidates.isNotEmpty
                                  ? siteTheme.primary
                                  : siteTheme.text.withValues(alpha: 0.16),
                              width: candidates.isNotEmpty ? 2 : 1,
                            ),
                            boxShadow: [
                              BoxShadow(
                                color: Colors.black.withValues(alpha: .16),
                                blurRadius: 24,
                                offset: const Offset(0, 8),
                              ),
                            ],
                          ),
                          clipBehavior: Clip.hardEdge,
                          child: Stack(
                            children: [
                              Column(
                                crossAxisAlignment: CrossAxisAlignment.stretch,
                                children: [
                                  if (siteId != null)
                                    SiteChromeHeader(
                                      siteId: siteId,
                                      compact: isMobile,
                                    ),
                                  if (siteSettings.popup.enabled &&
                                      !widget.previewMode)
                                    _CanvasPopupIndicatorBar(
                                      popup: siteSettings.popup,
                                      theme: siteTheme,
                                      onTestPopup: () => setState(
                                        () => _testingPopupOnCanvas = true,
                                      ),
                                    ),
                                  Expanded(
                                    child: Row(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.stretch,
                                      children: [
                                        if (siteId != null &&
                                            siteSettings
                                                .layout
                                                .leftMenuEnabled &&
                                            !isMobile)
                                          SingleChildScrollView(
                                            child: SiteSideMenuPanel(
                                              siteId: siteId,
                                              width: leftSideWidth,
                                              isLeft: true,
                                            ),
                                          ),
                                        Expanded(
                                          child: ListView(
                                            padding: EdgeInsets.zero,
                                            children: [
                                              if (order.isEmpty)
                                                SizedBox(
                                                  height: 460,
                                                  child: EmptyStateView(
                                                    title: 'Trang đang trống',
                                                    description:
                                                        'Kéo Heading, Text hoặc Hero Banner từ panel trái vào đây.',
                                                    icon: Icons.add_box_outlined,
                                                    action: AppButton(
                                                      label: 'Thêm Hero Banner',
                                                      icon: Icons.add,
                                                      onPressed:
                                                          widget.previewMode
                                                          ? null
                                                          : () => ref
                                                                .read(
                                                                  pageEditorProvider(
                                                                    widget
                                                                        .pageId,
                                                                  ).notifier,
                                                                )
                                                                .addBlock(
                                                                  'hero_banner',
                                                                ),
                                                    ),
                                                  ),
                                                )
                                              else
                                                Padding(
                                                  padding:
                                                      const EdgeInsets.symmetric(
                                                        vertical: 24,
                                                        horizontal: 22,
                                                      ),
                                                  child: Column(
                                                    crossAxisAlignment:
                                                        CrossAxisAlignment
                                                            .stretch,
                                                    children: [
                                                      for (
                                                        var i = 0;
                                                        i < order.length;
                                                        i++
                                                      )
                                                        _BlockCanvasTile(
                                                          key: ValueKey(
                                                            order[i],
                                                          ),
                                                          pageId: widget.pageId,
                                                          blockId: order[i],
                                                          index: i,
                                                          count: order.length,
                                                          previewMode:
                                                              widget.previewMode,
                                                        ),
                                                    ],
                                                  ),
                                                ),
                                              if (siteId != null)
                                                SiteChromeFooter(
                                                  siteId: siteId,
                                                ),
                                            ],
                                          ),
                                        ),
                                        if (siteId != null &&
                                            siteSettings
                                                .layout
                                                .rightMenuEnabled &&
                                            !isMobile)
                                          SingleChildScrollView(
                                            child: SiteSideMenuPanel(
                                              siteId: siteId,
                                              width: rightSideWidth,
                                              isLeft: false,
                                            ),
                                          ),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                              if (_testingPopupOnCanvas)
                                SitePopupModal(
                                  popup: siteSettings.popup,
                                  theme: siteTheme,
                                  onClose: () => setState(
                                    () => _testingPopupOnCanvas = false,
                                  ),
                                ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}

class _CanvasPopupIndicatorBar extends StatelessWidget {
  const _CanvasPopupIndicatorBar({
    required this.popup,
    required this.theme,
    required this.onTestPopup,
  });

  final SitePopupConfig popup;
  final SiteThemeConfig theme;
  final VoidCallback onTestPopup;

  @override
  Widget build(BuildContext context) => Container(
    color: theme.primary.withValues(alpha: 0.14),
    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
    child: Row(
      children: [
        Icon(Icons.campaign_outlined, size: 16, color: theme.primary),
        const SizedBox(width: 8),
        Expanded(
          child: Text(
            'Popup đang bật: "${popup.title}" · ${popup.triggerLabel}',
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              color: theme.text,
              fontSize: 12,
              fontWeight: FontWeight.w600,
            ),
          ),
        ),
        TextButton(
          onPressed: onTestPopup,
          child: Text(
            'Xem thử Popup',
            style: TextStyle(
              color: theme.primary,
              fontSize: 12,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
      ],
    ),
  );
}

class _BlockCanvasTile extends ConsumerWidget {
  const _BlockCanvasTile({
    required this.pageId,
    required this.blockId,
    required this.index,
    required this.count,
    required this.previewMode,
    super.key,
  });

  final String pageId;
  final String blockId;
  final int index;
  final int count;
  final bool previewMode;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final node = ref.watch(blockProvider((pageId: pageId, blockId: blockId)));
    if (node == null || node.visibility == BlockVisibility.hidden) {
      return const SizedBox.shrink();
    }
    final definition = BlockRegistry.get(node.type);
    final selected = ref.watch(
      selectedBlockProvider(
        pageId,
      ).select((selectedId) => selectedId == blockId),
    );
    final editor = ref.read(pageEditorProvider(pageId).notifier);

    final content = RepaintBoundary(
      child: Padding(
        padding: EdgeInsets.fromLTRB(
          node.style.margin?.left ?? 0,
          node.style.margin?.top ?? 0,
          node.style.margin?.right ?? 0,
          node.style.margin?.bottom ?? 8,
        ),
        child: DecoratedBox(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(node.style.borderRadius ?? 4),
            border: Border.all(
              color: selected && !previewMode
                  ? Theme.of(context).colorScheme.primary
                  : Colors.transparent,
              width: 2,
            ),
          ),
          child:
              definition?.builder(node, context) ??
              Text('Unsupported block: ${node.type}'),
        ),
      ),
    );

    return DragTarget<String>(
      onWillAcceptWithDetails: (details) =>
          !previewMode && details.data != blockId,
      onAcceptWithDetails: (details) {
        if (details.data.startsWith('new:')) {
          editor.addBlock(details.data.substring(4), index: index);
        } else {
          editor.moveBlock(details.data, index);
        }
      },
      builder: (context, candidates, rejected) {
        final highlighted = candidates.isNotEmpty;
        final selectable = GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: previewMode
              ? null
              : () => ref.read(selectedBlockProvider(pageId).notifier).state =
                    blockId,
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 100),
            decoration: BoxDecoration(
              color: highlighted
                  ? Theme.of(context).colorScheme.primary.withValues(alpha: .08)
                  : Colors.transparent,
            ),
            child: Stack(
              clipBehavior: Clip.none,
              children: [
                content,
                if (selected && !previewMode)
                  Positioned(
                    top: 5,
                    right: 5,
                    child: _QuickToolbar(
                      index: index,
                      count: count,
                      onUp: () => editor.moveBlock(blockId, index - 1),
                      onDown: () => editor.moveBlock(blockId, index + 2),
                      onDuplicate: () => editor.duplicateBlock(blockId),
                      onToggleVisibility: () => editor.setVisibility(
                        blockId,
                        node.visibility != BlockVisibility.visible,
                      ),
                      onDelete: () => editor.deleteBlock(blockId),
                    ),
                  ),
              ],
            ),
          ),
        );
        if (previewMode) return selectable;
        return Draggable<String>(
          data: blockId,
          feedback: Material(
            color: Colors.transparent,
            child: SizedBox(
              width: 520,
              child: Opacity(opacity: .82, child: content),
            ),
          ),
          childWhenDragging: Opacity(opacity: .35, child: selectable),
          child: selectable,
        );
      },
    );
  }
}

class _QuickToolbar extends StatelessWidget {
  const _QuickToolbar({
    required this.index,
    required this.count,
    required this.onUp,
    required this.onDown,
    required this.onDuplicate,
    required this.onToggleVisibility,
    required this.onDelete,
  });

  final int index;
  final int count;
  final VoidCallback onUp;
  final VoidCallback onDown;
  final VoidCallback onDuplicate;
  final VoidCallback onToggleVisibility;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) => Material(
    elevation: 4,
    borderRadius: BorderRadius.circular(10),
    color: Theme.of(context).colorScheme.surface,
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        _ToolIcon(
          icon: Icons.arrow_upward,
          tooltip: 'Lên',
          onPressed: index > 0 ? onUp : null,
        ),
        _ToolIcon(
          icon: Icons.arrow_downward,
          tooltip: 'Xuống',
          onPressed: index < count - 1 ? onDown : null,
        ),
        _ToolIcon(
          icon: Icons.copy_outlined,
          tooltip: 'Nhân bản',
          onPressed: onDuplicate,
        ),
        _ToolIcon(
          icon: Icons.visibility_off_outlined,
          tooltip: 'Ẩn / hiện',
          onPressed: onToggleVisibility,
        ),
        _ToolIcon(
          icon: Icons.delete_outline,
          tooltip: 'Xóa',
          onPressed: onDelete,
        ),
      ],
    ),
  );
}

class _ToolIcon extends StatelessWidget {
  const _ToolIcon({
    required this.icon,
    required this.tooltip,
    required this.onPressed,
  });
  final IconData icon;
  final String tooltip;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) => IconButton(
    visualDensity: VisualDensity.compact,
    tooltip: tooltip,
    onPressed: onPressed,
    icon: Icon(icon, size: 17),
  );
}

class StudioGridPainter extends CustomPainter {
  const StudioGridPainter({
    required this.surfaceColor,
    required this.gridColor,
  });

  final Color surfaceColor;
  final Color gridColor;

  @override
  void paint(Canvas canvas, Size size) {
    final ruler = Paint()..color = surfaceColor;
    canvas.drawRect(
      Rect.fromLTWH(0, 0, size.width, size.height),
      Paint()..color = const Color(0xFFE7EDF1),
    );
    canvas.drawRect(Rect.fromLTWH(0, 0, size.width, 28), ruler);
    canvas.drawRect(Rect.fromLTWH(0, 0, 36, size.height), ruler);
    final line = Paint()
      ..color = gridColor
      ..strokeWidth = .5;
    const left = 36.0;
    const top = 30.0;
    for (var x = left; x < size.width; x += 20) {
      canvas.drawLine(Offset(x, top), Offset(x, size.height), line);
    }
    for (var y = top; y < size.height; y += 20) {
      canvas.drawLine(Offset(left, y), Offset(size.width, y), line);
    }
    final major = Paint()
      ..color = gridColor.withValues(alpha: .8)
      ..strokeWidth = 1;
    final label = TextPainter(textDirection: TextDirection.ltr);
    for (var x = left; x < size.width; x += 100) {
      canvas.drawLine(Offset(x, 18), Offset(x, 28), major);
      label.text = TextSpan(
        text: '${(x - left).toInt()}',
        style: const TextStyle(fontSize: 9, color: Color(0xFF73818A)),
      );
      label.layout();
      label.paint(canvas, Offset(x + 2, 2));
    }
    for (var y = top; y < size.height; y += 100) {
      canvas.drawLine(Offset(26, y), Offset(36, y), major);
      label.text = TextSpan(
        text: '${(y - top).toInt()}',
        style: const TextStyle(fontSize: 9, color: Color(0xFF73818A)),
      );
      label.layout();
      canvas.save();
      canvas.translate(7, y + 34);
      canvas.rotate(-1.5708);
      label.paint(canvas, Offset.zero);
      canvas.restore();
    }
    final centerX = left + (size.width - left) / 2;
    final center = Paint()
      ..color = const Color(0xFF0B9C8A).withValues(alpha: .34)
      ..strokeWidth = 1
      ..style = PaintingStyle.stroke;
    canvas.drawLine(Offset(centerX, top), Offset(centerX, size.height), center);
  }

  @override
  bool shouldRepaint(covariant StudioGridPainter oldDelegate) =>
      oldDelegate.surfaceColor != surfaceColor ||
      oldDelegate.gridColor != gridColor;
}
