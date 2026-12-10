import 'package:flutter/foundation.dart';

import '../../core/models/page_model.dart';
import '../../core/models/site_settings_model.dart';

@immutable
class PublicSiteSummary {
  const PublicSiteSummary({
    required this.id,
    required this.name,
    required this.slug,
    required this.canonicalBaseUrl,
    required this.subdomainHost,
    this.primaryDomain,
    this.publishedAt,
  });

  factory PublicSiteSummary.fromJson(Map<String, dynamic> json) =>
      PublicSiteSummary(
        id: json['id']?.toString() ?? '',
        name: json['name']?.toString() ?? 'Website',
        slug: json['slug']?.toString() ?? '',
        canonicalBaseUrl: json['canonicalBaseUrl']?.toString() ?? '',
        subdomainHost: json['subdomainHost']?.toString() ?? '',
        primaryDomain: json['primaryDomain']?.toString(),
        publishedAt: DateTime.tryParse(json['publishedAt']?.toString() ?? ''),
      );

  final String id;
  final String name;
  final String slug;
  final String canonicalBaseUrl;
  final String subdomainHost;
  final String? primaryDomain;
  final DateTime? publishedAt;
}

@immutable
class PublicPageNavEntry {
  const PublicPageNavEntry({
    required this.id,
    required this.title,
    required this.slug,
    required this.isHome,
    required this.sortOrder,
  });

  factory PublicPageNavEntry.fromJson(Map<String, dynamic> json) =>
      PublicPageNavEntry(
        id: json['id']?.toString() ?? '',
        title: json['title']?.toString() ?? 'Trang',
        slug: json['slug']?.toString() ?? '',
        isHome: json['isHome'] == true,
        sortOrder: (json['sortOrder'] as num?)?.toInt() ?? 0,
      );

  final String id;
  final String title;
  final String slug;
  final bool isHome;
  final int sortOrder;
}

@immutable
class PublicSeoMetadata {
  const PublicSeoMetadata({
    required this.title,
    required this.description,
    required this.canonicalUrl,
    required this.ogImage,
    required this.keywords,
    required this.noIndex,
    required this.jsonLd,
  });

  factory PublicSeoMetadata.fromJson(
    Map<String, dynamic> seoJson,
    Map<String, dynamic> jsonLdMap,
  ) => PublicSeoMetadata(
    title: seoJson['title']?.toString() ?? '',
    description: seoJson['description']?.toString() ?? '',
    canonicalUrl: seoJson['canonicalUrl']?.toString() ?? '',
    ogImage: seoJson['ogImage']?.toString() ?? '',
    keywords: seoJson['keywords']?.toString() ?? '',
    noIndex: seoJson['noIndex'] == true,
    jsonLd: jsonLdMap,
  );

  final String title;
  final String description;
  final String canonicalUrl;
  final String ogImage;
  final String keywords;
  final bool noIndex;
  final Map<String, dynamic> jsonLd;
}

@immutable
class PublicSitePayload {
  const PublicSitePayload({
    required this.site,
    required this.settings,
    required this.menuItems,
    required this.pages,
    required this.page,
    required this.seo,
    this.versionNumber,
  });

  factory PublicSitePayload.fromJson(Map<String, dynamic> json) {
    final siteMap = json['site'] is Map
        ? Map<String, dynamic>.from(json['site'] as Map)
        : const <String, dynamic>{};
    final settingsMap = json['settings'] is Map
        ? Map<String, dynamic>.from(json['settings'] as Map)
        : const <String, dynamic>{};
    final currentPageMap = json['currentPage'] is Map
        ? Map<String, dynamic>.from(json['currentPage'] as Map)
        : const <String, dynamic>{};
    final docMap = currentPageMap['document'] is Map
        ? Map<String, dynamic>.from(currentPageMap['document'] as Map)
        : const <String, dynamic>{};
    final seoMap = json['seo'] is Map
        ? Map<String, dynamic>.from(json['seo'] as Map)
        : const <String, dynamic>{};
    final jsonLdMap = json['jsonLd'] is Map
        ? Map<String, dynamic>.from(json['jsonLd'] as Map)
        : const <String, dynamic>{};

    final rawMenu = json['menuItems'] as List<dynamic>? ?? const [];
    final rawPages = json['pages'] as List<dynamic>? ?? const [];

    return PublicSitePayload(
      site: PublicSiteSummary.fromJson(siteMap),
      settings: SiteSettingsModel.fromJson(settingsMap),
      menuItems: rawMenu
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (m) => NavMenuItemModel.fromJson(Map<String, dynamic>.from(m)),
          )
          .toList(),
      pages: rawPages
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (p) => PublicPageNavEntry.fromJson(Map<String, dynamic>.from(p)),
          )
          .toList(),
      page: PageModel.fromJson(docMap),
      seo: PublicSeoMetadata.fromJson(seoMap, jsonLdMap),
      versionNumber: (currentPageMap['versionNumber'] as num?)?.toInt(),
    );
  }

  final PublicSiteSummary site;
  final SiteSettingsModel settings;
  final List<NavMenuItemModel> menuItems;
  final List<PublicPageNavEntry> pages;
  final PageModel page;
  final PublicSeoMetadata seo;
  final int? versionNumber;
}

@immutable
class PublicPackageItem {
  const PublicPackageItem({
    required this.id,
    required this.productId,
    required this.name,
    required this.priceMinor,
    required this.currency,
  });

  factory PublicPackageItem.fromJson(Map<String, dynamic> json) =>
      PublicPackageItem(
        id: json['id']?.toString() ?? '',
        productId: json['productId']?.toString() ?? '',
        name: json['name']?.toString() ?? '',
        priceMinor: (json['priceMinor'] as num?)?.toInt() ?? 0,
        currency: json['currency']?.toString() ?? 'VND',
      );

  final String id;
  final String productId;
  final String name;
  final int priceMinor;
  final String currency;
}

@immutable
class PublicProductItem {
  const PublicProductItem({
    required this.id,
    required this.name,
    required this.slug,
    required this.description,
    required this.priceMinor,
    required this.currency,
    required this.status,
    required this.itemType,
    required this.imageUrl,
    required this.badge,
    required this.features,
    required this.packages,
    this.compareAtPriceMinor,
    this.inventoryQuantity,
    this.categoryId,
    this.categoryName,
  });

  factory PublicProductItem.fromJson(Map<String, dynamic> json) {
    final rawFeatures = json['features'] as List<dynamic>? ?? const [];
    final rawPkgs = json['packages'] as List<dynamic>? ?? const [];
    return PublicProductItem(
      id: json['id']?.toString() ?? '',
      name: json['name']?.toString() ?? '',
      slug: json['slug']?.toString() ?? '',
      description: json['description']?.toString() ?? '',
      priceMinor: (json['priceMinor'] as num?)?.toInt() ?? 0,
      compareAtPriceMinor: (json['compareAtPriceMinor'] as num?)?.toInt(),
      currency: json['currency']?.toString() ?? 'VND',
      status: json['status']?.toString() ?? 'active',
      inventoryQuantity: (json['inventoryQuantity'] as num?)?.toInt(),
      categoryId: json['categoryId']?.toString(),
      categoryName: json['categoryName']?.toString(),
      itemType: json['itemType']?.toString() ?? 'product',
      imageUrl: json['imageUrl']?.toString() ?? '',
      badge: json['badge']?.toString() ?? '',
      features: rawFeatures.map((e) => e.toString()).toList(),
      packages: rawPkgs
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (p) => PublicPackageItem.fromJson(Map<String, dynamic>.from(p)),
          )
          .toList(),
    );
  }

  final String id;
  final String name;
  final String slug;
  final String description;
  final int priceMinor;
  final int? compareAtPriceMinor;
  final String currency;
  final String status;
  final int? inventoryQuantity;
  final String? categoryId;
  final String? categoryName;
  final String itemType;
  final String imageUrl;
  final String badge;
  final List<String> features;
  final List<PublicPackageItem> packages;

  bool get isAvailable =>
      status == 'active' &&
      (inventoryQuantity == null || inventoryQuantity! > 0);
}

@immutable
class PublicCategoryItem {
  const PublicCategoryItem({
    required this.id,
    required this.name,
    required this.description,
  });

  factory PublicCategoryItem.fromJson(Map<String, dynamic> json) =>
      PublicCategoryItem(
        id: json['id']?.toString() ?? '',
        name: json['name']?.toString() ?? '',
        description: json['description']?.toString() ?? '',
      );

  final String id;
  final String name;
  final String description;
}

@immutable
class PublicCatalogData {
  const PublicCatalogData({
    required this.categories,
    required this.products,
  });

  factory PublicCatalogData.fromJson(Map<String, dynamic> json) {
    final rawCats = json['categories'] as List<dynamic>? ?? const [];
    final rawProds = json['products'] as List<dynamic>? ?? const [];
    return PublicCatalogData(
      categories: rawCats
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (c) => PublicCategoryItem.fromJson(Map<String, dynamic>.from(c)),
          )
          .toList(),
      products: rawProds
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (p) => PublicProductItem.fromJson(Map<String, dynamic>.from(p)),
          )
          .toList(),
    );
  }

  final List<PublicCategoryItem> categories;
  final List<PublicProductItem> products;
}

@immutable
class PublicCartLine {
  const PublicCartLine({
    required this.productId,
    required this.productName,
    required this.unitPriceMinor,
    required this.currency,
    required this.quantity,
    this.packageId,
    this.packageName,
  });

  final String productId;
  final String productName;
  final String? packageId;
  final String? packageName;
  final int unitPriceMinor;
  final String currency;
  final int quantity;

  String get lineKey => '${productId}_${packageId ?? ''}';
  int get lineTotalMinor => unitPriceMinor * quantity;

  String get displayName => packageName != null && packageName!.isNotEmpty
      ? '$productName ($packageName)'
      : productName;

  PublicCartLine copyWith({int? quantity}) => PublicCartLine(
    productId: productId,
    productName: productName,
    packageId: packageId,
    packageName: packageName,
    unitPriceMinor: unitPriceMinor,
    currency: currency,
    quantity: quantity ?? this.quantity,
  );
}

@immutable
class PublicCartState {
  const PublicCartState({
    this.lines = const <PublicCartLine>[],
    this.voucherCode = '',
    this.discountMinor = 0,
    this.voucherMessage,
    this.validatingVoucher = false,
    this.submittingOrder = false,
  });

  final List<PublicCartLine> lines;
  final String voucherCode;
  final int discountMinor;
  final String? voucherMessage;
  final bool validatingVoucher;
  final bool submittingOrder;

  int get totalQuantity => lines.fold(0, (sum, item) => sum + item.quantity);
  int get subtotalMinor =>
      lines.fold(0, (sum, item) => sum + item.lineTotalMinor);
  int get effectiveDiscountMinor =>
      discountMinor.clamp(0, subtotalMinor);
  int get totalMinor =>
      (subtotalMinor - effectiveDiscountMinor).clamp(0, subtotalMinor);
  String get currency => lines.isEmpty ? 'VND' : lines.first.currency;

  PublicCartState copyWith({
    List<PublicCartLine>? lines,
    String? voucherCode,
    int? discountMinor,
    String? voucherMessage,
    bool clearVoucherMessage = false,
    bool? validatingVoucher,
    bool? submittingOrder,
  }) => PublicCartState(
    lines: lines ?? this.lines,
    voucherCode: voucherCode ?? this.voucherCode,
    discountMinor: discountMinor ?? this.discountMinor,
    voucherMessage: clearVoucherMessage
        ? null
        : (voucherMessage ?? this.voucherMessage),
    validatingVoucher: validatingVoucher ?? this.validatingVoucher,
    submittingOrder: submittingOrder ?? this.submittingOrder,
  );
}

@immutable
class PublicBookingSlot {
  const PublicBookingSlot({
    required this.startsAt,
    required this.endsAt,
    required this.label,
    required this.remainingCapacity,
    required this.available,
  });

  factory PublicBookingSlot.fromJson(Map<String, dynamic> json) =>
      PublicBookingSlot(
        startsAt: json['startsAt']?.toString() ?? '',
        endsAt: json['endsAt']?.toString() ?? '',
        label: json['label']?.toString() ?? '',
        remainingCapacity: (json['remainingCapacity'] as num?)?.toInt() ?? 0,
        available: json['available'] == true,
      );

  final String startsAt;
  final String endsAt;
  final String label;
  final int remainingCapacity;
  final bool available;
}

@immutable
class PublicBookingAvailability {
  const PublicBookingAvailability({
    required this.date,
    required this.isWorkingDay,
    required this.durationMinutes,
    required this.services,
    required this.slots,
  });

  factory PublicBookingAvailability.fromJson(Map<String, dynamic> json) {
    final config = json['config'] is Map
        ? Map<String, dynamic>.from(json['config'] as Map)
        : const <String, dynamic>{};
    final rawServices = config['services'] as List<dynamic>? ?? const [];
    final rawSlots = json['slots'] as List<dynamic>? ?? const [];
    return PublicBookingAvailability(
      date: json['date']?.toString() ?? '',
      isWorkingDay: json['isWorkingDay'] == true,
      durationMinutes: (json['durationMinutes'] as num?)?.toInt() ?? 60,
      services: rawServices
          .whereType<Map<dynamic, dynamic>>()
          .map((s) => s['name']?.toString() ?? '')
          .where((s) => s.isNotEmpty)
          .toList(),
      slots: rawSlots
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (s) => PublicBookingSlot.fromJson(Map<String, dynamic>.from(s)),
          )
          .toList(),
    );
  }

  final String date;
  final bool isWorkingDay;
  final int durationMinutes;
  final List<String> services;
  final List<PublicBookingSlot> slots;
}
