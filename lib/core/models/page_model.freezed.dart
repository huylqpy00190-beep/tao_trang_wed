// GENERATED CODE - DO NOT MODIFY BY HAND
// coverage:ignore-file
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'page_model.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

// dart format off
T _$identity<T>(T value) => value;

/// @nodoc
mixin _$PageModel {
  String get id;
  String get tenantId;
  String get siteId;
  String get title;
  String get slug;
  String get status;
  bool get isHome;
  int get sortOrder;
  int get schemaVersion;
  List<SectionModel> get sections;
  PageSeo get seo;
  PageSettings get settings;
  DateTime? get createdAt;
  DateTime? get updatedAt;

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $PageModelCopyWith<PageModel> get copyWith =>
      _$PageModelCopyWithImpl<PageModel>(this as PageModel, _$identity);

  /// Serializes this PageModel to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is PageModel &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.tenantId, tenantId) ||
                other.tenantId == tenantId) &&
            (identical(other.siteId, siteId) || other.siteId == siteId) &&
            (identical(other.title, title) || other.title == title) &&
            (identical(other.slug, slug) || other.slug == slug) &&
            (identical(other.status, status) || other.status == status) &&
            (identical(other.isHome, isHome) || other.isHome == isHome) &&
            (identical(other.sortOrder, sortOrder) ||
                other.sortOrder == sortOrder) &&
            (identical(other.schemaVersion, schemaVersion) ||
                other.schemaVersion == schemaVersion) &&
            const DeepCollectionEquality().equals(other.sections, sections) &&
            (identical(other.seo, seo) || other.seo == seo) &&
            (identical(other.settings, settings) ||
                other.settings == settings) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      tenantId,
      siteId,
      title,
      slug,
      status,
      isHome,
      sortOrder,
      schemaVersion,
      const DeepCollectionEquality().hash(sections),
      seo,
      settings,
      createdAt,
      updatedAt);

  @override
  String toString() {
    return 'PageModel(id: $id, tenantId: $tenantId, siteId: $siteId, title: $title, slug: $slug, status: $status, isHome: $isHome, sortOrder: $sortOrder, schemaVersion: $schemaVersion, sections: $sections, seo: $seo, settings: $settings, createdAt: $createdAt, updatedAt: $updatedAt)';
  }
}

/// @nodoc
abstract mixin class $PageModelCopyWith<$Res> {
  factory $PageModelCopyWith(PageModel value, $Res Function(PageModel) _then) =
      _$PageModelCopyWithImpl;
  @useResult
  $Res call(
      {String id,
      String tenantId,
      String siteId,
      String title,
      String slug,
      String status,
      bool isHome,
      int sortOrder,
      int schemaVersion,
      List<SectionModel> sections,
      PageSeo seo,
      PageSettings settings,
      DateTime? createdAt,
      DateTime? updatedAt});

  $PageSeoCopyWith<$Res> get seo;
  $PageSettingsCopyWith<$Res> get settings;
}

/// @nodoc
class _$PageModelCopyWithImpl<$Res> implements $PageModelCopyWith<$Res> {
  _$PageModelCopyWithImpl(this._self, this._then);

  final PageModel _self;
  final $Res Function(PageModel) _then;

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? tenantId = null,
    Object? siteId = null,
    Object? title = null,
    Object? slug = null,
    Object? status = null,
    Object? isHome = null,
    Object? sortOrder = null,
    Object? schemaVersion = null,
    Object? sections = null,
    Object? seo = null,
    Object? settings = null,
    Object? createdAt = freezed,
    Object? updatedAt = freezed,
  }) {
    return _then(_self.copyWith(
      id: null == id
          ? _self.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      tenantId: null == tenantId
          ? _self.tenantId
          : tenantId // ignore: cast_nullable_to_non_nullable
              as String,
      siteId: null == siteId
          ? _self.siteId
          : siteId // ignore: cast_nullable_to_non_nullable
              as String,
      title: null == title
          ? _self.title
          : title // ignore: cast_nullable_to_non_nullable
              as String,
      slug: null == slug
          ? _self.slug
          : slug // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _self.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      isHome: null == isHome
          ? _self.isHome
          : isHome // ignore: cast_nullable_to_non_nullable
              as bool,
      sortOrder: null == sortOrder
          ? _self.sortOrder
          : sortOrder // ignore: cast_nullable_to_non_nullable
              as int,
      schemaVersion: null == schemaVersion
          ? _self.schemaVersion
          : schemaVersion // ignore: cast_nullable_to_non_nullable
              as int,
      sections: null == sections
          ? _self.sections
          : sections // ignore: cast_nullable_to_non_nullable
              as List<SectionModel>,
      seo: null == seo
          ? _self.seo
          : seo // ignore: cast_nullable_to_non_nullable
              as PageSeo,
      settings: null == settings
          ? _self.settings
          : settings // ignore: cast_nullable_to_non_nullable
              as PageSettings,
      createdAt: freezed == createdAt
          ? _self.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      updatedAt: freezed == updatedAt
          ? _self.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
    ));
  }

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $PageSeoCopyWith<$Res> get seo {
    return $PageSeoCopyWith<$Res>(_self.seo, (value) {
      return _then(_self.copyWith(seo: value));
    });
  }

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $PageSettingsCopyWith<$Res> get settings {
    return $PageSettingsCopyWith<$Res>(_self.settings, (value) {
      return _then(_self.copyWith(settings: value));
    });
  }
}

/// Adds pattern-matching-related methods to [PageModel].
extension PageModelPatterns on PageModel {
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
    TResult Function(_PageModel value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _PageModel() when $default != null:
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
    TResult Function(_PageModel value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageModel():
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
    TResult? Function(_PageModel value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageModel() when $default != null:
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
            String tenantId,
            String siteId,
            String title,
            String slug,
            String status,
            bool isHome,
            int sortOrder,
            int schemaVersion,
            List<SectionModel> sections,
            PageSeo seo,
            PageSettings settings,
            DateTime? createdAt,
            DateTime? updatedAt)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _PageModel() when $default != null:
        return $default(
            _that.id,
            _that.tenantId,
            _that.siteId,
            _that.title,
            _that.slug,
            _that.status,
            _that.isHome,
            _that.sortOrder,
            _that.schemaVersion,
            _that.sections,
            _that.seo,
            _that.settings,
            _that.createdAt,
            _that.updatedAt);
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
            String tenantId,
            String siteId,
            String title,
            String slug,
            String status,
            bool isHome,
            int sortOrder,
            int schemaVersion,
            List<SectionModel> sections,
            PageSeo seo,
            PageSettings settings,
            DateTime? createdAt,
            DateTime? updatedAt)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageModel():
        return $default(
            _that.id,
            _that.tenantId,
            _that.siteId,
            _that.title,
            _that.slug,
            _that.status,
            _that.isHome,
            _that.sortOrder,
            _that.schemaVersion,
            _that.sections,
            _that.seo,
            _that.settings,
            _that.createdAt,
            _that.updatedAt);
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
            String tenantId,
            String siteId,
            String title,
            String slug,
            String status,
            bool isHome,
            int sortOrder,
            int schemaVersion,
            List<SectionModel> sections,
            PageSeo seo,
            PageSettings settings,
            DateTime? createdAt,
            DateTime? updatedAt)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageModel() when $default != null:
        return $default(
            _that.id,
            _that.tenantId,
            _that.siteId,
            _that.title,
            _that.slug,
            _that.status,
            _that.isHome,
            _that.sortOrder,
            _that.schemaVersion,
            _that.sections,
            _that.seo,
            _that.settings,
            _that.createdAt,
            _that.updatedAt);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _PageModel implements PageModel {
  const _PageModel(
      {required this.id,
      required this.tenantId,
      required this.siteId,
      required this.title,
      required this.slug,
      this.status = 'draft',
      this.isHome = false,
      this.sortOrder = 0,
      this.schemaVersion = 1,
      final List<SectionModel> sections = const <SectionModel>[],
      this.seo = const PageSeo(),
      this.settings = const PageSettings(),
      this.createdAt,
      this.updatedAt})
      : _sections = sections;
  factory _PageModel.fromJson(Map<String, dynamic> json) =>
      _$PageModelFromJson(json);

  @override
  final String id;
  @override
  final String tenantId;
  @override
  final String siteId;
  @override
  final String title;
  @override
  final String slug;
  @override
  @JsonKey()
  final String status;
  @override
  @JsonKey()
  final bool isHome;
  @override
  @JsonKey()
  final int sortOrder;
  @override
  @JsonKey()
  final int schemaVersion;
  final List<SectionModel> _sections;
  @override
  @JsonKey()
  List<SectionModel> get sections {
    if (_sections is EqualUnmodifiableListView) return _sections;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_sections);
  }

  @override
  @JsonKey()
  final PageSeo seo;
  @override
  @JsonKey()
  final PageSettings settings;
  @override
  final DateTime? createdAt;
  @override
  final DateTime? updatedAt;

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$PageModelCopyWith<_PageModel> get copyWith =>
      __$PageModelCopyWithImpl<_PageModel>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$PageModelToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _PageModel &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.tenantId, tenantId) ||
                other.tenantId == tenantId) &&
            (identical(other.siteId, siteId) || other.siteId == siteId) &&
            (identical(other.title, title) || other.title == title) &&
            (identical(other.slug, slug) || other.slug == slug) &&
            (identical(other.status, status) || other.status == status) &&
            (identical(other.isHome, isHome) || other.isHome == isHome) &&
            (identical(other.sortOrder, sortOrder) ||
                other.sortOrder == sortOrder) &&
            (identical(other.schemaVersion, schemaVersion) ||
                other.schemaVersion == schemaVersion) &&
            const DeepCollectionEquality().equals(other._sections, _sections) &&
            (identical(other.seo, seo) || other.seo == seo) &&
            (identical(other.settings, settings) ||
                other.settings == settings) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      tenantId,
      siteId,
      title,
      slug,
      status,
      isHome,
      sortOrder,
      schemaVersion,
      const DeepCollectionEquality().hash(_sections),
      seo,
      settings,
      createdAt,
      updatedAt);

  @override
  String toString() {
    return 'PageModel(id: $id, tenantId: $tenantId, siteId: $siteId, title: $title, slug: $slug, status: $status, isHome: $isHome, sortOrder: $sortOrder, schemaVersion: $schemaVersion, sections: $sections, seo: $seo, settings: $settings, createdAt: $createdAt, updatedAt: $updatedAt)';
  }
}

/// @nodoc
abstract mixin class _$PageModelCopyWith<$Res>
    implements $PageModelCopyWith<$Res> {
  factory _$PageModelCopyWith(
          _PageModel value, $Res Function(_PageModel) _then) =
      __$PageModelCopyWithImpl;
  @override
  @useResult
  $Res call(
      {String id,
      String tenantId,
      String siteId,
      String title,
      String slug,
      String status,
      bool isHome,
      int sortOrder,
      int schemaVersion,
      List<SectionModel> sections,
      PageSeo seo,
      PageSettings settings,
      DateTime? createdAt,
      DateTime? updatedAt});

  @override
  $PageSeoCopyWith<$Res> get seo;
  @override
  $PageSettingsCopyWith<$Res> get settings;
}

/// @nodoc
class __$PageModelCopyWithImpl<$Res> implements _$PageModelCopyWith<$Res> {
  __$PageModelCopyWithImpl(this._self, this._then);

  final _PageModel _self;
  final $Res Function(_PageModel) _then;

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? id = null,
    Object? tenantId = null,
    Object? siteId = null,
    Object? title = null,
    Object? slug = null,
    Object? status = null,
    Object? isHome = null,
    Object? sortOrder = null,
    Object? schemaVersion = null,
    Object? sections = null,
    Object? seo = null,
    Object? settings = null,
    Object? createdAt = freezed,
    Object? updatedAt = freezed,
  }) {
    return _then(_PageModel(
      id: null == id
          ? _self.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      tenantId: null == tenantId
          ? _self.tenantId
          : tenantId // ignore: cast_nullable_to_non_nullable
              as String,
      siteId: null == siteId
          ? _self.siteId
          : siteId // ignore: cast_nullable_to_non_nullable
              as String,
      title: null == title
          ? _self.title
          : title // ignore: cast_nullable_to_non_nullable
              as String,
      slug: null == slug
          ? _self.slug
          : slug // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _self.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      isHome: null == isHome
          ? _self.isHome
          : isHome // ignore: cast_nullable_to_non_nullable
              as bool,
      sortOrder: null == sortOrder
          ? _self.sortOrder
          : sortOrder // ignore: cast_nullable_to_non_nullable
              as int,
      schemaVersion: null == schemaVersion
          ? _self.schemaVersion
          : schemaVersion // ignore: cast_nullable_to_non_nullable
              as int,
      sections: null == sections
          ? _self._sections
          : sections // ignore: cast_nullable_to_non_nullable
              as List<SectionModel>,
      seo: null == seo
          ? _self.seo
          : seo // ignore: cast_nullable_to_non_nullable
              as PageSeo,
      settings: null == settings
          ? _self.settings
          : settings // ignore: cast_nullable_to_non_nullable
              as PageSettings,
      createdAt: freezed == createdAt
          ? _self.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      updatedAt: freezed == updatedAt
          ? _self.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
    ));
  }

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $PageSeoCopyWith<$Res> get seo {
    return $PageSeoCopyWith<$Res>(_self.seo, (value) {
      return _then(_self.copyWith(seo: value));
    });
  }

  /// Create a copy of PageModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $PageSettingsCopyWith<$Res> get settings {
    return $PageSettingsCopyWith<$Res>(_self.settings, (value) {
      return _then(_self.copyWith(settings: value));
    });
  }
}

/// @nodoc
mixin _$SectionModel {
  String get id;
  bool get visible;
  List<BlockNode> get children;
  ResponsiveStyle? get responsive;

  /// Create a copy of SectionModel
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $SectionModelCopyWith<SectionModel> get copyWith =>
      _$SectionModelCopyWithImpl<SectionModel>(
          this as SectionModel, _$identity);

  /// Serializes this SectionModel to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is SectionModel &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.visible, visible) || other.visible == visible) &&
            const DeepCollectionEquality().equals(other.children, children) &&
            (identical(other.responsive, responsive) ||
                other.responsive == responsive));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, id, visible,
      const DeepCollectionEquality().hash(children), responsive);

  @override
  String toString() {
    return 'SectionModel(id: $id, visible: $visible, children: $children, responsive: $responsive)';
  }
}

/// @nodoc
abstract mixin class $SectionModelCopyWith<$Res> {
  factory $SectionModelCopyWith(
          SectionModel value, $Res Function(SectionModel) _then) =
      _$SectionModelCopyWithImpl;
  @useResult
  $Res call(
      {String id,
      bool visible,
      List<BlockNode> children,
      ResponsiveStyle? responsive});

  $ResponsiveStyleCopyWith<$Res>? get responsive;
}

/// @nodoc
class _$SectionModelCopyWithImpl<$Res> implements $SectionModelCopyWith<$Res> {
  _$SectionModelCopyWithImpl(this._self, this._then);

  final SectionModel _self;
  final $Res Function(SectionModel) _then;

  /// Create a copy of SectionModel
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? visible = null,
    Object? children = null,
    Object? responsive = freezed,
  }) {
    return _then(_self.copyWith(
      id: null == id
          ? _self.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      visible: null == visible
          ? _self.visible
          : visible // ignore: cast_nullable_to_non_nullable
              as bool,
      children: null == children
          ? _self.children
          : children // ignore: cast_nullable_to_non_nullable
              as List<BlockNode>,
      responsive: freezed == responsive
          ? _self.responsive
          : responsive // ignore: cast_nullable_to_non_nullable
              as ResponsiveStyle?,
    ));
  }

  /// Create a copy of SectionModel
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

/// Adds pattern-matching-related methods to [SectionModel].
extension SectionModelPatterns on SectionModel {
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
    TResult Function(_SectionModel value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _SectionModel() when $default != null:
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
    TResult Function(_SectionModel value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _SectionModel():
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
    TResult? Function(_SectionModel value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _SectionModel() when $default != null:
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
    TResult Function(String id, bool visible, List<BlockNode> children,
            ResponsiveStyle? responsive)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _SectionModel() when $default != null:
        return $default(
            _that.id, _that.visible, _that.children, _that.responsive);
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
    TResult Function(String id, bool visible, List<BlockNode> children,
            ResponsiveStyle? responsive)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _SectionModel():
        return $default(
            _that.id, _that.visible, _that.children, _that.responsive);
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
    TResult? Function(String id, bool visible, List<BlockNode> children,
            ResponsiveStyle? responsive)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _SectionModel() when $default != null:
        return $default(
            _that.id, _that.visible, _that.children, _that.responsive);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _SectionModel implements SectionModel {
  const _SectionModel(
      {required this.id,
      this.visible = true,
      final List<BlockNode> children = const <BlockNode>[],
      this.responsive})
      : _children = children;
  factory _SectionModel.fromJson(Map<String, dynamic> json) =>
      _$SectionModelFromJson(json);

  @override
  final String id;
  @override
  @JsonKey()
  final bool visible;
  final List<BlockNode> _children;
  @override
  @JsonKey()
  List<BlockNode> get children {
    if (_children is EqualUnmodifiableListView) return _children;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_children);
  }

  @override
  final ResponsiveStyle? responsive;

  /// Create a copy of SectionModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$SectionModelCopyWith<_SectionModel> get copyWith =>
      __$SectionModelCopyWithImpl<_SectionModel>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$SectionModelToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _SectionModel &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.visible, visible) || other.visible == visible) &&
            const DeepCollectionEquality().equals(other._children, _children) &&
            (identical(other.responsive, responsive) ||
                other.responsive == responsive));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, id, visible,
      const DeepCollectionEquality().hash(_children), responsive);

  @override
  String toString() {
    return 'SectionModel(id: $id, visible: $visible, children: $children, responsive: $responsive)';
  }
}

/// @nodoc
abstract mixin class _$SectionModelCopyWith<$Res>
    implements $SectionModelCopyWith<$Res> {
  factory _$SectionModelCopyWith(
          _SectionModel value, $Res Function(_SectionModel) _then) =
      __$SectionModelCopyWithImpl;
  @override
  @useResult
  $Res call(
      {String id,
      bool visible,
      List<BlockNode> children,
      ResponsiveStyle? responsive});

  @override
  $ResponsiveStyleCopyWith<$Res>? get responsive;
}

/// @nodoc
class __$SectionModelCopyWithImpl<$Res>
    implements _$SectionModelCopyWith<$Res> {
  __$SectionModelCopyWithImpl(this._self, this._then);

  final _SectionModel _self;
  final $Res Function(_SectionModel) _then;

  /// Create a copy of SectionModel
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? id = null,
    Object? visible = null,
    Object? children = null,
    Object? responsive = freezed,
  }) {
    return _then(_SectionModel(
      id: null == id
          ? _self.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      visible: null == visible
          ? _self.visible
          : visible // ignore: cast_nullable_to_non_nullable
              as bool,
      children: null == children
          ? _self._children
          : children // ignore: cast_nullable_to_non_nullable
              as List<BlockNode>,
      responsive: freezed == responsive
          ? _self.responsive
          : responsive // ignore: cast_nullable_to_non_nullable
              as ResponsiveStyle?,
    ));
  }

  /// Create a copy of SectionModel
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

/// @nodoc
mixin _$PageSeo {
  String? get title;
  String? get description;
  String? get canonicalUrl;
  String? get ogImage;
  List<String> get keywords;
  bool get noIndex;

  /// Create a copy of PageSeo
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $PageSeoCopyWith<PageSeo> get copyWith =>
      _$PageSeoCopyWithImpl<PageSeo>(this as PageSeo, _$identity);

  /// Serializes this PageSeo to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is PageSeo &&
            (identical(other.title, title) || other.title == title) &&
            (identical(other.description, description) ||
                other.description == description) &&
            (identical(other.canonicalUrl, canonicalUrl) ||
                other.canonicalUrl == canonicalUrl) &&
            (identical(other.ogImage, ogImage) || other.ogImage == ogImage) &&
            const DeepCollectionEquality().equals(other.keywords, keywords) &&
            (identical(other.noIndex, noIndex) || other.noIndex == noIndex));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, title, description, canonicalUrl,
      ogImage, const DeepCollectionEquality().hash(keywords), noIndex);

  @override
  String toString() {
    return 'PageSeo(title: $title, description: $description, canonicalUrl: $canonicalUrl, ogImage: $ogImage, keywords: $keywords, noIndex: $noIndex)';
  }
}

/// @nodoc
abstract mixin class $PageSeoCopyWith<$Res> {
  factory $PageSeoCopyWith(PageSeo value, $Res Function(PageSeo) _then) =
      _$PageSeoCopyWithImpl;
  @useResult
  $Res call(
      {String? title,
      String? description,
      String? canonicalUrl,
      String? ogImage,
      List<String> keywords,
      bool noIndex});
}

/// @nodoc
class _$PageSeoCopyWithImpl<$Res> implements $PageSeoCopyWith<$Res> {
  _$PageSeoCopyWithImpl(this._self, this._then);

  final PageSeo _self;
  final $Res Function(PageSeo) _then;

  /// Create a copy of PageSeo
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? title = freezed,
    Object? description = freezed,
    Object? canonicalUrl = freezed,
    Object? ogImage = freezed,
    Object? keywords = null,
    Object? noIndex = null,
  }) {
    return _then(_self.copyWith(
      title: freezed == title
          ? _self.title
          : title // ignore: cast_nullable_to_non_nullable
              as String?,
      description: freezed == description
          ? _self.description
          : description // ignore: cast_nullable_to_non_nullable
              as String?,
      canonicalUrl: freezed == canonicalUrl
          ? _self.canonicalUrl
          : canonicalUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      ogImage: freezed == ogImage
          ? _self.ogImage
          : ogImage // ignore: cast_nullable_to_non_nullable
              as String?,
      keywords: null == keywords
          ? _self.keywords
          : keywords // ignore: cast_nullable_to_non_nullable
              as List<String>,
      noIndex: null == noIndex
          ? _self.noIndex
          : noIndex // ignore: cast_nullable_to_non_nullable
              as bool,
    ));
  }
}

/// Adds pattern-matching-related methods to [PageSeo].
extension PageSeoPatterns on PageSeo {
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
    TResult Function(_PageSeo value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _PageSeo() when $default != null:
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
    TResult Function(_PageSeo value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSeo():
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
    TResult? Function(_PageSeo value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSeo() when $default != null:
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
    TResult Function(String? title, String? description, String? canonicalUrl,
            String? ogImage, List<String> keywords, bool noIndex)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _PageSeo() when $default != null:
        return $default(_that.title, _that.description, _that.canonicalUrl,
            _that.ogImage, _that.keywords, _that.noIndex);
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
    TResult Function(String? title, String? description, String? canonicalUrl,
            String? ogImage, List<String> keywords, bool noIndex)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSeo():
        return $default(_that.title, _that.description, _that.canonicalUrl,
            _that.ogImage, _that.keywords, _that.noIndex);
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
    TResult? Function(String? title, String? description, String? canonicalUrl,
            String? ogImage, List<String> keywords, bool noIndex)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSeo() when $default != null:
        return $default(_that.title, _that.description, _that.canonicalUrl,
            _that.ogImage, _that.keywords, _that.noIndex);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _PageSeo implements PageSeo {
  const _PageSeo(
      {this.title,
      this.description,
      this.canonicalUrl,
      this.ogImage,
      final List<String> keywords = const <String>[],
      this.noIndex = false})
      : _keywords = keywords;
  factory _PageSeo.fromJson(Map<String, dynamic> json) =>
      _$PageSeoFromJson(json);

  @override
  final String? title;
  @override
  final String? description;
  @override
  final String? canonicalUrl;
  @override
  final String? ogImage;
  final List<String> _keywords;
  @override
  @JsonKey()
  List<String> get keywords {
    if (_keywords is EqualUnmodifiableListView) return _keywords;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_keywords);
  }

  @override
  @JsonKey()
  final bool noIndex;

  /// Create a copy of PageSeo
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$PageSeoCopyWith<_PageSeo> get copyWith =>
      __$PageSeoCopyWithImpl<_PageSeo>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$PageSeoToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _PageSeo &&
            (identical(other.title, title) || other.title == title) &&
            (identical(other.description, description) ||
                other.description == description) &&
            (identical(other.canonicalUrl, canonicalUrl) ||
                other.canonicalUrl == canonicalUrl) &&
            (identical(other.ogImage, ogImage) || other.ogImage == ogImage) &&
            const DeepCollectionEquality().equals(other._keywords, _keywords) &&
            (identical(other.noIndex, noIndex) || other.noIndex == noIndex));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, title, description, canonicalUrl,
      ogImage, const DeepCollectionEquality().hash(_keywords), noIndex);

  @override
  String toString() {
    return 'PageSeo(title: $title, description: $description, canonicalUrl: $canonicalUrl, ogImage: $ogImage, keywords: $keywords, noIndex: $noIndex)';
  }
}

/// @nodoc
abstract mixin class _$PageSeoCopyWith<$Res> implements $PageSeoCopyWith<$Res> {
  factory _$PageSeoCopyWith(_PageSeo value, $Res Function(_PageSeo) _then) =
      __$PageSeoCopyWithImpl;
  @override
  @useResult
  $Res call(
      {String? title,
      String? description,
      String? canonicalUrl,
      String? ogImage,
      List<String> keywords,
      bool noIndex});
}

/// @nodoc
class __$PageSeoCopyWithImpl<$Res> implements _$PageSeoCopyWith<$Res> {
  __$PageSeoCopyWithImpl(this._self, this._then);

  final _PageSeo _self;
  final $Res Function(_PageSeo) _then;

  /// Create a copy of PageSeo
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? title = freezed,
    Object? description = freezed,
    Object? canonicalUrl = freezed,
    Object? ogImage = freezed,
    Object? keywords = null,
    Object? noIndex = null,
  }) {
    return _then(_PageSeo(
      title: freezed == title
          ? _self.title
          : title // ignore: cast_nullable_to_non_nullable
              as String?,
      description: freezed == description
          ? _self.description
          : description // ignore: cast_nullable_to_non_nullable
              as String?,
      canonicalUrl: freezed == canonicalUrl
          ? _self.canonicalUrl
          : canonicalUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      ogImage: freezed == ogImage
          ? _self.ogImage
          : ogImage // ignore: cast_nullable_to_non_nullable
              as String?,
      keywords: null == keywords
          ? _self._keywords
          : keywords // ignore: cast_nullable_to_non_nullable
              as List<String>,
      noIndex: null == noIndex
          ? _self.noIndex
          : noIndex // ignore: cast_nullable_to_non_nullable
              as bool,
    ));
  }
}

/// @nodoc
mixin _$PageSettings {
  String get transition;
  int get transitionDurationMs;
  bool get showInNavigation;
  Map<String, dynamic>? get extra;

  /// Create a copy of PageSettings
  /// with the given fields replaced by the non-null parameter values.
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  $PageSettingsCopyWith<PageSettings> get copyWith =>
      _$PageSettingsCopyWithImpl<PageSettings>(
          this as PageSettings, _$identity);

  /// Serializes this PageSettings to a JSON map.
  Map<String, dynamic> toJson();

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is PageSettings &&
            (identical(other.transition, transition) ||
                other.transition == transition) &&
            (identical(other.transitionDurationMs, transitionDurationMs) ||
                other.transitionDurationMs == transitionDurationMs) &&
            (identical(other.showInNavigation, showInNavigation) ||
                other.showInNavigation == showInNavigation) &&
            const DeepCollectionEquality().equals(other.extra, extra));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, transition, transitionDurationMs,
      showInNavigation, const DeepCollectionEquality().hash(extra));

  @override
  String toString() {
    return 'PageSettings(transition: $transition, transitionDurationMs: $transitionDurationMs, showInNavigation: $showInNavigation, extra: $extra)';
  }
}

/// @nodoc
abstract mixin class $PageSettingsCopyWith<$Res> {
  factory $PageSettingsCopyWith(
          PageSettings value, $Res Function(PageSettings) _then) =
      _$PageSettingsCopyWithImpl;
  @useResult
  $Res call(
      {String transition,
      int transitionDurationMs,
      bool showInNavigation,
      Map<String, dynamic>? extra});
}

/// @nodoc
class _$PageSettingsCopyWithImpl<$Res> implements $PageSettingsCopyWith<$Res> {
  _$PageSettingsCopyWithImpl(this._self, this._then);

  final PageSettings _self;
  final $Res Function(PageSettings) _then;

  /// Create a copy of PageSettings
  /// with the given fields replaced by the non-null parameter values.
  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? transition = null,
    Object? transitionDurationMs = null,
    Object? showInNavigation = null,
    Object? extra = freezed,
  }) {
    return _then(_self.copyWith(
      transition: null == transition
          ? _self.transition
          : transition // ignore: cast_nullable_to_non_nullable
              as String,
      transitionDurationMs: null == transitionDurationMs
          ? _self.transitionDurationMs
          : transitionDurationMs // ignore: cast_nullable_to_non_nullable
              as int,
      showInNavigation: null == showInNavigation
          ? _self.showInNavigation
          : showInNavigation // ignore: cast_nullable_to_non_nullable
              as bool,
      extra: freezed == extra
          ? _self.extra
          : extra // ignore: cast_nullable_to_non_nullable
              as Map<String, dynamic>?,
    ));
  }
}

/// Adds pattern-matching-related methods to [PageSettings].
extension PageSettingsPatterns on PageSettings {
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
    TResult Function(_PageSettings value)? $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _PageSettings() when $default != null:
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
    TResult Function(_PageSettings value) $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSettings():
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
    TResult? Function(_PageSettings value)? $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSettings() when $default != null:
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
    TResult Function(String transition, int transitionDurationMs,
            bool showInNavigation, Map<String, dynamic>? extra)?
        $default, {
    required TResult orElse(),
  }) {
    final _that = this;
    switch (_that) {
      case _PageSettings() when $default != null:
        return $default(_that.transition, _that.transitionDurationMs,
            _that.showInNavigation, _that.extra);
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
    TResult Function(String transition, int transitionDurationMs,
            bool showInNavigation, Map<String, dynamic>? extra)
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSettings():
        return $default(_that.transition, _that.transitionDurationMs,
            _that.showInNavigation, _that.extra);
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
    TResult? Function(String transition, int transitionDurationMs,
            bool showInNavigation, Map<String, dynamic>? extra)?
        $default,
  ) {
    final _that = this;
    switch (_that) {
      case _PageSettings() when $default != null:
        return $default(_that.transition, _that.transitionDurationMs,
            _that.showInNavigation, _that.extra);
      case _:
        return null;
    }
  }
}

/// @nodoc
@JsonSerializable()
class _PageSettings implements PageSettings {
  const _PageSettings(
      {this.transition = 'fade',
      this.transitionDurationMs = 300,
      this.showInNavigation = true,
      final Map<String, dynamic>? extra})
      : _extra = extra;
  factory _PageSettings.fromJson(Map<String, dynamic> json) =>
      _$PageSettingsFromJson(json);

  @override
  @JsonKey()
  final String transition;
  @override
  @JsonKey()
  final int transitionDurationMs;
  @override
  @JsonKey()
  final bool showInNavigation;
  final Map<String, dynamic>? _extra;
  @override
  Map<String, dynamic>? get extra {
    final value = _extra;
    if (value == null) return null;
    if (_extra is EqualUnmodifiableMapView) return _extra;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableMapView(value);
  }

  /// Create a copy of PageSettings
  /// with the given fields replaced by the non-null parameter values.
  @override
  @JsonKey(includeFromJson: false, includeToJson: false)
  @pragma('vm:prefer-inline')
  _$PageSettingsCopyWith<_PageSettings> get copyWith =>
      __$PageSettingsCopyWithImpl<_PageSettings>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$PageSettingsToJson(
      this,
    );
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _PageSettings &&
            (identical(other.transition, transition) ||
                other.transition == transition) &&
            (identical(other.transitionDurationMs, transitionDurationMs) ||
                other.transitionDurationMs == transitionDurationMs) &&
            (identical(other.showInNavigation, showInNavigation) ||
                other.showInNavigation == showInNavigation) &&
            const DeepCollectionEquality().equals(other._extra, _extra));
  }

  @JsonKey(includeFromJson: false, includeToJson: false)
  @override
  int get hashCode => Object.hash(runtimeType, transition, transitionDurationMs,
      showInNavigation, const DeepCollectionEquality().hash(_extra));

  @override
  String toString() {
    return 'PageSettings(transition: $transition, transitionDurationMs: $transitionDurationMs, showInNavigation: $showInNavigation, extra: $extra)';
  }
}

/// @nodoc
abstract mixin class _$PageSettingsCopyWith<$Res>
    implements $PageSettingsCopyWith<$Res> {
  factory _$PageSettingsCopyWith(
          _PageSettings value, $Res Function(_PageSettings) _then) =
      __$PageSettingsCopyWithImpl;
  @override
  @useResult
  $Res call(
      {String transition,
      int transitionDurationMs,
      bool showInNavigation,
      Map<String, dynamic>? extra});
}

/// @nodoc
class __$PageSettingsCopyWithImpl<$Res>
    implements _$PageSettingsCopyWith<$Res> {
  __$PageSettingsCopyWithImpl(this._self, this._then);

  final _PageSettings _self;
  final $Res Function(_PageSettings) _then;

  /// Create a copy of PageSettings
  /// with the given fields replaced by the non-null parameter values.
  @override
  @pragma('vm:prefer-inline')
  $Res call({
    Object? transition = null,
    Object? transitionDurationMs = null,
    Object? showInNavigation = null,
    Object? extra = freezed,
  }) {
    return _then(_PageSettings(
      transition: null == transition
          ? _self.transition
          : transition // ignore: cast_nullable_to_non_nullable
              as String,
      transitionDurationMs: null == transitionDurationMs
          ? _self.transitionDurationMs
          : transitionDurationMs // ignore: cast_nullable_to_non_nullable
              as int,
      showInNavigation: null == showInNavigation
          ? _self.showInNavigation
          : showInNavigation // ignore: cast_nullable_to_non_nullable
              as bool,
      extra: freezed == extra
          ? _self._extra
          : extra // ignore: cast_nullable_to_non_nullable
              as Map<String, dynamic>?,
    ));
  }
}

// dart format on
