import 'package:freezed_annotation/freezed_annotation.dart';

part 'block_style.freezed.dart';
part 'block_style.g.dart';

@freezed
abstract class BlockStyle with _$BlockStyle {
  const factory BlockStyle({
    String? backgroundColor,
    String? foregroundColor,
    String? borderColor,
    String? fontFamily,
    double? fontSize,
    double? lineHeight,
    double? letterSpacing,
    double? borderWidth,
    double? borderRadius,
    double? opacity,
    double? width,
    double? height,
    BlockSpacing? padding,
    BlockSpacing? margin,
    BlockAlignment? alignment,
    Map<String, double>? breakpoints,
    Map<String, dynamic>? extra,
  }) = _BlockStyle;

  factory BlockStyle.fromJson(Map<String, dynamic> json) =>
      _$BlockStyleFromJson(json);
}

@freezed
abstract class BlockSpacing with _$BlockSpacing {
  const factory BlockSpacing({
    @Default(0) double top,
    @Default(0) double right,
    @Default(0) double bottom,
    @Default(0) double left,
  }) = _BlockSpacing;

  factory BlockSpacing.fromJson(Map<String, dynamic> json) =>
      _$BlockSpacingFromJson(json);
}

enum BlockAlignment { start, center, end, stretch }

@JsonEnum(fieldRename: FieldRename.snake)
enum BlockVisibility { visible, hidden }

@freezed
abstract class ResponsiveStyle with _$ResponsiveStyle {
  const factory ResponsiveStyle({
    BlockStyle? desktop,
    BlockStyle? tablet,
    BlockStyle? mobile,
  }) = _ResponsiveStyle;

  factory ResponsiveStyle.fromJson(Map<String, dynamic> json) =>
      _$ResponsiveStyleFromJson(json);
}
