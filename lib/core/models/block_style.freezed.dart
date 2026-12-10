// GENERATED CODE - DO NOT MODIFY BY HAND
// coverage:ignore-file
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'block_style.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

// dart format off
T _$identity<T>(T value) => value;

/// @nodoc
mixin _$BlockStyle {
  String? get backgroundColor;
  String? get foregroundColor;
  String? get borderColor;
  String? get fontFamily;
  double? get fontSize;
  double? get lineHeight;
  double? get letterSpacing;
  double? get borderWidth;
  double? get borderRadius;
  double? get opacity;
  double? get width;
  double? get height;
  BlockSpacing? get padding;
  BlockSpacing? get margin;
  BlockAlignment? get alignment;
  Map<String, double>? get breakpoints;
  Map<String, dynamic>? get extra;

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<BlockStyle> get copyWith =>
      _$BlockStyleCopyWithImpl<BlockStyle>(this as BlockStyle, _$identity);

  /// Serializes this BlockStyle to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is BlockStyle &&
            (identical(other.backgroundColor, backgroundColor) ||
                other.backgroundColor == backgroundColor) &&
            (identical(other.foregroundColor, foregroundColor) ||
                other.foregroundColor == foregroundColor) &&
            (identical(other.borderColor, borderColor) ||
                other.borderColor == borderColor) &&
            (identical(other.fontFamily, fontFamily) ||
                other.fontFamily == fontFamily) &&
            (identical(other.fontSize, fontSize) ||
                other.fontSize == fontSize) &&
            (identical(other.lineHeight, lineHeight) ||
                other.lineHeight == lineHeight) &&
            (identical(other.letterSpacing, letterSpacing) ||
                other.letterSpacing == letterSpacing) &&
            (identical(other.borderWidth, borderWidth) ||
                other.borderWidth == borderWidth) &&
            (identical(other.borderRadius, borderRadius) ||
                other.borderRadius == borderRadius) &&
            (identical(other.opacity, opacity) || other.opacity == opacity) &&
            (identical(other.width, width) || other.width == width) &&
            (identical(other.height, height) || other.height == height) &&
            (identical(other.padding, padding) || other.padding == padding) &&
            (identical(other.margin, margin) || other.margin == margin) &&
            (identical(other.alignment, alignment) ||
                other.alignment == alignment) &&
            const DeepCollectionEquality()
                .equals(other.breakpoints, breakpoints) &&
            const DeepCollectionEquality().equals(other.extra, extra));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      backgroundColor,
      foregroundColor,
      borderColor,
      fontFamily,
      fontSize,
      lineHeight,
      letterSpacing,
      borderWidth,
      borderRadius,
      opacity,
      width,
      height,
      padding,
      margin,
      alignment,
      const DeepCollectionEquality().hash(breakpoints),
      const DeepCollectionEquality().hash(extra));

  @override
  String toString() {
    return 'BlockStyle(backgroundColor: $backgroundColor, foregroundColor: $foregroundColor, borderColor: $borderColor, fontFamily: $fontFamily, fontSize: $fontSize, lineHeight: $lineHeight, letterSpacing: $letterSpacing, borderWidth: $borderWidth, borderRadius: $borderRadius, opacity: $opacity, width: $width, height: $height, padding: $padding, margin: $margin, alignment: $alignment, breakpoints: $breakpoints, extra: $extra)';
  }
}

/// @nodoc
abstract mixin class $BlockStyleCopyWith<$Res> {
  factory $BlockStyleCopyWith(
          BlockStyle value, $Res Function(BlockStyle) _then) =
      _$BlockStyleCopyWithImpl;
  @useResult
  $Res call(
      {String? backgroundColor,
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
      Map<String, dynamic>? extra});

  $BlockSpacingCopyWith<$Res>? get padding;
  $BlockSpacingCopyWith<$Res>? get margin;
}

/// @nodoc
class _$BlockStyleCopyWithImpl<$Res> implements $BlockStyleCopyWith<$Res> {
  _$BlockStyleCopyWithImpl(this._self, this._then);

  final BlockStyle _self;
  final $Res Function(BlockStyle) _then;

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? backgroundColor = freezed,
    Object? foregroundColor = freezed,
    Object? borderColor = freezed,
    Object? fontFamily = freezed,
    Object? fontSize = freezed,
    Object? lineHeight = freezed,
    Object? letterSpacing = freezed,
    Object? borderWidth = freezed,
    Object? borderRadius = freezed,
    Object? opacity = freezed,
    Object? width = freezed,
    Object? height = freezed,
    Object? padding = freezed,
    Object? margin = freezed,
    Object? alignment = freezed,
    Object? breakpoints = freezed,
    Object? extra = freezed,
  }) {
    return _then(_self.copyWith(
      backgroundColor: freezed == backgroundColor
          ? _self.backgroundColor
          : backgroundColor // ignore: cast_nullable_to_non_nullable
              as String?,
      foregroundColor: freezed == foregroundColor
          ? _self.foregroundColor
          : foregroundColor // ignore: cast_nullable_to_non_nullable
              as String?,
      borderColor: freezed == borderColor
          ? _self.borderColor
          : borderColor // ignore: cast_nullable_to_non_nullable
              as String?,
      fontFamily: freezed == fontFamily
          ? _self.fontFamily
          : fontFamily // ignore: cast_nullable_to_non_nullable
              as String?,
      fontSize: freezed == fontSize
          ? _self.fontSize
          : fontSize // ignore: cast_nullable_to_non_nullable
              as double?,
      lineHeight: freezed == lineHeight
          ? _self.lineHeight
          : lineHeight // ignore: cast_nullable_to_non_nullable
              as double?,
      letterSpacing: freezed == letterSpacing
          ? _self.letterSpacing
          : letterSpacing // ignore: cast_nullable_to_non_nullable
              as double?,
      borderWidth: freezed == borderWidth
          ? _self.borderWidth
          : borderWidth // ignore: cast_nullable_to_non_nullable
              as double?,
      borderRadius: freezed == borderRadius
          ? _self.borderRadius
          : borderRadius // ignore: cast_nullable_to_non_nullable
              as double?,
      opacity: freezed == opacity
          ? _self.opacity
          : opacity // ignore: cast_nullable_to_non_nullable
              as double?,
      width: freezed == width
          ? _self.width
          : width // ignore: cast_nullable_to_non_nullable
              as double?,
      height: freezed == height
          ? _self.height
          : height // ignore: cast_nullable_to_non_nullable
              as double?,
      padding: freezed == padding
          ? _self.padding
          : padding // ignore: cast_nullable_to_non_nullable
              as BlockSpacing?,
      margin: freezed == margin
          ? _self.margin
          : margin // ignore: cast_nullable_to_non_nullable
              as BlockSpacing?,
      alignment: freezed == alignment
          ? _self.alignment
          : alignment // ignore: cast_nullable_to_non_nullable
              as BlockAlignment?,
      breakpoints: freezed == breakpoints
          ? _self.breakpoints
          : breakpoints // ignore: cast_nullable_to_non_nullable
              as Map<String, double>?,
      extra: freezed == extra
          ? _self.extra
          : extra // ignore: cast_nullable_to_non_nullable
              as Map<String, dynamic>?,
    ));
  }

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockSpacingCopyWith<$Res>? get padding {
    if (_self.padding == null) {
      return null;
    }

    return $BlockSpacingCopyWith<$Res>(_self.padding!, (value) {
      return _then(_self.copyWith(padding: value));
    });
  }

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockSpacingCopyWith<$Res>? get margin {
    if (_self.margin == null) {
      return null;
    }

    return $BlockSpacingCopyWith<$Res>(_self.margin!, (value) {
      return _then(_self.copyWith(margin: value));
    });
  }
}

/// Adds pattern-matching-related methods to [BlockStyle].
extension BlockStylePatterns on BlockStyle {
  /// A variant of `map` that fallback to returning `orElse`.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case _:
  ///     return orElse();
  /// }
  /// ```

  @optionalTypeArgs
  TResult maybeMap<TResult extends Object?>(
    TResult Function(_BlockStyle value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _BlockStyle() when $default != null:
        return $default(_that);
      case _:
        return orElse();
    }
  }

  /// A `switch`-like method, using callbacks.
  ///
  /// Callbacks receives the raw object, upcasted.
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case final Subclass2 value:
  ///     return ...;
  /// }
  /// ```

  @optionalTypeArgs
  TResult map<TResult extends Object?>(
    TResult Function(_BlockStyle value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockStyle():
        return $default(_that);
      case _:
        throw StateError('Unexpected subclass');
    }
  }

  /// A variant of `map` that fallback to returning `null`.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case _:
  ///     return null;
  /// }
  /// ```

  @optionalTypeArgs
  TResult? mapOrNull<TResult extends Object?>(
    TResult? Function(_BlockStyle value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockStyle() when $default != null:
        return $default(_that);
      case _:
        return null;
    }
  }

  /// A variant of `when` that fallback to an `orElse` callback.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case _:
  ///     return orElse();
  /// }
  /// ```

  @optionalTypeArgs
  TResult maybeWhen<TResult extends Object?>(
    TResult Function(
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
            Map<String, dynamic>? extra)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _BlockStyle() when $default != null:
        return $default(
            _that.backgroundColor,
            _that.foregroundColor,
            _that.borderColor,
            _that.fontFamily,
            _that.fontSize,
            _that.lineHeight,
            _that.letterSpacing,
            _that.borderWidth,
            _that.borderRadius,
            _that.opacity,
            _that.width,
            _that.height,
            _that.padding,
            _that.margin,
            _that.alignment,
            _that.breakpoints,
            _that.extra);
      case _:
        return orElse();
    }
  }

  /// A `switch`-like method, using callbacks.
  ///
  /// As opposed to `map`, this offers destructuring.
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case Subclass2(:final field2):
  ///     return ...;
  /// }
  /// ```

  @optionalTypeArgs
  TResult when<TResult extends Object?>(
    TResult Function(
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
            Map<String, dynamic>? extra)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockStyle():
        return $default(
            _that.backgroundColor,
            _that.foregroundColor,
            _that.borderColor,
            _that.fontFamily,
            _that.fontSize,
            _that.lineHeight,
            _that.letterSpacing,
            _that.borderWidth,
            _that.borderRadius,
            _that.opacity,
            _that.width,
            _that.height,
            _that.padding,
            _that.margin,
            _that.alignment,
            _that.breakpoints,
            _that.extra);
      case _:
        throw StateError('Unexpected subclass');
    }
  }

  /// A variant of `when` that fallback to returning `null`
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case _:
  ///     return null;
  /// }
  /// ```

  @optionalTypeArgs
  TResult? whenOrNull<TResult extends Object?>(
    TResult? Function(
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
            Map<String, dynamic>? extra)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockStyle() when $default != null:
        return $default(
            _that.backgroundColor,
            _that.foregroundColor,
            _that.borderColor,
            _that.fontFamily,
            _that.fontSize,
            _that.lineHeight,
            _that.letterSpacing,
            _that.borderWidth,
            _that.borderRadius,
            _that.opacity,
            _that.width,
            _that.height,
            _that.padding,
            _that.margin,
            _that.alignment,
            _that.breakpoints,
            _that.extra);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _BlockStyle implements BlockStyle {
  const _BlockStyle(
      {this.backgroundColor,
      this.foregroundColor,
      this.borderColor,
      this.fontFamily,
      this.fontSize,
      this.lineHeight,
      this.letterSpacing,
      this.borderWidth,
      this.borderRadius,
      this.opacity,
      this.width,
      this.height,
      this.padding,
      this.margin,
      this.alignment,
      final Map<String, double>? breakpoints,
      final Map<String, dynamic>? extra})
      : _breakpoints = breakpoints,
        _extra = extra;
  factory _BlockStyle.fromJson(Map<String, dynamic> json) =>
      _$BlockStyleFromJson(json);

  @override
  final String? backgroundColor;
  @override
  final String? foregroundColor;
  @override
  final String? borderColor;
  @override
  final String? fontFamily;
  @override
  final double? fontSize;
  @override
  final double? lineHeight;
  @override
  final double? letterSpacing;
  @override
  final double? borderWidth;
  @override
  final double? borderRadius;
  @override
  final double? opacity;
  @override
  final double? width;
  @override
  final double? height;
  @override
  final BlockSpacing? padding;
  @override
  final BlockSpacing? margin;
  @override
  final BlockAlignment? alignment;
  final Map<String, double>? _breakpoints;
  @override
  Map<String, double>? get breakpoints {
    final value = _breakpoints;
    if (value == null) return null;
    if (_breakpoints is EqualUnmodifiableMapView) return _breakpoints;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableMapView(value);
  }

  final Map<String, dynamic>? _extra;
  @override
  Map<String, dynamic>? get extra {
    final value = _extra;
    if (value == null) return null;
    if (_extra is EqualUnmodifiableMapView) return _extra;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableMapView(value);
  }

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$BlockStyleCopyWith<_BlockStyle> get copyWith =>
      __$BlockStyleCopyWithImpl<_BlockStyle>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$BlockStyleToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _BlockStyle &&
            (identical(other.backgroundColor, backgroundColor) ||
                other.backgroundColor == backgroundColor) &&
            (identical(other.foregroundColor, foregroundColor) ||
                other.foregroundColor == foregroundColor) &&
            (identical(other.borderColor, borderColor) ||
                other.borderColor == borderColor) &&
            (identical(other.fontFamily, fontFamily) ||
                other.fontFamily == fontFamily) &&
            (identical(other.fontSize, fontSize) ||
                other.fontSize == fontSize) &&
            (identical(other.lineHeight, lineHeight) ||
                other.lineHeight == lineHeight) &&
            (identical(other.letterSpacing, letterSpacing) ||
                other.letterSpacing == letterSpacing) &&
            (identical(other.borderWidth, borderWidth) ||
                other.borderWidth == borderWidth) &&
            (identical(other.borderRadius, borderRadius) ||
                other.borderRadius == borderRadius) &&
            (identical(other.opacity, opacity) || other.opacity == opacity) &&
            (identical(other.width, width) || other.width == width) &&
            (identical(other.height, height) || other.height == height) &&
            (identical(other.padding, padding) || other.padding == padding) &&
            (identical(other.margin, margin) || other.margin == margin) &&
            (identical(other.alignment, alignment) ||
                other.alignment == alignment) &&
            const DeepCollectionEquality()
                .equals(other._breakpoints, _breakpoints) &&
            const DeepCollectionEquality().equals(other._extra, _extra));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      backgroundColor,
      foregroundColor,
      borderColor,
      fontFamily,
      fontSize,
      lineHeight,
      letterSpacing,
      borderWidth,
      borderRadius,
      opacity,
      width,
      height,
      padding,
      margin,
      alignment,
      const DeepCollectionEquality().hash(_breakpoints),
      const DeepCollectionEquality().hash(_extra));

  @override
  String toString() {
    return 'BlockStyle(backgroundColor: $backgroundColor, foregroundColor: $foregroundColor, borderColor: $borderColor, fontFamily: $fontFamily, fontSize: $fontSize, lineHeight: $lineHeight, letterSpacing: $letterSpacing, borderWidth: $borderWidth, borderRadius: $borderRadius, opacity: $opacity, width: $width, height: $height, padding: $padding, margin: $margin, alignment: $alignment, breakpoints: $breakpoints, extra: $extra)';
  }
}

/// @nodoc
abstract mixin class _$BlockStyleCopyWith<$Res>
    implements $BlockStyleCopyWith<$Res> {
  factory _$BlockStyleCopyWith(
          _BlockStyle value, $Res Function(_BlockStyle) _then) =
      __$BlockStyleCopyWithImpl;
  @override
  @useResult
  $Res call(
      {String? backgroundColor,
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
      Map<String, dynamic>? extra});

  @override
  $BlockSpacingCopyWith<$Res>? get padding;
  @override
  $BlockSpacingCopyWith<$Res>? get margin;
}

/// @nodoc
class __$BlockStyleCopyWithImpl<$Res> implements _$BlockStyleCopyWith<$Res> {
  __$BlockStyleCopyWithImpl(this._self, this._then);

  final _BlockStyle _self;
  final $Res Function(_BlockStyle) _then;

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? backgroundColor = freezed,
    Object? foregroundColor = freezed,
    Object? borderColor = freezed,
    Object? fontFamily = freezed,
    Object? fontSize = freezed,
    Object? lineHeight = freezed,
    Object? letterSpacing = freezed,
    Object? borderWidth = freezed,
    Object? borderRadius = freezed,
    Object? opacity = freezed,
    Object? width = freezed,
    Object? height = freezed,
    Object? padding = freezed,
    Object? margin = freezed,
    Object? alignment = freezed,
    Object? breakpoints = freezed,
    Object? extra = freezed,
  }) {
    return _then(_BlockStyle(
      backgroundColor: freezed == backgroundColor
          ? _self.backgroundColor
          : backgroundColor // ignore: cast_nullable_to_non_nullable
              as String?,
      foregroundColor: freezed == foregroundColor
          ? _self.foregroundColor
          : foregroundColor // ignore: cast_nullable_to_non_nullable
              as String?,
      borderColor: freezed == borderColor
          ? _self.borderColor
          : borderColor // ignore: cast_nullable_to_non_nullable
              as String?,
      fontFamily: freezed == fontFamily
          ? _self.fontFamily
          : fontFamily // ignore: cast_nullable_to_non_nullable
              as String?,
      fontSize: freezed == fontSize
          ? _self.fontSize
          : fontSize // ignore: cast_nullable_to_non_nullable
              as double?,
      lineHeight: freezed == lineHeight
          ? _self.lineHeight
          : lineHeight // ignore: cast_nullable_to_non_nullable
              as double?,
      letterSpacing: freezed == letterSpacing
          ? _self.letterSpacing
          : letterSpacing // ignore: cast_nullable_to_non_nullable
              as double?,
      borderWidth: freezed == borderWidth
          ? _self.borderWidth
          : borderWidth // ignore: cast_nullable_to_non_nullable
              as double?,
      borderRadius: freezed == borderRadius
          ? _self.borderRadius
          : borderRadius // ignore: cast_nullable_to_non_nullable
              as double?,
      opacity: freezed == opacity
          ? _self.opacity
          : opacity // ignore: cast_nullable_to_non_nullable
              as double?,
      width: freezed == width
          ? _self.width
          : width // ignore: cast_nullable_to_non_nullable
              as double?,
      height: freezed == height
          ? _self.height
          : height // ignore: cast_nullable_to_non_nullable
              as double?,
      padding: freezed == padding
          ? _self.padding
          : padding // ignore: cast_nullable_to_non_nullable
              as BlockSpacing?,
      margin: freezed == margin
          ? _self.margin
          : margin // ignore: cast_nullable_to_non_nullable
              as BlockSpacing?,
      alignment: freezed == alignment
          ? _self.alignment
          : alignment // ignore: cast_nullable_to_non_nullable
              as BlockAlignment?,
      breakpoints: freezed == breakpoints
          ? _self._breakpoints
          : breakpoints // ignore: cast_nullable_to_non_nullable
              as Map<String, double>?,
      extra: freezed == extra
          ? _self._extra
          : extra // ignore: cast_nullable_to_non_nullable
              as Map<String, dynamic>?,
    ));
  }

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockSpacingCopyWith<$Res>? get padding {
    if (_self.padding == null) {
      return null;
    }

    return $BlockSpacingCopyWith<$Res>(_self.padding!, (value) {
      return _then(_self.copyWith(padding: value));
    });
  }

  /// Create a copy of BlockStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockSpacingCopyWith<$Res>? get margin {
    if (_self.margin == null) {
      return null;
    }

    return $BlockSpacingCopyWith<$Res>(_self.margin!, (value) {
      return _then(_self.copyWith(margin: value));
    });
  }
}

/// @nodoc
mixin _$BlockSpacing {
  double get top;
  double get right;
  double get bottom;
  double get left;

  /// Create a copy of BlockSpacing
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $BlockSpacingCopyWith<BlockSpacing> get copyWith =>
      _$BlockSpacingCopyWithImpl<BlockSpacing>(
          this as BlockSpacing, _$identity);

  /// Serializes this BlockSpacing to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is BlockSpacing &&
            (identical(other.top, top) || other.top == top) &&
            (identical(other.right, right) || other.right == right) &&
            (identical(other.bottom, bottom) || other.bottom == bottom) &&
            (identical(other.left, left) || other.left == left));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, top, right, bottom, left);

  @override
  String toString() {
    return 'BlockSpacing(top: $top, right: $right, bottom: $bottom, left: $left)';
  }
}

/// @nodoc
abstract mixin class $BlockSpacingCopyWith<$Res> {
  factory $BlockSpacingCopyWith(
          BlockSpacing value, $Res Function(BlockSpacing) _then) =
      _$BlockSpacingCopyWithImpl;
  @useResult
  $Res call({double top, double right, double bottom, double left});
}

/// @nodoc
class _$BlockSpacingCopyWithImpl<$Res> implements $BlockSpacingCopyWith<$Res> {
  _$BlockSpacingCopyWithImpl(this._self, this._then);

  final BlockSpacing _self;
  final $Res Function(BlockSpacing) _then;

  /// Create a copy of BlockSpacing
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? top = null,
    Object? right = null,
    Object? bottom = null,
    Object? left = null,
  }) {
    return _then(_self.copyWith(
      top: null == top
          ? _self.top
          : top // ignore: cast_nullable_to_non_nullable
              as double,
      right: null == right
          ? _self.right
          : right // ignore: cast_nullable_to_non_nullable
              as double,
      bottom: null == bottom
          ? _self.bottom
          : bottom // ignore: cast_nullable_to_non_nullable
              as double,
      left: null == left
          ? _self.left
          : left // ignore: cast_nullable_to_non_nullable
              as double,
    ));
  }
}

/// Adds pattern-matching-related methods to [BlockSpacing].
extension BlockSpacingPatterns on BlockSpacing {
  /// A variant of `map` that fallback to returning `orElse`.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case _:
  ///     return orElse();
  /// }
  /// ```

  @optionalTypeArgs
  TResult maybeMap<TResult extends Object?>(
    TResult Function(_BlockSpacing value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _BlockSpacing() when $default != null:
        return $default(_that);
      case _:
        return orElse();
    }
  }

  /// A `switch`-like method, using callbacks.
  ///
  /// Callbacks receives the raw object, upcasted.
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case final Subclass2 value:
  ///     return ...;
  /// }
  /// ```

  @optionalTypeArgs
  TResult map<TResult extends Object?>(
    TResult Function(_BlockSpacing value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockSpacing():
        return $default(_that);
      case _:
        throw StateError('Unexpected subclass');
    }
  }

  /// A variant of `map` that fallback to returning `null`.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case _:
  ///     return null;
  /// }
  /// ```

  @optionalTypeArgs
  TResult? mapOrNull<TResult extends Object?>(
    TResult? Function(_BlockSpacing value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockSpacing() when $default != null:
        return $default(_that);
      case _:
        return null;
    }
  }

  /// A variant of `when` that fallback to an `orElse` callback.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case _:
  ///     return orElse();
  /// }
  /// ```

  @optionalTypeArgs
  TResult maybeWhen<TResult extends Object?>(
    TResult Function(double top, double right, double bottom, double left)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _BlockSpacing() when $default != null:
        return $default(_that.top, _that.right, _that.bottom, _that.left);
      case _:
        return orElse();
    }
  }

  /// A `switch`-like method, using callbacks.
  ///
  /// As opposed to `map`, this offers destructuring.
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case Subclass2(:final field2):
  ///     return ...;
  /// }
  /// ```

  @optionalTypeArgs
  TResult when<TResult extends Object?>(
    TResult Function(double top, double right, double bottom, double left)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockSpacing():
        return $default(_that.top, _that.right, _that.bottom, _that.left);
      case _:
        throw StateError('Unexpected subclass');
    }
  }

  /// A variant of `when` that fallback to returning `null`
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case _:
  ///     return null;
  /// }
  /// ```

  @optionalTypeArgs
  TResult? whenOrNull<TResult extends Object?>(
    TResult? Function(double top, double right, double bottom, double left)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockSpacing() when $default != null:
        return $default(_that.top, _that.right, _that.bottom, _that.left);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _BlockSpacing implements BlockSpacing {
  const _BlockSpacing(
      {this.top = 0, this.right = 0, this.bottom = 0, this.left = 0});
  factory _BlockSpacing.fromJson(Map<String, dynamic> json) =>
      _$BlockSpacingFromJson(json);

  @override
  @JsonKey()
  final double top;
  @override
  @JsonKey()
  final double right;
  @override
  @JsonKey()
  final double bottom;
  @override
  @JsonKey()
  final double left;

  /// Create a copy of BlockSpacing
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$BlockSpacingCopyWith<_BlockSpacing> get copyWith =>
      __$BlockSpacingCopyWithImpl<_BlockSpacing>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$BlockSpacingToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _BlockSpacing &&
            (identical(other.top, top) || other.top == top) &&
            (identical(other.right, right) || other.right == right) &&
            (identical(other.bottom, bottom) || other.bottom == bottom) &&
            (identical(other.left, left) || other.left == left));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, top, right, bottom, left);

  @override
  String toString() {
    return 'BlockSpacing(top: $top, right: $right, bottom: $bottom, left: $left)';
  }
}

/// @nodoc
abstract mixin class _$BlockSpacingCopyWith<$Res>
    implements $BlockSpacingCopyWith<$Res> {
  factory _$BlockSpacingCopyWith(
          _BlockSpacing value, $Res Function(_BlockSpacing) _then) =
      __$BlockSpacingCopyWithImpl;
  @override
  @useResult
  $Res call({double top, double right, double bottom, double left});
}

/// @nodoc
class __$BlockSpacingCopyWithImpl<$Res>
    implements _$BlockSpacingCopyWith<$Res> {
  __$BlockSpacingCopyWithImpl(this._self, this._then);

  final _BlockSpacing _self;
  final $Res Function(_BlockSpacing) _then;

  /// Create a copy of BlockSpacing
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? top = null,
    Object? right = null,
    Object? bottom = null,
    Object? left = null,
  }) {
    return _then(_BlockSpacing(
      top: null == top
          ? _self.top
          : top // ignore: cast_nullable_to_non_nullable
              as double,
      right: null == right
          ? _self.right
          : right // ignore: cast_nullable_to_non_nullable
              as double,
      bottom: null == bottom
          ? _self.bottom
          : bottom // ignore: cast_nullable_to_non_nullable
              as double,
      left: null == left
          ? _self.left
          : left // ignore: cast_nullable_to_non_nullable
              as double,
    ));
  }
}

/// @nodoc
mixin _$ResponsiveStyle {
  BlockStyle? get desktop;
  BlockStyle? get tablet;
  BlockStyle? get mobile;

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $ResponsiveStyleCopyWith<ResponsiveStyle> get copyWith =>
      _$ResponsiveStyleCopyWithImpl<ResponsiveStyle>(
          this as ResponsiveStyle, _$identity);

  /// Serializes this ResponsiveStyle to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is ResponsiveStyle &&
            (identical(other.desktop, desktop) || other.desktop == desktop) &&
            (identical(other.tablet, tablet) || other.tablet == tablet) &&
            (identical(other.mobile, mobile) || other.mobile == mobile));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, desktop, tablet, mobile);

  @override
  String toString() {
    return 'ResponsiveStyle(desktop: $desktop, tablet: $tablet, mobile: $mobile)';
  }
}

/// @nodoc
abstract mixin class $ResponsiveStyleCopyWith<$Res> {
  factory $ResponsiveStyleCopyWith(
          ResponsiveStyle value, $Res Function(ResponsiveStyle) _then) =
      _$ResponsiveStyleCopyWithImpl;
  @useResult
  $Res call({BlockStyle? desktop, BlockStyle? tablet, BlockStyle? mobile});

  $BlockStyleCopyWith<$Res>? get desktop;
  $BlockStyleCopyWith<$Res>? get tablet;
  $BlockStyleCopyWith<$Res>? get mobile;
}

/// @nodoc
class _$ResponsiveStyleCopyWithImpl<$Res>
    implements $ResponsiveStyleCopyWith<$Res> {
  _$ResponsiveStyleCopyWithImpl(this._self, this._then);

  final ResponsiveStyle _self;
  final $Res Function(ResponsiveStyle) _then;

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? desktop = freezed,
    Object? tablet = freezed,
    Object? mobile = freezed,
  }) {
    return _then(_self.copyWith(
      desktop: freezed == desktop
          ? _self.desktop
          : desktop // ignore: cast_nullable_to_non_nullable
              as BlockStyle?,
      tablet: freezed == tablet
          ? _self.tablet
          : tablet // ignore: cast_nullable_to_non_nullable
              as BlockStyle?,
      mobile: freezed == mobile
          ? _self.mobile
          : mobile // ignore: cast_nullable_to_non_nullable
              as BlockStyle?,
    ));
  }

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res>? get desktop {
    if (_self.desktop == null) {
      return null;
    }

    return $BlockStyleCopyWith<$Res>(_self.desktop!, (value) {
      return _then(_self.copyWith(desktop: value));
    });
  }

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res>? get tablet {
    if (_self.tablet == null) {
      return null;
    }

    return $BlockStyleCopyWith<$Res>(_self.tablet!, (value) {
      return _then(_self.copyWith(tablet: value));
    });
  }

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res>? get mobile {
    if (_self.mobile == null) {
      return null;
    }

    return $BlockStyleCopyWith<$Res>(_self.mobile!, (value) {
      return _then(_self.copyWith(mobile: value));
    });
  }
}

/// Adds pattern-matching-related methods to [ResponsiveStyle].
extension ResponsiveStylePatterns on ResponsiveStyle {
  /// A variant of `map` that fallback to returning `orElse`.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case _:
  ///     return orElse();
  /// }
  /// ```

  @optionalTypeArgs
  TResult maybeMap<TResult extends Object?>(
    TResult Function(_ResponsiveStyle value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _ResponsiveStyle() when $default != null:
        return $default(_that);
      case _:
        return orElse();
    }
  }

  /// A `switch`-like method, using callbacks.
  ///
  /// Callbacks receives the raw object, upcasted.
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case final Subclass2 value:
  ///     return ...;
  /// }
  /// ```

  @optionalTypeArgs
  TResult map<TResult extends Object?>(
    TResult Function(_ResponsiveStyle value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _ResponsiveStyle():
        return $default(_that);
      case _:
        throw StateError('Unexpected subclass');
    }
  }

  /// A variant of `map` that fallback to returning `null`.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case final Subclass value:
  ///     return ...;
  ///   case _:
  ///     return null;
  /// }
  /// ```

  @optionalTypeArgs
  TResult? mapOrNull<TResult extends Object?>(
    TResult? Function(_ResponsiveStyle value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _ResponsiveStyle() when $default != null:
        return $default(_that);
      case _:
        return null;
    }
  }

  /// A variant of `when` that fallback to an `orElse` callback.
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case _:
  ///     return orElse();
  /// }
  /// ```

  @optionalTypeArgs
  TResult maybeWhen<TResult extends Object?>(
    TResult Function(
            BlockStyle? desktop, BlockStyle? tablet, BlockStyle? mobile)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _ResponsiveStyle() when $default != null:
        return $default(_that.desktop, _that.tablet, _that.mobile);
      case _:
        return orElse();
    }
  }

  /// A `switch`-like method, using callbacks.
  ///
  /// As opposed to `map`, this offers destructuring.
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case Subclass2(:final field2):
  ///     return ...;
  /// }
  /// ```

  @optionalTypeArgs
  TResult when<TResult extends Object?>(
    TResult Function(
            BlockStyle? desktop, BlockStyle? tablet, BlockStyle? mobile)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _ResponsiveStyle():
        return $default(_that.desktop, _that.tablet, _that.mobile);
      case _:
        throw StateError('Unexpected subclass');
    }
  }

  /// A variant of `when` that fallback to returning `null`
  ///
  /// It is equivalent to doing:
  /// ```dart
  /// switch (sealedClass) {
  ///   case Subclass(:final field):
  ///     return ...;
  ///   case _:
  ///     return null;
  /// }
  /// ```

  @optionalTypeArgs
  TResult? whenOrNull<TResult extends Object?>(
    TResult? Function(
            BlockStyle? desktop, BlockStyle? tablet, BlockStyle? mobile)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _ResponsiveStyle() when $default != null:
        return $default(_that.desktop, _that.tablet, _that.mobile);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _ResponsiveStyle implements ResponsiveStyle {
  const _ResponsiveStyle({this.desktop, this.tablet, this.mobile});
  factory _ResponsiveStyle.fromJson(Map<String, dynamic> json) =>
      _$ResponsiveStyleFromJson(json);

  @override
  final BlockStyle? desktop;
  @override
  final BlockStyle? tablet;
  @override
  final BlockStyle? mobile;

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$ResponsiveStyleCopyWith<_ResponsiveStyle> get copyWith =>
      __$ResponsiveStyleCopyWithImpl<_ResponsiveStyle>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$ResponsiveStyleToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _ResponsiveStyle &&
            (identical(other.desktop, desktop) || other.desktop == desktop) &&
            (identical(other.tablet, tablet) || other.tablet == tablet) &&
            (identical(other.mobile, mobile) || other.mobile == mobile));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, desktop, tablet, mobile);

  @override
  String toString() {
    return 'ResponsiveStyle(desktop: $desktop, tablet: $tablet, mobile: $mobile)';
  }
}

/// @nodoc
abstract mixin class _$ResponsiveStyleCopyWith<$Res>
    implements $ResponsiveStyleCopyWith<$Res> {
  factory _$ResponsiveStyleCopyWith(
          _ResponsiveStyle value, $Res Function(_ResponsiveStyle) _then) =
      __$ResponsiveStyleCopyWithImpl;
  @override
  @useResult
  $Res call({BlockStyle? desktop, BlockStyle? tablet, BlockStyle? mobile});

  @override
  $BlockStyleCopyWith<$Res>? get desktop;
  @override
  $BlockStyleCopyWith<$Res>? get tablet;
  @override
  $BlockStyleCopyWith<$Res>? get mobile;
}

/// @nodoc
class __$ResponsiveStyleCopyWithImpl<$Res>
    implements _$ResponsiveStyleCopyWith<$Res> {
  __$ResponsiveStyleCopyWithImpl(this._self, this._then);

  final _ResponsiveStyle _self;
  final $Res Function(_ResponsiveStyle) _then;

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? desktop = freezed,
    Object? tablet = freezed,
    Object? mobile = freezed,
  }) {
    return _then(_ResponsiveStyle(
      desktop: freezed == desktop
          ? _self.desktop
          : desktop // ignore: cast_nullable_to_non_nullable
              as BlockStyle?,
      tablet: freezed == tablet
          ? _self.tablet
          : tablet // ignore: cast_nullable_to_non_nullable
              as BlockStyle?,
      mobile: freezed == mobile
          ? _self.mobile
          : mobile // ignore: cast_nullable_to_non_nullable
              as BlockStyle?,
    ));
  }

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res>? get desktop {
    if (_self.desktop == null) {
      return null;
    }

    return $BlockStyleCopyWith<$Res>(_self.desktop!, (value) {
      return _then(_self.copyWith(desktop: value));
    });
  }

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res>? get tablet {
    if (_self.tablet == null) {
      return null;
    }

    return $BlockStyleCopyWith<$Res>(_self.tablet!, (value) {
      return _then(_self.copyWith(tablet: value));
    });
  }

  /// Create a copy of ResponsiveStyle
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res>? get mobile {
    if (_self.mobile == null) {
      return null;
    }

    return $BlockStyleCopyWith<$Res>(_self.mobile!, (value) {
      return _then(_self.copyWith(mobile: value));
    });
  }
}

// dart format on
