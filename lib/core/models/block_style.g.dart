// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'block_style.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_BlockStyle _$BlockStyleFromJson(Map<String, dynamic> json) => _BlockStyle(
  backgroundColor: json['backgroundColor'] as String?,
  foregroundColor: json['foregroundColor'] as String?,
  borderColor: json['borderColor'] as String?,
  fontFamily: json['fontFamily'] as String?,
  fontSize: (json['fontSize'] as num?)?.toDouble(),
  lineHeight: (json['lineHeight'] as num?)?.toDouble(),
  letterSpacing: (json['letterSpacing'] as num?)?.toDouble(),
  borderWidth: (json['borderWidth'] as num?)?.toDouble(),
  borderRadius: (json['borderRadius'] as num?)?.toDouble(),
  opacity: (json['opacity'] as num?)?.toDouble(),
  width: (json['width'] as num?)?.toDouble(),
  height: (json['height'] as num?)?.toDouble(),
  padding: json['padding'] == null
      ? null
      : BlockSpacing.fromJson(json['padding'] as Map<String, dynamic>),
  margin: json['margin'] == null
      ? null
      : BlockSpacing.fromJson(json['margin'] as Map<String, dynamic>),
  alignment: $enumDecodeNullable(_$BlockAlignmentEnumMap, json['alignment']),
  breakpoints: (json['breakpoints'] as Map<String, dynamic>?)?.map(
    (k, e) => MapEntry(k, (e as num).toDouble()),
  ),
  extra: json['extra'] as Map<String, dynamic>?,
);

Map<String, dynamic> _$BlockStyleToJson(_BlockStyle instance) =>
    <String, dynamic>{
      'backgroundColor': instance.backgroundColor,
      'foregroundColor': instance.foregroundColor,
      'borderColor': instance.borderColor,
      'fontFamily': instance.fontFamily,
      'fontSize': instance.fontSize,
      'lineHeight': instance.lineHeight,
      'letterSpacing': instance.letterSpacing,
      'borderWidth': instance.borderWidth,
      'borderRadius': instance.borderRadius,
      'opacity': instance.opacity,
      'width': instance.width,
      'height': instance.height,
      'padding': instance.padding,
      'margin': instance.margin,
      'alignment': _$BlockAlignmentEnumMap[instance.alignment],
      'breakpoints': instance.breakpoints,
      'extra': instance.extra,
    };

const _$BlockAlignmentEnumMap = {
  BlockAlignment.start: 'start',
  BlockAlignment.center: 'center',
  BlockAlignment.end: 'end',
  BlockAlignment.stretch: 'stretch',
};

_BlockSpacing _$BlockSpacingFromJson(Map<String, dynamic> json) =>
    _BlockSpacing(
      top: (json['top'] as num?)?.toDouble() ?? 0,
      right: (json['right'] as num?)?.toDouble() ?? 0,
      bottom: (json['bottom'] as num?)?.toDouble() ?? 0,
      left: (json['left'] as num?)?.toDouble() ?? 0,
    );

Map<String, dynamic> _$BlockSpacingToJson(_BlockSpacing instance) =>
    <String, dynamic>{
      'top': instance.top,
      'right': instance.right,
      'bottom': instance.bottom,
      'left': instance.left,
    };

_ResponsiveStyle _$ResponsiveStyleFromJson(Map<String, dynamic> json) =>
    _ResponsiveStyle(
      desktop: json['desktop'] == null
          ? null
          : BlockStyle.fromJson(json['desktop'] as Map<String, dynamic>),
      tablet: json['tablet'] == null
          ? null
          : BlockStyle.fromJson(json['tablet'] as Map<String, dynamic>),
      mobile: json['mobile'] == null
          ? null
          : BlockStyle.fromJson(json['mobile'] as Map<String, dynamic>),
    );

Map<String, dynamic> _$ResponsiveStyleToJson(_ResponsiveStyle instance) =>
    <String, dynamic>{
      'desktop': instance.desktop,
      'tablet': instance.tablet,
      'mobile': instance.mobile,
    };
