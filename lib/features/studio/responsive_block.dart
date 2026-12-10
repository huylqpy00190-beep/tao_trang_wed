import 'package:flutter/material.dart';

import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';

typedef ResponsiveBlockBuilder = Widget Function(
  BuildContext context,
  BlockNode node,
  double width,
);

class ResponsiveBlock extends StatelessWidget {
  const ResponsiveBlock({
    required this.node,
    required this.builder,
    super.key,
  });

  final BlockNode node;
  final ResponsiveBlockBuilder builder;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
        builder: (context, constraints) {
          final width = constraints.maxWidth.isFinite
              ? constraints.maxWidth
              : MediaQuery.sizeOf(context).width;
          final override = width < 600
              ? node.responsive?.mobile
              : width < 900
                  ? node.responsive?.tablet
                  : node.responsive?.desktop;
          return builder(context, _mergeResponsive(node, override), width);
        },
      );
}

BlockNode _mergeResponsive(BlockNode node, BlockStyle? override) {
  if (override == null) return node;
  final base = node.style;
  return node.copyWith(
    style: base.copyWith(
      backgroundColor: override.backgroundColor ?? base.backgroundColor,
      foregroundColor: override.foregroundColor ?? base.foregroundColor,
      borderColor: override.borderColor ?? base.borderColor,
      fontFamily: override.fontFamily ?? base.fontFamily,
      fontSize: override.fontSize ?? base.fontSize,
      lineHeight: override.lineHeight ?? base.lineHeight,
      letterSpacing: override.letterSpacing ?? base.letterSpacing,
      borderWidth: override.borderWidth ?? base.borderWidth,
      borderRadius: override.borderRadius ?? base.borderRadius,
      opacity: override.opacity ?? base.opacity,
      width: override.width ?? base.width,
      height: override.height ?? base.height,
      padding: override.padding ?? base.padding,
      margin: override.margin ?? base.margin,
      alignment: override.alignment ?? base.alignment,
      breakpoints: override.breakpoints ?? base.breakpoints,
      extra: override.extra ?? base.extra,
    ),
  );
}

Color blockColor(String? value, Color fallback) {
  if (value == null) return fallback;
  final normalized = value.replaceFirst('#', '');
  final parsed = int.tryParse(normalized, radix: 16);
  if (parsed == null) return fallback;
  return Color(normalized.length == 6 ? 0xFF000000 | parsed : parsed);
}

EdgeInsets blockPadding(BlockNode node, {double fallback = 20}) {
  final spacing = node.style.padding;
  return EdgeInsets.fromLTRB(
    spacing?.left ?? fallback,
    spacing?.top ?? fallback,
    spacing?.right ?? fallback,
    spacing?.bottom ?? fallback,
  );
}
