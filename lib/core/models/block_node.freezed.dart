// GENERATED CODE - DO NOT MODIFY BY HAND
// coverage:ignore-file
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'block_node.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

// dart format off
T _$identity<T>(T value) => value;

/// @nodoc
mixin _$BlockNode {
  String get id;
  String get type;
  Map<String, dynamic> get props;
  BlockStyle get style;
  BlockVisibility get visibility;
  ResponsiveStyle? get responsive;
  List<BlockNode> get children;

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $BlockNodeCopyWith<BlockNode> get copyWith =>
      _$BlockNodeCopyWithImpl<BlockNode>(this as BlockNode, _$identity);

  /// Serializes this BlockNode to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is BlockNode &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.type, type) || other.type == type) &&
            const DeepCollectionEquality().equals(other.props, props) &&
            (identical(other.style, style) || other.style == style) &&
            (identical(other.visibility, visibility) ||
                other.visibility == visibility) &&
            (identical(other.responsive, responsive) ||
                other.responsive == responsive) &&
            const DeepCollectionEquality().equals(other.children, children));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      type,
      const DeepCollectionEquality().hash(props),
      style,
      visibility,
      responsive,
      const DeepCollectionEquality().hash(children));

  @override
  String toString() {
    return 'BlockNode(id: $id, type: $type, props: $props, style: $style, visibility: $visibility, responsive: $responsive, children: $children)';
  }
}

/// @nodoc
abstract mixin class $BlockNodeCopyWith<$Res> {
  factory $BlockNodeCopyWith(BlockNode value, $Res Function(BlockNode) _then) =
      _$BlockNodeCopyWithImpl;
  @useResult
  $Res call(
      {String id,
      String type,
      Map<String, dynamic> props,
      BlockStyle style,
      BlockVisibility visibility,
      ResponsiveStyle? responsive,
      List<BlockNode> children});

  $BlockStyleCopyWith<$Res> get style;
  $ResponsiveStyleCopyWith<$Res>? get responsive;
}

/// @nodoc
class _$BlockNodeCopyWithImpl<$Res> implements $BlockNodeCopyWith<$Res> {
  _$BlockNodeCopyWithImpl(this._self, this._then);

  final BlockNode _self;
  final $Res Function(BlockNode) _then;

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? type = null,
    Object? props = null,
    Object? style = null,
    Object? visibility = null,
    Object? responsive = freezed,
    Object? children = null,
  }) {
    return _then(_self.copyWith(
      id: null == id
          ? _self.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      type: null == type
          ? _self.type
          : type // ignore: cast_nullable_to_non_nullable
              as String,
      props: null == props
          ? _self.props
          : props // ignore: cast_nullable_to_non_nullable
              as Map<String, dynamic>,
      style: null == style
          ? _self.style
          : style // ignore: cast_nullable_to_non_nullable
              as BlockStyle,
      visibility: null == visibility
          ? _self.visibility
          : visibility // ignore: cast_nullable_to_non_nullable
              as BlockVisibility,
      responsive: freezed == responsive
          ? _self.responsive
          : responsive // ignore: cast_nullable_to_non_nullable
              as ResponsiveStyle?,
      children: null == children
          ? _self.children
          : children // ignore: cast_nullable_to_non_nullable
              as List<BlockNode>,
    ));
  }

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res> get style {
    return $BlockStyleCopyWith<$Res>(_self.style, (value) {
      return _then(_self.copyWith(style: value));
    });
  }

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $ResponsiveStyleCopyWith<$Res>? get responsive {
    if (_self.responsive == null) {
      return null;
    }

    return $ResponsiveStyleCopyWith<$Res>(_self.responsive!, (value) {
      return _then(_self.copyWith(responsive: value));
    });
  }
}

/// Adds pattern-matching-related methods to [BlockNode].
extension BlockNodePatterns on BlockNode {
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
    TResult Function(_BlockNode value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _BlockNode() when $default != null:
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
    TResult Function(_BlockNode value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockNode():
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
    TResult? Function(_BlockNode value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockNode() when $default != null:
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
            String id,
            String type,
            Map<String, dynamic> props,
            BlockStyle style,
            BlockVisibility visibility,
            ResponsiveStyle? responsive,
            List<BlockNode> children)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _BlockNode() when $default != null:
        return $default(_that.id, _that.type, _that.props, _that.style,
            _that.visibility, _that.responsive, _that.children);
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
            String id,
            String type,
            Map<String, dynamic> props,
            BlockStyle style,
            BlockVisibility visibility,
            ResponsiveStyle? responsive,
            List<BlockNode> children)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockNode():
        return $default(_that.id, _that.type, _that.props, _that.style,
            _that.visibility, _that.responsive, _that.children);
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
            String id,
            String type,
            Map<String, dynamic> props,
            BlockStyle style,
            BlockVisibility visibility,
            ResponsiveStyle? responsive,
            List<BlockNode> children)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _BlockNode() when $default != null:
        return $default(_that.id, _that.type, _that.props, _that.style,
            _that.visibility, _that.responsive, _that.children);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _BlockNode implements BlockNode {
  const _BlockNode(
      {required this.id,
      required this.type,
      final Map<String, dynamic> props = const <String, dynamic>{},
      this.style = const BlockStyle(),
      this.visibility = BlockVisibility.visible,
      this.responsive,
      final List<BlockNode> children = const <BlockNode>[]})
      : _props = props,
        _children = children;
  factory _BlockNode.fromJson(Map<String, dynamic> json) =>
      _$BlockNodeFromJson(json);

  @override
  final String id;
  @override
  final String type;
  final Map<String, dynamic> _props;
  @override
  @JsonKey()
  Map<String, dynamic> get props {
    if (_props is EqualUnmodifiableMapView) return _props;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableMapView(_props);
  }

  @override
  @JsonKey()
  final BlockStyle style;
  @override
  @JsonKey()
  final BlockVisibility visibility;
  @override
  final ResponsiveStyle? responsive;
  final List<BlockNode> _children;
  @override
  @JsonKey()
  List<BlockNode> get children {
    if (_children is EqualUnmodifiableListView) return _children;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_children);
  }

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$BlockNodeCopyWith<_BlockNode> get copyWith =>
      __$BlockNodeCopyWithImpl<_BlockNode>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$BlockNodeToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _BlockNode &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.type, type) || other.type == type) &&
            const DeepCollectionEquality().equals(other._props, _props) &&
            (identical(other.style, style) || other.style == style) &&
            (identical(other.visibility, visibility) ||
                other.visibility == visibility) &&
            (identical(other.responsive, responsive) ||
                other.responsive == responsive) &&
            const DeepCollectionEquality().equals(other._children, _children));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      type,
      const DeepCollectionEquality().hash(_props),
      style,
      visibility,
      responsive,
      const DeepCollectionEquality().hash(_children));

  @override
  String toString() {
    return 'BlockNode(id: $id, type: $type, props: $props, style: $style, visibility: $visibility, responsive: $responsive, children: $children)';
  }
}

/// @nodoc
abstract mixin class _$BlockNodeCopyWith<$Res>
    implements $BlockNodeCopyWith<$Res> {
  factory _$BlockNodeCopyWith(
          _BlockNode value, $Res Function(_BlockNode) _then) =
      __$BlockNodeCopyWithImpl;
  @override
  @useResult
  $Res call(
      {String id,
      String type,
      Map<String, dynamic> props,
      BlockStyle style,
      BlockVisibility visibility,
      ResponsiveStyle? responsive,
      List<BlockNode> children});

  @override
  $BlockStyleCopyWith<$Res> get style;
  @override
  $ResponsiveStyleCopyWith<$Res>? get responsive;
}

/// @nodoc
class __$BlockNodeCopyWithImpl<$Res> implements _$BlockNodeCopyWith<$Res> {
  __$BlockNodeCopyWithImpl(this._self, this._then);

  final _BlockNode _self;
  final $Res Function(_BlockNode) _then;

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? id = null,
    Object? type = null,
    Object? props = null,
    Object? style = null,
    Object? visibility = null,
    Object? responsive = freezed,
    Object? children = null,
  }) {
    return _then(_BlockNode(
      id: null == id
          ? _self.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      type: null == type
          ? _self.type
          : type // ignore: cast_nullable_to_non_nullable
              as String,
      props: null == props
          ? _self._props
          : props // ignore: cast_nullable_to_non_nullable
              as Map<String, dynamic>,
      style: null == style
          ? _self.style
          : style // ignore: cast_nullable_to_non_nullable
              as BlockStyle,
      visibility: null == visibility
          ? _self.visibility
          : visibility // ignore: cast_nullable_to_non_nullable
              as BlockVisibility,
      responsive: freezed == responsive
          ? _self.responsive
          : responsive // ignore: cast_nullable_to_non_nullable
              as ResponsiveStyle?,
      children: null == children
          ? _self._children
          : children // ignore: cast_nullable_to_non_nullable
              as List<BlockNode>,
    ));
  }

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $BlockStyleCopyWith<$Res> get style {
    return $BlockStyleCopyWith<$Res>(_self.style, (value) {
      return _then(_self.copyWith(style: value));
    });
  }

  /// Create a copy of BlockNode
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $ResponsiveStyleCopyWith<$Res>? get responsive {
    if (_self.responsive == null) {
      return null;
    }

    return $ResponsiveStyleCopyWith<$Res>(_self.responsive!, (value) {
      return _then(_self.copyWith(responsive: value));
    });
  }
}

// dart format on
