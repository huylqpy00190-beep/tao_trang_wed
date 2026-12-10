import 'package:intl/intl.dart';

String formatMoney(num amount, {String currency = 'VND'}) {
  if (currency.toUpperCase() == 'USD') {
    return NumberFormat.currency(symbol: r'$', decimalDigits: 2).format(amount);
  }
  final formatted = NumberFormat.decimalPattern('vi_VN').format(amount.round());
  return '$formatted ₫';
}

String formatDateTimeShort(String? iso) {
  if (iso == null || iso.isEmpty) return '—';
  final dt = DateTime.tryParse(iso)?.toLocal();
  if (dt == null) return iso;
  return DateFormat('dd/MM/yyyy HH:mm').format(dt);
}

String formatDateOnly(String? iso) {
  if (iso == null || iso.isEmpty) return '—';
  final dt = DateTime.tryParse(iso)?.toLocal();
  if (dt == null) return iso;
  return DateFormat('dd/MM/yyyy').format(dt);
}

String orderStatusLabel(String status) => switch (status) {
  'pending' => 'Chờ xác nhận',
  'confirmed' => 'Đã xác nhận',
  'paid' => 'Đã thanh toán',
  'fulfilled' => 'Hoàn tất giao',
  'cancelled' => 'Đã hủy',
  'refunded' => 'Đã hoàn tiền',
  _ => status,
};

String bookingStatusLabel(String status) => switch (status) {
  'pending' => 'Chờ xác nhận',
  'confirmed' => 'Đã xác nhận',
  'completed' => 'Đã hoàn thành',
  'cancelled' => 'Đã hủy',
  'no_show' => 'Khách vắng mặt',
  _ => status,
};

class ShopCategory {
  const ShopCategory({
    required this.id,
    required this.name,
    required this.slug,
    required this.description,
    required this.sortOrder,
    required this.productCount,
  });

  factory ShopCategory.fromJson(Map<String, dynamic> json) => ShopCategory(
    id: json['id']?.toString() ?? '',
    name: json['name']?.toString() ?? '',
    slug: json['slug']?.toString() ?? '',
    description: json['description']?.toString() ?? '',
    sortOrder: (json['sortOrder'] as num?)?.toInt() ?? 0,
    productCount: (json['productCount'] as num?)?.toInt() ?? 0,
  );

  final String id;
  final String name;
  final String slug;
  final String description;
  final int sortOrder;
  final int productCount;
}

class ProductPackageItem {
  const ProductPackageItem({
    required this.id,
    required this.name,
    required this.priceMinor,
    required this.currency,
    required this.period,
    required this.description,
    required this.isPopular,
    required this.features,
  });

  factory ProductPackageItem.fromJson(Map<String, dynamic> json) {
    final meta = json['metadata'] is Map
        ? Map<String, dynamic>.from(json['metadata'] as Map)
        : const <String, dynamic>{};
    final rawFeatures = json['features'] ?? meta['features'];
    final features = rawFeatures is List
        ? rawFeatures.map((e) => e.toString()).toList(growable: false)
        : const <String>[];
    return ProductPackageItem(
      id: json['id']?.toString() ?? '',
      name: json['name']?.toString() ?? '',
      priceMinor: (json['priceMinor'] as num?)?.toInt() ?? 0,
      currency: json['currency']?.toString() ?? 'VND',
      period: (json['period'] ?? meta['period'])?.toString() ?? '',
      description:
          (json['description'] ?? meta['description'])?.toString() ?? '',
      isPopular: json['isPopular'] == true || meta['isPopular'] == true,
      features: features,
    );
  }

  final String id;
  final String name;
  final int priceMinor;
  final String currency;
  final String period;
  final String description;
  final bool isPopular;
  final List<String> features;

  Map<String, dynamic> toJson() => <String, dynamic>{
    if (id.isNotEmpty) 'id': id,
    'name': name,
    'priceMinor': priceMinor,
    'currency': currency,
    'period': period,
    'description': description,
    'isPopular': isPopular,
    'features': features,
  };
}

class ShopProduct {
  const ShopProduct({
    required this.id,
    required this.siteId,
    required this.name,
    required this.slug,
    required this.description,
    required this.priceMinor,
    required this.currency,
    required this.status,
    required this.inventoryQuantity,
    required this.categoryId,
    required this.categoryName,
    required this.imageId,
    required this.isFeatured,
    required this.itemKind,
    required this.packages,
  });

  factory ShopProduct.fromJson(Map<String, dynamic> json) {
    final rawPkgs = json['packages'];
    final pkgs = rawPkgs is List
        ? rawPkgs
              .whereType<Map>()
              .map(
                (item) => ProductPackageItem.fromJson(
                  Map<String, dynamic>.from(item),
                ),
              )
              .toList(growable: false)
        : const <ProductPackageItem>[];
    return ShopProduct(
      id: json['id']?.toString() ?? '',
      siteId: json['siteId']?.toString() ?? '',
      name: json['name']?.toString() ?? '',
      slug: json['slug']?.toString() ?? '',
      description: json['description']?.toString() ?? '',
      priceMinor:
          (json['priceMinor'] ?? json['price_minor'] ?? json['price'] as num?)
                  is num
              ? ((json['priceMinor'] ?? json['price_minor'] ?? json['price'])
                        as num)
                    .toInt()
              : 0,
      currency: json['currency']?.toString() ?? 'VND',
      status: json['status']?.toString() ?? 'active',
      inventoryQuantity: (json['inventoryQuantity'] as num?)?.toInt(),
      categoryId: json['categoryId']?.toString() ?? '',
      categoryName: json['categoryName']?.toString() ?? '',
      imageId: json['imageId']?.toString() ?? '',
      isFeatured: json['isFeatured'] == true,
      itemKind: json['itemKind']?.toString() ?? 'product',
      packages: pkgs,
    );
  }

  final String id;
  final String siteId;
  final String name;
  final String slug;
  final String description;
  final int priceMinor;
  final String currency;
  final String status;
  final int? inventoryQuantity;
  final String categoryId;
  final String categoryName;
  final String imageId;
  final bool isFeatured;
  final String itemKind;
  final List<ProductPackageItem> packages;
}

class CartLineItem {
  const CartLineItem({
    required this.itemKey,
    required this.productId,
    required this.packageId,
    required this.name,
    required this.packageName,
    required this.imageId,
    required this.quantity,
    required this.unitPrice,
    required this.lineTotal,
    required this.currency,
  });

  factory CartLineItem.fromJson(Map<String, dynamic> json) => CartLineItem(
    itemKey: json['itemKey']?.toString() ?? '',
    productId: json['productId']?.toString() ?? '',
    packageId: json['packageId']?.toString(),
    name: json['name']?.toString() ?? 'Sản phẩm',
    packageName: json['packageName']?.toString(),
    imageId: json['imageId']?.toString() ?? '',
    quantity: (json['quantity'] as num?)?.toInt() ?? 1,
    unitPrice: (json['unitPrice'] as num?)?.toInt() ?? 0,
    lineTotal: (json['lineTotal'] as num?)?.toInt() ?? 0,
    currency: json['currency']?.toString() ?? 'VND',
  );

  final String itemKey;
  final String productId;
  final String? packageId;
  final String name;
  final String? packageName;
  final String imageId;
  final int quantity;
  final int unitPrice;
  final int lineTotal;
  final String currency;
}

class ShopCart {
  const ShopCart({
    required this.items,
    required this.itemCount,
    required this.subtotal,
    required this.discount,
    required this.voucherCode,
    required this.voucherValid,
    required this.voucherMessage,
    required this.total,
    required this.currency,
  });

  factory ShopCart.fromJson(Map<String, dynamic> json) {
    final rawItems = json['items'];
    final items = rawItems is List
        ? rawItems
              .whereType<Map>()
              .map(
                (item) => CartLineItem.fromJson(
                  Map<String, dynamic>.from(item),
                ),
              )
              .toList(growable: false)
        : const <CartLineItem>[];
    return ShopCart(
      items: items,
      itemCount: (json['itemCount'] as num?)?.toInt() ?? items.length,
      subtotal: (json['subtotal'] as num?)?.toInt() ?? 0,
      discount: (json['discount'] as num?)?.toInt() ?? 0,
      voucherCode: json['voucherCode']?.toString() ?? '',
      voucherValid: json['voucherValid'] == true,
      voucherMessage: json['voucherMessage']?.toString(),
      total: (json['total'] as num?)?.toInt() ?? 0,
      currency: json['currency']?.toString() ?? 'VND',
    );
  }

  final List<CartLineItem> items;
  final int itemCount;
  final int subtotal;
  final int discount;
  final String voucherCode;
  final bool voucherValid;
  final String? voucherMessage;
  final int total;
  final String currency;
}

class OrderLineItem {
  const OrderLineItem({
    required this.id,
    required this.productId,
    required this.name,
    required this.quantity,
    required this.unitPriceMinor,
    required this.lineTotalMinor,
  });

  factory OrderLineItem.fromJson(Map<String, dynamic> json) => OrderLineItem(
    id: json['id']?.toString() ?? '',
    productId: json['productId']?.toString() ?? '',
    name: json['name']?.toString() ?? '',
    quantity: (json['quantity'] as num?)?.toInt() ?? 1,
    unitPriceMinor: (json['unitPriceMinor'] as num?)?.toInt() ?? 0,
    lineTotalMinor: (json['lineTotalMinor'] as num?)?.toInt() ?? 0,
  );

  final String id;
  final String productId;
  final String name;
  final int quantity;
  final int unitPriceMinor;
  final int lineTotalMinor;
}

class ShopOrder {
  const ShopOrder({
    required this.id,
    required this.orderNumber,
    required this.status,
    required this.subtotalMinor,
    required this.discountMinor,
    required this.totalMinor,
    required this.currency,
    required this.voucherCode,
    required this.customerName,
    required this.customerEmail,
    required this.customerPhone,
    required this.customerAddress,
    required this.customerNotes,
    required this.items,
    required this.createdAt,
  });

  factory ShopOrder.fromJson(Map<String, dynamic> json) {
    final cust = json['customer'] is Map
        ? Map<String, dynamic>.from(json['customer'] as Map)
        : const <String, dynamic>{};
    final rawItems = json['items'];
    final items = rawItems is List
        ? rawItems
              .whereType<Map>()
              .map(
                (item) => OrderLineItem.fromJson(
                  Map<String, dynamic>.from(item),
                ),
              )
              .toList(growable: false)
        : const <OrderLineItem>[];
    return ShopOrder(
      id: json['id']?.toString() ?? '',
      orderNumber: json['orderNumber']?.toString() ?? '',
      status: json['status']?.toString() ?? 'pending',
      subtotalMinor: (json['subtotalMinor'] as num?)?.toInt() ?? 0,
      discountMinor: (json['discountMinor'] as num?)?.toInt() ?? 0,
      totalMinor: (json['totalMinor'] as num?)?.toInt() ?? 0,
      currency: json['currency']?.toString() ?? 'VND',
      voucherCode: json['voucherCode']?.toString() ?? '',
      customerName: cust['fullName']?.toString() ?? 'Khách lẻ',
      customerEmail: cust['email']?.toString() ?? '',
      customerPhone: cust['phone']?.toString() ?? '',
      customerAddress: cust['address']?.toString() ?? '',
      customerNotes: cust['notes']?.toString() ?? '',
      items: items,
      createdAt: json['createdAt']?.toString(),
    );
  }

  final String id;
  final String orderNumber;
  final String status;
  final int subtotalMinor;
  final int discountMinor;
  final int totalMinor;
  final String currency;
  final String voucherCode;
  final String customerName;
  final String customerEmail;
  final String customerPhone;
  final String customerAddress;
  final String customerNotes;
  final List<OrderLineItem> items;
  final String? createdAt;
}

class ShopVoucher {
  const ShopVoucher({
    required this.id,
    required this.code,
    required this.discountType,
    required this.discountValue,
    required this.status,
    required this.startsAt,
    required this.endsAt,
    required this.usageLimit,
    required this.usageCount,
    required this.minOrderMinor,
    required this.maxDiscountMinor,
    required this.description,
  });

  factory ShopVoucher.fromJson(Map<String, dynamic> json) => ShopVoucher(
    id: json['id']?.toString() ?? '',
    code: json['code']?.toString() ?? '',
    discountType: json['discountType']?.toString() ?? 'fixed',
    discountValue: (json['discountValue'] as num?)?.toInt() ?? 0,
    status: json['status']?.toString() ?? 'active',
    startsAt: json['startsAt']?.toString(),
    endsAt: json['endsAt']?.toString(),
    usageLimit: (json['usageLimit'] as num?)?.toInt(),
    usageCount: (json['usageCount'] as num?)?.toInt() ?? 0,
    minOrderMinor: (json['minOrderMinor'] as num?)?.toInt() ?? 0,
    maxDiscountMinor: (json['maxDiscountMinor'] as num?)?.toInt() ?? 0,
    description: json['description']?.toString() ?? '',
  );

  final String id;
  final String code;
  final String discountType;
  final int discountValue;
  final String status;
  final String? startsAt;
  final String? endsAt;
  final int? usageLimit;
  final int usageCount;
  final int minOrderMinor;
  final int maxDiscountMinor;
  final String description;
}

class BookingServiceOption {
  const BookingServiceOption({
    required this.id,
    required this.name,
    required this.durationMinutes,
    required this.priceMinor,
    required this.description,
  });

  factory BookingServiceOption.fromJson(Map<String, dynamic> json) =>
      BookingServiceOption(
        id: json['id']?.toString() ?? '',
        name: json['name']?.toString() ?? '',
        durationMinutes: (json['durationMinutes'] as num?)?.toInt() ?? 60,
        priceMinor: (json['priceMinor'] as num?)?.toInt() ?? 0,
        description: json['description']?.toString() ?? '',
      );

  final String id;
  final String name;
  final int durationMinutes;
  final int priceMinor;
  final String description;

  Map<String, dynamic> toJson() => <String, dynamic>{
    'id': id,
    'name': name,
    'durationMinutes': durationMinutes,
    'priceMinor': priceMinor,
    'description': description,
  };
}

class BookingConfigModel {
  const BookingConfigModel({
    required this.slotDurationMinutes,
    required this.maxConcurrentBookings,
    required this.openTime,
    required this.closeTime,
    required this.timezoneOffsetMinutes,
    required this.workingDays,
    required this.services,
  });

  factory BookingConfigModel.fromJson(Map<String, dynamic> json) {
    final rawDays = json['workingDays'];
    final days = rawDays is List
        ? rawDays
              .map((e) => (e is num) ? e.toInt() : int.tryParse(e.toString()))
              .whereType<int>()
              .toList(growable: false)
        : const <int>[0, 1, 2, 3, 4, 5, 6];
    final rawServices = json['services'];
    final services = rawServices is List
        ? rawServices
              .whereType<Map>()
              .map(
                (e) => BookingServiceOption.fromJson(
                  Map<String, dynamic>.from(e),
                ),
              )
              .toList(growable: false)
        : const <BookingServiceOption>[];
    return BookingConfigModel(
      slotDurationMinutes: (json['slotDurationMinutes'] as num?)?.toInt() ?? 60,
      maxConcurrentBookings:
          (json['maxConcurrentBookings'] as num?)?.toInt() ?? 1,
      openTime: json['openTime']?.toString() ?? '08:30',
      closeTime: json['closeTime']?.toString() ?? '20:30',
      timezoneOffsetMinutes:
          (json['timezoneOffsetMinutes'] as num?)?.toInt() ?? 420,
      workingDays: days,
      services: services,
    );
  }

  final int slotDurationMinutes;
  final int maxConcurrentBookings;
  final String openTime;
  final String closeTime;
  final int timezoneOffsetMinutes;
  final List<int> workingDays;
  final List<BookingServiceOption> services;

  Map<String, dynamic> toJson() => <String, dynamic>{
    'slotDurationMinutes': slotDurationMinutes,
    'maxConcurrentBookings': maxConcurrentBookings,
    'openTime': openTime,
    'closeTime': closeTime,
    'timezoneOffsetMinutes': timezoneOffsetMinutes,
    'workingDays': workingDays,
    'services': services.map((s) => s.toJson()).toList(),
  };
}

class BookingSlotItem {
  const BookingSlotItem({
    required this.startsAt,
    required this.endsAt,
    required this.label,
    required this.bookedCount,
    required this.remainingCapacity,
    required this.isPast,
    required this.available,
  });

  factory BookingSlotItem.fromJson(Map<String, dynamic> json) =>
      BookingSlotItem(
        startsAt: json['startsAt']?.toString() ?? '',
        endsAt: json['endsAt']?.toString() ?? '',
        label: json['label']?.toString() ?? '',
        bookedCount: (json['bookedCount'] as num?)?.toInt() ?? 0,
        remainingCapacity: (json['remainingCapacity'] as num?)?.toInt() ?? 0,
        isPast: json['isPast'] == true,
        available: json['available'] == true,
      );

  final String startsAt;
  final String endsAt;
  final String label;
  final int bookedCount;
  final int remainingCapacity;
  final bool isPast;
  final bool available;
}

class BookingRecord {
  const BookingRecord({
    required this.id,
    required this.serviceName,
    required this.startsAt,
    required this.endsAt,
    required this.status,
    required this.notes,
    required this.partySize,
    required this.customerName,
    required this.customerEmail,
    required this.customerPhone,
    required this.createdAt,
  });

  factory BookingRecord.fromJson(Map<String, dynamic> json) {
    final cust = json['customer'] is Map
        ? Map<String, dynamic>.from(json['customer'] as Map)
        : const <String, dynamic>{};
    return BookingRecord(
      id: json['id']?.toString() ?? '',
      serviceName: json['serviceName']?.toString() ?? '',
      startsAt: json['startsAt']?.toString(),
      endsAt: json['endsAt']?.toString(),
      status: json['status']?.toString() ?? 'pending',
      notes: json['notes']?.toString() ?? '',
      partySize: (json['partySize'] as num?)?.toInt(),
      customerName: cust['fullName']?.toString() ?? 'Khách đặt lịch',
      customerEmail: cust['email']?.toString() ?? '',
      customerPhone: cust['phone']?.toString() ?? '',
      createdAt: json['createdAt']?.toString(),
    );
  }

  final String id;
  final String serviceName;
  final String? startsAt;
  final String? endsAt;
  final String status;
  final String notes;
  final int? partySize;
  final String customerName;
  final String customerEmail;
  final String customerPhone;
  final String? createdAt;
}

class CustomerSummary {
  const CustomerSummary({
    required this.id,
    required this.fullName,
    required this.email,
    required this.phone,
    required this.address,
    required this.orderCount,
    required this.totalSpentMinor,
    required this.bookingCount,
    required this.lastOrderAt,
    required this.lastBookingAt,
    required this.lastActivityAt,
  });

  factory CustomerSummary.fromJson(Map<String, dynamic> json) =>
      CustomerSummary(
        id: json['id']?.toString() ?? '',
        fullName: json['fullName']?.toString() ?? 'Khách lẻ',
        email: json['email']?.toString() ?? '',
        phone: json['phone']?.toString() ?? '',
        address: json['address']?.toString() ?? '',
        orderCount: (json['orderCount'] as num?)?.toInt() ?? 0,
        totalSpentMinor: (json['totalSpentMinor'] as num?)?.toInt() ?? 0,
        bookingCount: (json['bookingCount'] as num?)?.toInt() ?? 0,
        lastOrderAt: json['lastOrderAt']?.toString(),
        lastBookingAt: json['lastBookingAt']?.toString(),
        lastActivityAt: json['lastActivityAt']?.toString(),
      );

  final String id;
  final String fullName;
  final String email;
  final String phone;
  final String address;
  final int orderCount;
  final int totalSpentMinor;
  final int bookingCount;
  final String? lastOrderAt;
  final String? lastBookingAt;
  final String? lastActivityAt;
}

class DailyMetricPoint {
  const DailyMetricPoint({
    required this.date,
    required this.label,
    required this.revenueMinor,
    required this.orderCount,
    required this.bookingCount,
  });

  factory DailyMetricPoint.fromJson(Map<String, dynamic> json) =>
      DailyMetricPoint(
        date: json['date']?.toString() ?? '',
        label: json['label']?.toString() ?? '',
        revenueMinor: (json['revenueMinor'] as num?)?.toInt() ?? 0,
        orderCount: (json['orderCount'] as num?)?.toInt() ?? 0,
        bookingCount: (json['bookingCount'] as num?)?.toInt() ?? 0,
      );

  final String date;
  final String label;
  final int revenueMinor;
  final int orderCount;
  final int bookingCount;
}

class TopProductMetric {
  const TopProductMetric({
    required this.productId,
    required this.name,
    required this.quantitySold,
    required this.revenueMinor,
  });

  factory TopProductMetric.fromJson(Map<String, dynamic> json) =>
      TopProductMetric(
        productId: json['productId']?.toString() ?? '',
        name: json['name']?.toString() ?? '',
        quantitySold: (json['quantitySold'] as num?)?.toInt() ?? 0,
        revenueMinor: (json['revenueMinor'] as num?)?.toInt() ?? 0,
      );

  final String productId;
  final String name;
  final int quantitySold;
  final int revenueMinor;
}

class DashboardAnalytics {
  const DashboardAnalytics({
    required this.days,
    required this.totalRevenueMinor,
    required this.paidRevenueMinor,
    required this.totalOrders,
    required this.totalBookings,
    required this.pendingBookings,
    required this.totalCustomers,
    required this.activeProducts,
    required this.activeVouchers,
    required this.ordersByStatus,
    required this.bookingsByStatus,
    required this.dailySeries,
    required this.topProducts,
  });

  factory DashboardAnalytics.fromJson(Map<String, dynamic> json) {
    final kpis = json['kpis'] is Map
        ? Map<String, dynamic>.from(json['kpis'] as Map)
        : const <String, dynamic>{};
    final rawOrderStatus = json['ordersByStatus'] is Map
        ? Map<String, dynamic>.from(json['ordersByStatus'] as Map)
        : const <String, dynamic>{};
    final rawBookingStatus = json['bookingsByStatus'] is Map
        ? Map<String, dynamic>.from(json['bookingsByStatus'] as Map)
        : const <String, dynamic>{};
    final rawDaily = json['dailySeries'];
    final rawTop = json['topProducts'];

    return DashboardAnalytics(
      days: (json['days'] as num?)?.toInt() ?? 7,
      totalRevenueMinor: (kpis['totalRevenueMinor'] as num?)?.toInt() ?? 0,
      paidRevenueMinor: (kpis['paidRevenueMinor'] as num?)?.toInt() ?? 0,
      totalOrders: (kpis['totalOrders'] as num?)?.toInt() ?? 0,
      totalBookings: (kpis['totalBookings'] as num?)?.toInt() ?? 0,
      pendingBookings: (kpis['pendingBookings'] as num?)?.toInt() ?? 0,
      totalCustomers: (kpis['totalCustomers'] as num?)?.toInt() ?? 0,
      activeProducts: (kpis['activeProducts'] as num?)?.toInt() ?? 0,
      activeVouchers: (kpis['activeVouchers'] as num?)?.toInt() ?? 0,
      ordersByStatus: rawOrderStatus.map(
        (k, v) => MapEntry(k, (v as num?)?.toInt() ?? 0),
      ),
      bookingsByStatus: rawBookingStatus.map(
        (k, v) => MapEntry(k, (v as num?)?.toInt() ?? 0),
      ),
      dailySeries: rawDaily is List
          ? rawDaily
                .whereType<Map>()
                .map(
                  (e) => DailyMetricPoint.fromJson(
                    Map<String, dynamic>.from(e),
                  ),
                )
                .toList(growable: false)
          : const <DailyMetricPoint>[],
      topProducts: rawTop is List
          ? rawTop
                .whereType<Map>()
                .map(
                  (e) => TopProductMetric.fromJson(
                    Map<String, dynamic>.from(e),
                  ),
                )
                .toList(growable: false)
          : const <TopProductMetric>[],
    );
  }

  final int days;
  final int totalRevenueMinor;
  final int paidRevenueMinor;
  final int totalOrders;
  final int totalBookings;
  final int pendingBookings;
  final int totalCustomers;
  final int activeProducts;
  final int activeVouchers;
  final Map<String, int> ordersByStatus;
  final Map<String, int> bookingsByStatus;
  final List<DailyMetricPoint> dailySeries;
  final List<TopProductMetric> topProducts;
}
