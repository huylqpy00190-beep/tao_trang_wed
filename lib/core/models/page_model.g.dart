// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'page_model.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_PageModel _$PageModelFromJson(Map<String, dynamic> json) => _PageModel(
      id: json['id'] as String,
      tenantId: json['tenantId'] as String,
      siteId: json['siteId'] as String,
      title: json['title'] as String,
      slug: json['slug'] as String,
      status: json['status'] as String? ?? 'draft',
      isHome: json['isHome'] as bool? ?? false,
      sortOrder: (json['sortOrder'] as num?)?.toInt() ?? 0,
      schemaVersion: (json['schemaVersion'] as num?)?.toInt() ?? 1,
      sections: (json['sections'] as List<dynamic>?)
              ?.map((e) => SectionModel.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const <SectionModel>[],
      seo: json['seo'] == null
          ? const PageSeo()
          : PageSeo.fromJson(json['seo'] as Map<String, dynamic>),
      settings: json['settings'] == null
          ? const PageSettings()
          : PageSettings.fromJson(json['settings'] as Map<String, dynamic>),
      createdAt: json['createdAt'] == null
          ? null
          : DateTime.parse(json['createdAt'] as String),
      updatedAt: json['updatedAt'] == null
          ? null
          : DateTime.parse(json['updatedAt'] as String),
    );

Map<String, dynamic> _$PageModelToJson(_PageModel instance) =>
    <String, dynamic>{
      'id': instance.id,
      'tenantId': instance.tenantId,
      'siteId': instance.siteId,
      'title': instance.title,
      'slug': instance.slug,
      'status': instance.status,
      'isHome': instance.isHome,
      'sortOrder': instance.sortOrder,
      'schemaVersion': instance.schemaVersion,
      'sections': instance.sections,
      'seo': instance.seo,
      'settings': instance.settings,
      'createdAt': instance.createdAt?.toIso8601String(),
      'updatedAt': instance.updatedAt?.toIso8601String(),
    };

_SectionModel _$SectionModelFromJson(Map<String, dynamic> json) =>
    _SectionModel(
      id: json['id'] as String,
      visible: json['visible'] as bool? ?? true,
      children: (json['children'] as List<dynamic>?)
              ?.map((e) => BlockNode.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const <BlockNode>[],
      responsive: json['responsive'] == null
          ? null
          : ResponsiveStyle.fromJson(
              json['responsive'] as Map<String, dynamic>),
    );

Map<String, dynamic> _$SectionModelToJson(_SectionModel instance) =>
    <String, dynamic>{
      'id': instance.id,
      'visible': instance.visible,
      'children': instance.children,
      'responsive': instance.responsive,
    };

_PageSeo _$PageSeoFromJson(Map<String, dynamic> json) => _PageSeo(
      title: json['title'] as String?,
      description: json['description'] as String?,
      canonicalUrl: json['canonicalUrl'] as String?,
      ogImage: json['ogImage'] as String?,
      keywords: (json['keywords'] as List<dynamic>?)
              ?.map((e) => e as String)
              .toList() ??
          const <String>[],
      noIndex: json['noIndex'] as bool? ?? false,
    );

Map<String, dynamic> _$PageSeoToJson(_PageSeo instance) => <String, dynamic>{
      'title': instance.title,
      'description': instance.description,
      'canonicalUrl': instance.canonicalUrl,
      'ogImage': instance.ogImage,
      'keywords': instance.keywords,
      'noIndex': instance.noIndex,
    };

_PageSettings _$PageSettingsFromJson(Map<String, dynamic> json) =>
    _PageSettings(
      transition: json['transition'] as String? ?? 'fade',
      transitionDurationMs:
          (json['transitionDurationMs'] as num?)?.toInt() ?? 300,
      showInNavigation: json['showInNavigation'] as bool? ?? true,
      extra: json['extra'] as Map<String, dynamic>?,
    );

Map<String, dynamic> _$PageSettingsToJson(_PageSettings instance) =>
    <String, dynamic>{
      'transition': instance.transition,
      'transitionDurationMs': instance.transitionDurationMs,
      'showInNavigation': instance.showInNavigation,
      'extra': instance.extra,
    };
