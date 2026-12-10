import 'package:flutter/material.dart';

import 'site_settings_model.dart';

abstract final class TemplateCatalogMeta {
  static const Map<String, String> industryLabels = {
    'all': 'Tất cả ngành',
    'restaurant': 'Nhà hàng & Quán ăn',
    'beauty_salon': 'Spa & Thẩm mỹ',
    'market': 'Cửa hàng & Siêu thị',
    'pos_tech': 'POS & Công nghệ',
    'business': 'Doanh nghiệp & Dịch vụ',
    'design_coding': 'Design & Coding',
  };

  static const Map<String, IconData> industryIcons = {
    'restaurant': Icons.restaurant_outlined,
    'beauty_salon': Icons.spa_outlined,
    'market': Icons.storefront_outlined,
    'pos_tech': Icons.point_of_sale_outlined,
    'business': Icons.apartment_outlined,
    'design_coding': Icons.code_outlined,
  };

  static String labelForIndustry(String key) =>
      industryLabels[key] ?? 'Doanh nghiệp';

  static IconData iconForIndustry(String key) =>
      industryIcons[key] ?? Icons.web_outlined;
}

@immutable
class WebsiteTemplateModel {
  const WebsiteTemplateModel({
    required this.id,
    required this.name,
    required this.slug,
    required this.industry,
    required this.appearance,
    required this.isSystem,
    required this.document,
    this.tenantId,
    this.createdAt,
  });

  factory WebsiteTemplateModel.fromJson(Map<String, dynamic> json) {
    final doc = json['document'] is Map
        ? Map<String, dynamic>.from(json['document'] as Map)
        : const <String, dynamic>{};
    return WebsiteTemplateModel(
      id: json['id']?.toString() ?? '',
      tenantId: json['tenant_id']?.toString(),
      name: json['name']?.toString() ?? 'Mẫu website',
      slug: json['slug']?.toString() ?? '',
      industry: json['industry']?.toString() ?? 'business',
      appearance: json['appearance'] == 'dark' ? 'dark' : 'light',
      isSystem: json['is_system'] == true,
      document: doc,
      createdAt: json['created_at'] == null
          ? null
          : DateTime.tryParse(json['created_at'].toString()),
    );
  }

  final String id;
  final String? tenantId;
  final String name;
  final String slug;
  final String industry;
  final String appearance;
  final bool isSystem;
  final Map<String, dynamic> document;
  final DateTime? createdAt;

  bool get isDark => appearance == 'dark';

  String get description =>
      document['description']?.toString() ??
      'Mẫu giao diện chuẩn responsive sẵn sàng tùy biến trên Studio.';

  int get blockCount {
    final sections = document['sections'];
    if (sections is! List) return 0;
    var total = 0;
    for (final section in sections) {
      if (section is Map && section['children'] is List) {
        total += (section['children'] as List).length;
      }
    }
    return total;
  }

  SiteThemeConfig get previewTheme {
    final siteSettings = document['siteSettings'];
    if (siteSettings is Map && siteSettings['theme'] is Map) {
      return SiteThemeConfig.fromJson(
        Map<String, dynamic>.from(siteSettings['theme'] as Map),
      );
    }
    return SiteThemeConfig.defaults(dark: isDark);
  }
}
