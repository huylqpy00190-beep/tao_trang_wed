import 'package:freezed_annotation/freezed_annotation.dart';

import 'block_style.dart';

part 'block_node.freezed.dart';
part 'block_node.g.dart';

@freezed
abstract class BlockNode with _$BlockNode {
  const factory BlockNode({
    required String id,
    required String type,
    @Default(<String, dynamic>{}) Map<String, dynamic> props,
    @Default(BlockStyle()) BlockStyle style,
    @Default(BlockVisibility.visible) BlockVisibility visibility,
    ResponsiveStyle? responsive,
    @Default(<BlockNode>[]) List<BlockNode> children,
  }) = _BlockNode;

  factory BlockNode.fromJson(Map<String, dynamic> json) =>
      _$BlockNodeFromJson(json);
}
