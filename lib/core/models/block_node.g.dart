// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'block_node.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_BlockNode _$BlockNodeFromJson(Map<String, dynamic> json) => _BlockNode(
      id: json['id'] as String,
      type: json['type'] as String,
      props:
          json['props'] as Map<String, dynamic>? ?? const <String, dynamic>{},
      style: json['style'] == null
          ? const BlockStyle()
          : BlockStyle.fromJson(json['style'] as Map<String, dynamic>),
      visibility:
          $enumDecodeNullable(_$BlockVisibilityEnumMap, json['visibility']) ??
              BlockVisibility.visible,
      responsive: json['responsive'] == null
          ? null
          : ResponsiveStyle.fromJson(
              json['responsive'] as Map<String, dynamic>),
      children: (json['children'] as List<dynamic>?)
              ?.map((e) => BlockNode.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const <BlockNode>[],
    );

Map<String, dynamic> _$BlockNodeToJson(_BlockNode instance) =>
    <String, dynamic>{
      'id': instance.id,
      'type': instance.type,
      'props': instance.props,
      'style': instance.style,
      'visibility': _$BlockVisibilityEnumMap[instance.visibility]!,
      'responsive': instance.responsive,
      'children': instance.children,
    };

const _$BlockVisibilityEnumMap = {
  BlockVisibility.visible: 'visible',
  BlockVisibility.hidden: 'hidden',
};
