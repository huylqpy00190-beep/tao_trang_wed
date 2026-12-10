import 'package:flutter/material.dart';

Color parseSiteHexColor(String? raw, Color fallback) {
  if (raw == null || raw.trim().isEmpty) return fallback;
  final clean = raw.trim().replaceFirst('#', '').toUpperCase();
  final value = int.tryParse(clean, radix: 16);
  if (value == null) return fallback;
  if (clean.length == 6) return Color(0xFF000000 | value);
  if (clean.length == 8) return Color(value);
  return fallback;
}

String colorToHex(Color color) {
  final r = (color.r * 255.0).round().clamp(0, 255);
  final g = (color.g * 255.0).round().clamp(0, 255);
  final b = (color.b * 255.0).round().clamp(0, 255);
  return '#${r.toRadixString(16).padLeft(2, '0')}'
          '${g.toRadixString(16).padLeft(2, '0')}'
          '${b.toRadixString(16).padLeft(2, '0')}'
      .toUpperCase();
}

@immutable
class SiteThemeConfig {
  const SiteThemeConfig({
    this.mode = 'light',
    this.primaryColor = '#087E79',
    this.secondaryColor = '#2D8F9B',
    this.backgroundColor = '#F4F8FA',
    this.textColor = '#172B3A',
  });

  factory SiteThemeConfig.defaults({bool dark = false}) => dark
      ? const SiteThemeConfig(
          mode: 'dark',
          primaryColor: '#43D9C3',
          secondaryColor: '#A3F2D8',
          backgroundColor: '#07131F',
          textColor: '#EAF4F7',
        )
      : const SiteThemeConfig();

  factory SiteThemeConfig.fromJson(Map<String, dynamic> json) {
    final isDark = json['mode'] == 'dark';
    final def = SiteThemeConfig.defaults(dark: isDark);
    return SiteThemeConfig(
      mode: isDark ? 'dark' : 'light',
      primaryColor: json['primaryColor']?.toString() ?? def.primaryColor,
      secondaryColor: json['secondaryColor']?.toString() ?? def.secondaryColor,
      backgroundColor:
          json['backgroundColor']?.toString() ?? def.backgroundColor,
      textColor: json['textColor']?.toString() ?? def.textColor,
    );
  }

  final String mode;
  final String primaryColor;
  final String secondaryColor;
  final String backgroundColor;
  final String textColor;

  bool get isDark => mode == 'dark';

  Color get primary => parseSiteHexColor(
    primaryColor,
    isDark ? const Color(0xFF43D9C3) : const Color(0xFF087E79),
  );

  Color get secondary => parseSiteHexColor(
    secondaryColor,
    isDark ? const Color(0xFFA3F2D8) : const Color(0xFF2D8F9B),
  );

  Color get background => parseSiteHexColor(
    backgroundColor,
    isDark ? const Color(0xFF07131F) : const Color(0xFFF4F8FA),
  );

  Color get text => parseSiteHexColor(
    textColor,
    isDark ? const Color(0xFFEAF4F7) : const Color(0xFF172B3A),
  );

  ThemeData toThemeData() {
    final brightness = isDark ? Brightness.dark : Brightness.light;
    final bg = background;
    final fg = text;
    final pri = primary;
    final sec = secondary;
    final surface = isDark
        ? Color.alphaBlend(Colors.white.withValues(alpha: 0.05), bg)
        : Colors.white;
    final scheme = ColorScheme.fromSeed(
      seedColor: pri,
      brightness: brightness,
      primary: pri,
      secondary: sec,
      surface: surface,
      onSurface: fg,
    );
    return ThemeData(
      useMaterial3: true,
      brightness: brightness,
      colorScheme: scheme,
      scaffoldBackgroundColor: bg,
      dividerColor: fg.withValues(alpha: 0.14),
      textTheme: ThemeData(brightness: brightness).textTheme.apply(
        bodyColor: fg,
        displayColor: fg,
      ),
    );
  }

  SiteThemeConfig copyWith({
    String? mode,
    String? primaryColor,
    String? secondaryColor,
    String? backgroundColor,
    String? textColor,
  }) => SiteThemeConfig(
    mode: mode ?? this.mode,
    primaryColor: primaryColor ?? this.primaryColor,
    secondaryColor: secondaryColor ?? this.secondaryColor,
    backgroundColor: backgroundColor ?? this.backgroundColor,
    textColor: textColor ?? this.textColor,
  );

  Map<String, dynamic> toJson() => <String, dynamic>{
    'mode': mode,
    'primaryColor': primaryColor,
    'secondaryColor': secondaryColor,
    'backgroundColor': backgroundColor,
    'textColor': textColor,
  };
}

@immutable
class SiteLayoutConfig {
  const SiteLayoutConfig({
    this.leftMenuWidth = 300.0,
    this.rightMenuWidth = 310.0,
    this.leftMenuEnabled = false,
    this.rightMenuEnabled = false,
  });

  factory SiteLayoutConfig.fromJson(Map<String, dynamic> json) =>
      SiteLayoutConfig(
        leftMenuWidth: _parseDouble(json['leftMenuWidth'], 300.0)
            .clamp(180.0, 520.0),
        rightMenuWidth: _parseDouble(json['rightMenuWidth'], 310.0)
            .clamp(220.0, 520.0),
        leftMenuEnabled: json['leftMenuEnabled'] == true,
        rightMenuEnabled: json['rightMenuEnabled'] == true,
      );

  final double leftMenuWidth;
  final double rightMenuWidth;
  final bool leftMenuEnabled;
  final bool rightMenuEnabled;

  SiteLayoutConfig copyWith({
    double? leftMenuWidth,
    double? rightMenuWidth,
    bool? leftMenuEnabled,
    bool? rightMenuEnabled,
  }) => SiteLayoutConfig(
    leftMenuWidth: leftMenuWidth ?? this.leftMenuWidth,
    rightMenuWidth: rightMenuWidth ?? this.rightMenuWidth,
    leftMenuEnabled: leftMenuEnabled ?? this.leftMenuEnabled,
    rightMenuEnabled: rightMenuEnabled ?? this.rightMenuEnabled,
  );

  Map<String, dynamic> toJson() => <String, dynamic>{
    'leftMenuWidth': leftMenuWidth,
    'rightMenuWidth': rightMenuWidth,
    'leftMenuEnabled': leftMenuEnabled,
    'rightMenuEnabled': rightMenuEnabled,
  };
}

@immutable
class SitePopupConfig {
  const SitePopupConfig({
    this.enabled = false,
    this.title = 'Ưu đãi thành viên mới',
    this.message = 'Đăng ký ngay hôm nay để nhận ưu đãi 15% cho đơn đầu tiên.',
    this.ctaLabel = 'Nhận ưu đãi',
    this.ctaUrl = '#lien-he',
    this.delaySeconds = 3,
    this.triggerCondition = 'after_delay',
    this.targetPages = 'all',
  });

  factory SitePopupConfig.fromJson(Map<String, dynamic> json) =>
      SitePopupConfig(
        enabled: json['enabled'] == true,
        title: json['title']?.toString() ?? 'Ưu đãi thành viên mới',
        message: json['message']?.toString() ?? '',
        ctaLabel: json['ctaLabel']?.toString() ?? 'Xem ngay',
        ctaUrl: json['ctaUrl']?.toString() ?? '',
        delaySeconds: _parseInt(json['delaySeconds'], 3).clamp(0, 120),
        triggerCondition:
            json['triggerCondition']?.toString() ?? 'after_delay',
        targetPages: json['targetPages']?.toString() ?? 'all',
      );

  final bool enabled;
  final String title;
  final String message;
  final String ctaLabel;
  final String ctaUrl;
  final int delaySeconds;
  final String triggerCondition;
  final String targetPages;

  String get triggerLabel => switch (triggerCondition) {
    'immediate' => 'Hiển thị ngay khi mở trang',
    'after_delay' => 'Sau $delaySeconds giây',
    'on_scroll' => 'Khi cuộn trang ≥ 30%',
    'once_per_session' => '1 lần mỗi phiên (sau ${delaySeconds}s)',
    _ => 'Sau $delaySeconds giây',
  };

  SitePopupConfig copyWith({
    bool? enabled,
    String? title,
    String? message,
    String? ctaLabel,
    String? ctaUrl,
    int? delaySeconds,
    String? triggerCondition,
    String? targetPages,
  }) => SitePopupConfig(
    enabled: enabled ?? this.enabled,
    title: title ?? this.title,
    message: message ?? this.message,
    ctaLabel: ctaLabel ?? this.ctaLabel,
    ctaUrl: ctaUrl ?? this.ctaUrl,
    delaySeconds: delaySeconds ?? this.delaySeconds,
    triggerCondition: triggerCondition ?? this.triggerCondition,
    targetPages: targetPages ?? this.targetPages,
  );

  Map<String, dynamic> toJson() => <String, dynamic>{
    'enabled': enabled,
    'title': title,
    'message': message,
    'ctaLabel': ctaLabel,
    'ctaUrl': ctaUrl,
    'delaySeconds': delaySeconds,
    'triggerCondition': triggerCondition,
    'targetPages': targetPages,
  };
}

@immutable
class SiteFooterConfig {
  const SiteFooterConfig({
    this.enabled = true,
    this.companyName = 'Studio Sandbox',
    this.tagline = 'Giải pháp website chuyên nghiệp đa ngành nghề.',
    this.phone = '',
    this.email = '',
    this.address = '',
    this.workingHours = '08:00 - 21:00',
    this.facebookUrl = '',
    this.zaloUrl = '',
    this.copyrightText = '© 2026 Studio Sandbox. All rights reserved.',
  });

  factory SiteFooterConfig.fromJson(Map<String, dynamic> json) =>
      SiteFooterConfig(
        enabled: json['enabled'] != false,
        companyName: json['companyName']?.toString() ?? 'Studio Sandbox',
        tagline: json['tagline']?.toString() ?? '',
        phone: json['phone']?.toString() ?? '',
        email: json['email']?.toString() ?? '',
        address: json['address']?.toString() ?? '',
        workingHours: json['workingHours']?.toString() ?? '',
        facebookUrl: json['facebookUrl']?.toString() ?? '',
        zaloUrl: json['zaloUrl']?.toString() ?? '',
        copyrightText: json['copyrightText']?.toString() ?? '',
      );

  final bool enabled;
  final String companyName;
  final String tagline;
  final String phone;
  final String email;
  final String address;
  final String workingHours;
  final String facebookUrl;
  final String zaloUrl;
  final String copyrightText;

  SiteFooterConfig copyWith({
    bool? enabled,
    String? companyName,
    String? tagline,
    String? phone,
    String? email,
    String? address,
    String? workingHours,
    String? facebookUrl,
    String? zaloUrl,
    String? copyrightText,
  }) => SiteFooterConfig(
    enabled: enabled ?? this.enabled,
    companyName: companyName ?? this.companyName,
    tagline: tagline ?? this.tagline,
    phone: phone ?? this.phone,
    email: email ?? this.email,
    address: address ?? this.address,
    workingHours: workingHours ?? this.workingHours,
    facebookUrl: facebookUrl ?? this.facebookUrl,
    zaloUrl: zaloUrl ?? this.zaloUrl,
    copyrightText: copyrightText ?? this.copyrightText,
  );

  Map<String, dynamic> toJson() => <String, dynamic>{
    'enabled': enabled,
    'companyName': companyName,
    'tagline': tagline,
    'phone': phone,
    'email': email,
    'address': address,
    'workingHours': workingHours,
    'facebookUrl': facebookUrl,
    'zaloUrl': zaloUrl,
    'copyrightText': copyrightText,
  };
}

@immutable
class SiteSettingsModel {
  const SiteSettingsModel({
    this.theme = const SiteThemeConfig(),
    this.layout = const SiteLayoutConfig(),
    this.popup = const SitePopupConfig(),
    this.footer = const SiteFooterConfig(),
  });

  factory SiteSettingsModel.fromJson(Map<String, dynamic> json) =>
      SiteSettingsModel(
        theme: json['theme'] is Map
            ? SiteThemeConfig.fromJson(
                Map<String, dynamic>.from(json['theme'] as Map),
              )
            : const SiteThemeConfig(),
        layout: json['layout'] is Map
            ? SiteLayoutConfig.fromJson(
                Map<String, dynamic>.from(json['layout'] as Map),
              )
            : const SiteLayoutConfig(),
        popup: json['popup'] is Map
            ? SitePopupConfig.fromJson(
                Map<String, dynamic>.from(json['popup'] as Map),
              )
            : const SitePopupConfig(),
        footer: json['footer'] is Map
            ? SiteFooterConfig.fromJson(
                Map<String, dynamic>.from(json['footer'] as Map),
              )
            : const SiteFooterConfig(),
      );

  final SiteThemeConfig theme;
  final SiteLayoutConfig layout;
  final SitePopupConfig popup;
  final SiteFooterConfig footer;

  SiteSettingsModel copyWith({
    SiteThemeConfig? theme,
    SiteLayoutConfig? layout,
    SitePopupConfig? popup,
    SiteFooterConfig? footer,
  }) => SiteSettingsModel(
    theme: theme ?? this.theme,
    layout: layout ?? this.layout,
    popup: popup ?? this.popup,
    footer: footer ?? this.footer,
  );

  Map<String, dynamic> toJson() => <String, dynamic>{
    'theme': theme.toJson(),
    'layout': layout.toJson(),
    'popup': popup.toJson(),
    'footer': footer.toJson(),
  };
}

@immutable
class NavMenuItemModel {
  const NavMenuItemModel({
    required this.id,
    required this.label,
    required this.url,
    this.pageId,
    this.openInNewTab = false,
    this.visible = true,
    this.children = const <NavMenuItemModel>[],
  });

  factory NavMenuItemModel.fromJson(Map<String, dynamic> json) {
    final rawChildren = json['children'];
    return NavMenuItemModel(
      id: json['id']?.toString() ?? '',
      label: json['label']?.toString() ?? 'Mục menu',
      url: json['url']?.toString() ?? '/',
      pageId: json['pageId']?.toString(),
      openInNewTab: json['openInNewTab'] == true,
      visible: json['visible'] != false,
      children: rawChildren is List
          ? rawChildren
                .whereType<Map<dynamic, dynamic>>()
                .map(
                  (item) => NavMenuItemModel.fromJson(
                    Map<String, dynamic>.from(item),
                  ),
                )
                .toList()
          : const <NavMenuItemModel>[],
    );
  }

  final String id;
  final String label;
  final String url;
  final String? pageId;
  final bool openInNewTab;
  final bool visible;
  final List<NavMenuItemModel> children;

  NavMenuItemModel copyWith({
    String? id,
    String? label,
    String? url,
    String? pageId,
    bool clearPageId = false,
    bool? openInNewTab,
    bool? visible,
    List<NavMenuItemModel>? children,
  }) => NavMenuItemModel(
    id: id ?? this.id,
    label: label ?? this.label,
    url: url ?? this.url,
    pageId: clearPageId ? null : (pageId ?? this.pageId),
    openInNewTab: openInNewTab ?? this.openInNewTab,
    visible: visible ?? this.visible,
    children: children ?? this.children,
  );

  Map<String, dynamic> toJson() => <String, dynamic>{
    'id': id,
    'label': label,
    'url': url,
    'pageId': pageId,
    'openInNewTab': openInNewTab,
    'visible': visible,
    'children': children.map((child) => child.toJson()).toList(),
  };
}

@immutable
class NavigationMenuModel {
  const NavigationMenuModel({
    required this.id,
    required this.siteId,
    this.name = 'Menu chính',
    this.items = const <NavMenuItemModel>[],
  });

  factory NavigationMenuModel.fromJson(Map<String, dynamic> json) {
    final rawItems = json['items'];
    return NavigationMenuModel(
      id: json['id']?.toString() ?? '',
      siteId: json['siteId']?.toString() ?? '',
      name: json['name']?.toString() ?? 'Menu chính',
      items: rawItems is List
          ? rawItems
                .whereType<Map<dynamic, dynamic>>()
                .map(
                  (item) => NavMenuItemModel.fromJson(
                    Map<String, dynamic>.from(item),
                  ),
                )
                .toList()
          : const <NavMenuItemModel>[],
    );
  }

  final String id;
  final String siteId;
  final String name;
  final List<NavMenuItemModel> items;

  NavigationMenuModel copyWith({
    String? id,
    String? siteId,
    String? name,
    List<NavMenuItemModel>? items,
  }) => NavigationMenuModel(
    id: id ?? this.id,
    siteId: siteId ?? this.siteId,
    name: name ?? this.name,
    items: items ?? this.items,
  );

  Map<String, dynamic> toJson() => <String, dynamic>{
    'id': id,
    'siteId': siteId,
    'name': name,
    'items': items.map((item) => item.toJson()).toList(),
  };
}

double _parseDouble(Object? raw, double fallback) {
  if (raw is num) return raw.toDouble();
  if (raw is String) return double.tryParse(raw) ?? fallback;
  return fallback;
}

int _parseInt(Object? raw, int fallback) {
  if (raw is int) return raw;
  if (raw is num) return raw.round();
  if (raw is String) return int.tryParse(raw) ?? fallback;
  return fallback;
}
