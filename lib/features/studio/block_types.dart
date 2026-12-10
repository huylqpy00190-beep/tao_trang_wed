import 'package:flutter/material.dart';

import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';

enum PropertyKind {
  text,
  multiline,
  color,
  number,
  image,
  imageList,
  choice,
  toggle,
}

class BlockProperty {
  const BlockProperty({
    required this.key,
    required this.label,
    required this.kind,
    this.targetStyle = false,
    this.min,
    this.max,
    this.defaultValue,
    this.choices = const [],
  });

  final String key;
  final String label;
  final PropertyKind kind;
  final bool targetStyle;
  final double? min;
  final double? max;
  final Object? defaultValue;
  final List<String> choices;
}

class BlockDefinition {
  const BlockDefinition({
    required this.type,
    required this.label,
    required this.category,
    required this.icon,
    required this.defaultProps,
    required this.defaultStyle,
    this.defaultResponsive,
    required this.propertySchema,
    required this.builder,
  });

  final String type;
  final String label;
  final String category;
  final IconData icon;
  final Map<String, dynamic> defaultProps;
  final BlockStyle defaultStyle;
  final ResponsiveStyle? defaultResponsive;
  final List<BlockProperty> propertySchema;
  final Widget Function(BlockNode node, BuildContext context) builder;

  BlockNode create(String id) => BlockNode(
    id: id,
    type: type,
    props: defaultProps,
    style: defaultStyle,
    responsive: defaultResponsive,
  );
}
