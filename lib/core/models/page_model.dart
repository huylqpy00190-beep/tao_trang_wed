import 'package:freezed_annotation/freezed_annotation.dart';

import 'block_node.dart';
import 'block_style.dart';

part 'page_model.freezed.dart';
part 'page_model.g.dart';

@freezed
abstract class PageModel with _$PageModel {
  const factory PageModel({
    required String id,
    required String tenantId,
    required String siteId,
    required String title,
    required String slug,
    @Default('draft') String status,
    @Default(false) bool isHome,
    @Default(0) int sortOrder,
    @Default(1) int schemaVersion,
    @Default(<SectionModel>[]) List<SectionModel> sections,
    @Default(PageSeo()) PageSeo seo,
    @Default(PageSettings()) PageSettings settings,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) = _PageModel;

  factory PageModel.fromJson(Map<String, dynamic> json) =>
      _$PageModelFromJson(json);
}

@freezed
abstract class SectionModel with _$SectionModel {
  const factory SectionModel({
    required String id,
    @Default(true) bool visible,
    @Default(<BlockNode>[]) List<BlockNode> children,
    ResponsiveStyle? responsive,
  }) = _SectionModel;

  factory SectionModel.fromJson(Map<String, dynamic> json) =>
      _$SectionModelFromJson(json);
}

@freezed
abstract class PageSeo with _$PageSeo {
  const factory PageSeo({
    String? title,
    String? description,
    String? canonicalUrl,
    String? ogImage,
    @Default(<String>[]) List<String> keywords,
    @Default(false) bool noIndex,
  }) = _PageSeo;

  factory PageSeo.fromJson(Map<String, dynamic> json) =>
      _$PageSeoFromJson(json);
}

@freezed
abstract class PageSettings with _$PageSettings {
  const factory PageSettings({
    @Default('fade') String transition,
    @Default(300) int transitionDurationMs,
    @Default(true) bool showInNavigation,
    Map<String, dynamic>? extra,
  }) = _PageSettings;

  factory PageSettings.fromJson(Map<String, dynamic> json) =>
      _$PageSettingsFromJson(json);
}
