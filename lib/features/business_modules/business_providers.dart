import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';
import '../studio/shop_blocks.dart'
    show cartResourceProvider, shopResourcesProvider;
import '../studio/studio_data_provider.dart';
import 'business_models.dart';

final selectedBusinessSiteIdProvider = StateProvider<String?>((ref) => null);

final activeBusinessSiteIdProvider = Provider<String?>((ref) {
  final selected = ref.watch(selectedBusinessSiteIdProvider);
  final sites = ref.watch(sitesProvider).valueOrNull;
  if (selected != null &&
      selected.isNotEmpty &&
      (sites == null || sites.any((s) => s['id']?.toString() == selected))) {
    return selected;
  }
  if (sites != null && sites.isNotEmpty) {
    return sites.first['id']?.toString();
  }
  return null;
});

final shopCategoriesProvider = FutureProvider<List<ShopCategory>>((ref) async {
  final siteId = ref.watch(activeBusinessSiteIdProvider);
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>(
        '/products/categories',
        queryParameters: {
          if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
        },
      );
  final raw = response.data?['categories'];
  if (raw is! List) return const [];
  return raw
      .whereType<Map>()
      .map((item) => ShopCategory.fromJson(Map<String, dynamic>.from(item)))
      .toList(growable: false);
});

typedef ProductsFilter = ({String categoryId, String status, String query});

final shopProductsProvider =
    FutureProvider.family<List<ShopProduct>, ProductsFilter>((
      ref,
      filter,
    ) async {
      final siteId = ref.watch(activeBusinessSiteIdProvider);
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/products',
            queryParameters: {
              if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
              if (filter.categoryId.isNotEmpty) 'categoryId': filter.categoryId,
              if (filter.status.isNotEmpty && filter.status != 'all')
                'status': filter.status,
              if (filter.query.isNotEmpty) 'q': filter.query,
              'limit': 200,
            },
          );
      final raw = response.data?['products'];
      if (raw is! List) return const [];
      return raw
          .whereType<Map>()
          .map((item) => ShopProduct.fromJson(Map<String, dynamic>.from(item)))
          .toList(growable: false);
    });

final shopCartProvider = FutureProvider<ShopCart>((ref) async {
  final siteId = ref.watch(activeBusinessSiteIdProvider);
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>(
        '/cart',
        queryParameters: {
          if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
        },
      );
  final rawCart = response.data?['cart'];
  if (rawCart is Map) {
    return ShopCart.fromJson(Map<String, dynamic>.from(rawCart));
  }
  return const ShopCart(
    items: [],
    itemCount: 0,
    subtotal: 0,
    discount: 0,
    voucherCode: '',
    voucherValid: false,
    voucherMessage: null,
    total: 0,
    currency: 'VND',
  );
});

typedef OrdersFilter = ({String status, String query});

final shopOrdersProvider = FutureProvider.family<List<ShopOrder>, OrdersFilter>(
  (ref, filter) async {
    final siteId = ref.watch(activeBusinessSiteIdProvider);
    final response = await ref
        .read(apiClientProvider)
        .dio
        .get<Map<String, dynamic>>(
          '/orders',
          queryParameters: {
            if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
            if (filter.status.isNotEmpty && filter.status != 'all')
              'status': filter.status,
            if (filter.query.isNotEmpty) 'q': filter.query,
          },
        );
    final raw = response.data?['orders'];
    if (raw is! List) return const [];
    return raw
        .whereType<Map>()
        .map((item) => ShopOrder.fromJson(Map<String, dynamic>.from(item)))
        .toList(growable: false);
  },
);

final shopVouchersProvider = FutureProvider<List<ShopVoucher>>((ref) async {
  final siteId = ref.watch(activeBusinessSiteIdProvider);
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>(
        '/vouchers',
        queryParameters: {
          if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
        },
      );
  final raw = response.data?['vouchers'];
  if (raw is! List) return const [];
  return raw
      .whereType<Map>()
      .map((item) => ShopVoucher.fromJson(Map<String, dynamic>.from(item)))
      .toList(growable: false);
});

final bookingConfigProvider = FutureProvider<BookingConfigModel>((ref) async {
  final siteId = ref.watch(activeBusinessSiteIdProvider);
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>(
        '/bookings/config',
        queryParameters: {
          if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
        },
      );
  final raw = response.data?['config'];
  if (raw is Map) {
    return BookingConfigModel.fromJson(Map<String, dynamic>.from(raw));
  }
  return BookingConfigModel.fromJson(const {});
});

typedef AvailabilityFilter = ({String date, String serviceName});
typedef AvailabilityResult = ({
  bool isWorkingDay,
  int durationMinutes,
  int maxConcurrentBookings,
  List<BookingSlotItem> slots,
});

final bookingAvailabilityProvider =
    FutureProvider.family<AvailabilityResult, AvailabilityFilter>((
      ref,
      filter,
    ) async {
      final siteId = ref.watch(activeBusinessSiteIdProvider);
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/bookings/availability',
            queryParameters: {
              if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
              'date': filter.date,
              if (filter.serviceName.isNotEmpty)
                'serviceName': filter.serviceName,
            },
          );
      final data = response.data ?? const <String, dynamic>{};
      final rawSlots = data['slots'];
      final slots = rawSlots is List
          ? rawSlots
                .whereType<Map>()
                .map(
                  (e) =>
                      BookingSlotItem.fromJson(Map<String, dynamic>.from(e)),
                )
                .toList(growable: false)
          : const <BookingSlotItem>[];
      return (
        isWorkingDay: data['isWorkingDay'] != false,
        durationMinutes: (data['durationMinutes'] as num?)?.toInt() ?? 60,
        maxConcurrentBookings:
            (data['maxConcurrentBookings'] as num?)?.toInt() ?? 1,
        slots: slots,
      );
    });

typedef BookingsFilter = ({String status, String date, String query});
typedef BookingsListResult = ({
  int pendingCount,
  Map<String, int> countsByStatus,
  List<BookingRecord> items,
});

final bookingsListProvider =
    FutureProvider.family<BookingsListResult, BookingsFilter>((
      ref,
      filter,
    ) async {
      final siteId = ref.watch(activeBusinessSiteIdProvider);
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/bookings',
            queryParameters: {
              if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
              if (filter.status.isNotEmpty && filter.status != 'all')
                'status': filter.status,
              if (filter.date.isNotEmpty) 'date': filter.date,
              if (filter.query.isNotEmpty) 'q': filter.query,
            },
          );
      final data = response.data ?? const <String, dynamic>{};
      final rawBookings = data['bookings'];
      final rawCounts = data['countsByStatus'];
      final counts = <String, int>{};
      if (rawCounts is Map) {
        for (final entry in rawCounts.entries) {
          counts[entry.key.toString()] = (entry.value as num?)?.toInt() ?? 0;
        }
      }
      final items = rawBookings is List
          ? rawBookings
                .whereType<Map>()
                .map(
                  (e) => BookingRecord.fromJson(Map<String, dynamic>.from(e)),
                )
                .toList(growable: false)
          : const <BookingRecord>[];
      return (
        pendingCount: (data['pendingCount'] as num?)?.toInt() ?? 0,
        countsByStatus: counts,
        items: items,
      );
    });

final pendingBookingsCountProvider = FutureProvider<int>((ref) async {
  final session = ref.watch(authProvider).valueOrNull;
  if (session == null) return 0;
  final siteId = ref.watch(activeBusinessSiteIdProvider);
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>(
        '/bookings',
        queryParameters: {
          if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
          'status': 'pending',
          'limit': 1,
        },
      );
  return (response.data?['pendingCount'] as num?)?.toInt() ?? 0;
});

typedef CustomersFilter = ({String source, String query});

final customersListProvider =
    FutureProvider.family<List<CustomerSummary>, CustomersFilter>((
      ref,
      filter,
    ) async {
      final siteId = ref.watch(activeBusinessSiteIdProvider);
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/customers',
            queryParameters: {
              if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
              if (filter.source.isNotEmpty) 'source': filter.source,
              if (filter.query.isNotEmpty) 'q': filter.query,
            },
          );
      final raw = response.data?['customers'];
      if (raw is! List) return const [];
      return raw
          .whereType<Map>()
          .map(
            (item) => CustomerSummary.fromJson(Map<String, dynamic>.from(item)),
          )
          .toList(growable: false);
    });

final dashboardAnalyticsProvider =
    FutureProvider.family<DashboardAnalytics, int>((ref, days) async {
      final siteId = ref.watch(activeBusinessSiteIdProvider);
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/analytics/dashboard',
            queryParameters: {
              if (siteId != null && siteId.isNotEmpty) 'siteId': siteId,
              'days': days,
            },
          );
      return DashboardAnalytics.fromJson(
        response.data ?? const <String, dynamic>{},
      );
    });

class BusinessActionsController {
  const BusinessActionsController(this.ref);
  final Ref ref;

  String? get _siteId => ref.read(activeBusinessSiteIdProvider);

  void _invalidateCatalog() {
    ref.invalidate(shopCategoriesProvider);
    ref.invalidate(shopProductsProvider);
    ref.invalidate(shopResourcesProvider);
    ref.invalidate(dashboardAnalyticsProvider);
  }

  void _invalidateCart() {
    ref.invalidate(shopCartProvider);
    ref.invalidate(cartResourceProvider);
  }

  void _invalidateOrders() {
    ref.invalidate(shopOrdersProvider);
    ref.invalidate(customersListProvider);
    ref.invalidate(dashboardAnalyticsProvider);
    ref.invalidate(shopVouchersProvider);
  }

  void _invalidateBookings() {
    ref.invalidate(bookingsListProvider);
    ref.invalidate(bookingAvailabilityProvider);
    ref.invalidate(pendingBookingsCountProvider);
    ref.invalidate(customersListProvider);
    ref.invalidate(dashboardAnalyticsProvider);
  }

  Future<void> createCategory({
    required String name,
    String description = '',
    int? sortOrder,
  }) async {
    await ref.read(apiClientProvider).dio.post<Map<String, dynamic>>(
      '/products/categories',
      data: {
        if (_siteId != null) 'siteId': _siteId,
        'name': name,
        'description': description,
        if (sortOrder != null) 'sortOrder': sortOrder,
      },
    );
    _invalidateCatalog();
  }

  Future<void> updateCategory({
    required String categoryId,
    required String name,
    String description = '',
    int? sortOrder,
  }) async {
    await ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/products/categories/$categoryId',
          data: {
            if (_siteId != null) 'siteId': _siteId,
            'name': name,
            'description': description,
            if (sortOrder != null) 'sortOrder': sortOrder,
          },
        );
    _invalidateCatalog();
  }

  Future<void> deleteCategory(String categoryId) async {
    await ref
        .read(apiClientProvider)
        .dio
        .delete<Map<String, dynamic>>(
          '/products/categories/$categoryId',
          queryParameters: {if (_siteId != null) 'siteId': _siteId},
        );
    _invalidateCatalog();
  }

  Future<void> createProduct(Map<String, dynamic> payload) async {
    await ref.read(apiClientProvider).dio.post<Map<String, dynamic>>(
      '/products',
      data: {if (_siteId != null) 'siteId': _siteId, ...payload},
    );
    _invalidateCatalog();
  }

  Future<void> updateProduct(
    String productId,
    Map<String, dynamic> payload,
  ) async {
    await ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>('/products/$productId', data: payload);
    _invalidateCatalog();
    _invalidateCart();
  }

  Future<void> deleteProduct(String productId) async {
    await ref
        .read(apiClientProvider)
        .dio
        .delete<Map<String, dynamic>>('/products/$productId');
    _invalidateCatalog();
    _invalidateCart();
  }

  Future<void> addToCart({
    required String productId,
    String? packageId,
    int quantity = 1,
  }) async {
    await ref.read(apiClientProvider).dio.post<Map<String, dynamic>>(
      '/cart',
      data: {
        if (_siteId != null) 'siteId': _siteId,
        'action': 'add',
        'productId': productId,
        if (packageId != null && packageId.isNotEmpty) 'packageId': packageId,
        'quantity': quantity,
      },
    );
    _invalidateCart();
  }

  Future<void> updateCartQuantity({
    required String itemKey,
    required int quantity,
  }) async {
    await ref.read(apiClientProvider).dio.post<Map<String, dynamic>>(
      '/cart',
      data: {
        if (_siteId != null) 'siteId': _siteId,
        'action': 'update',
        'itemKey': itemKey,
        'quantity': quantity,
      },
    );
    _invalidateCart();
  }

  Future<void> applyCartVoucher(String code) async {
    await ref.read(apiClientProvider).dio.post<Map<String, dynamic>>(
      '/cart',
      data: {
        if (_siteId != null) 'siteId': _siteId,
        'action': 'apply_voucher',
        'voucherCode': code,
      },
    );
    _invalidateCart();
  }

  Future<void> clearCart() async {
    await ref.read(apiClientProvider).dio.post<Map<String, dynamic>>(
      '/cart',
      data: {if (_siteId != null) 'siteId': _siteId, 'action': 'clear'},
    );
    _invalidateCart();
  }

  Future<ShopOrder> checkoutFromCart({
    required String fullName,
    String email = '',
    String phone = '',
    String address = '',
    String notes = '',
    String? voucherCode,
  }) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/orders',
          data: {
            if (_siteId != null) 'siteId': _siteId,
            if (voucherCode != null) 'voucherCode': voucherCode,
            'customer': {
              'fullName': fullName,
              if (email.trim().isNotEmpty) 'email': email.trim(),
              if (phone.trim().isNotEmpty) 'phone': phone.trim(),
              if (address.trim().isNotEmpty) 'address': address.trim(),
              if (notes.trim().isNotEmpty) 'notes': notes.trim(),
            },
          },
        );
    _invalidateCart();
    _invalidateCatalog();
    _invalidateOrders();
    final orderJson = response.data?['order'];
    return ShopOrder.fromJson(
      orderJson is Map
          ? Map<String, dynamic>.from(orderJson)
          : const <String, dynamic>{},
    );
  }

  Future<void> updateOrderStatus({
    required String orderId,
    required String status,
  }) async {
    await ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/orders/$orderId',
          data: {'status': status},
        );
    _invalidateCatalog();
    _invalidateOrders();
  }

  Future<void> createVoucher(Map<String, dynamic> payload) async {
    await ref.read(apiClientProvider).dio.post<Map<String, dynamic>>(
      '/vouchers',
      data: {if (_siteId != null) 'siteId': _siteId, ...payload},
    );
    ref.invalidate(shopVouchersProvider);
    ref.invalidate(dashboardAnalyticsProvider);
  }

  Future<void> updateVoucher(
    String voucherId,
    Map<String, dynamic> payload,
  ) async {
    await ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>('/vouchers/$voucherId', data: payload);
    ref.invalidate(shopVouchersProvider);
    ref.invalidate(dashboardAnalyticsProvider);
    _invalidateCart();
  }

  Future<void> deleteVoucher(String voucherId) async {
    await ref
        .read(apiClientProvider)
        .dio
        .delete<Map<String, dynamic>>('/vouchers/$voucherId');
    ref.invalidate(shopVouchersProvider);
    ref.invalidate(dashboardAnalyticsProvider);
    _invalidateCart();
  }

  Future<void> saveBookingConfig(BookingConfigModel config) async {
    await ref.read(apiClientProvider).dio.put<Map<String, dynamic>>(
      '/bookings/config',
      data: {
        if (_siteId != null) 'siteId': _siteId,
        'config': config.toJson(),
      },
    );
    ref.invalidate(bookingConfigProvider);
    ref.invalidate(bookingAvailabilityProvider);
  }

  Future<BookingRecord> createBooking({
    required String serviceName,
    required String startsAtIso,
    String? endsAtIso,
    required String fullName,
    String email = '',
    String phone = '',
    int? partySize,
    String notes = '',
  }) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/bookings',
          data: {
            if (_siteId != null) 'siteId': _siteId,
            'serviceName': serviceName,
            'startsAt': startsAtIso,
            if (endsAtIso != null && endsAtIso.isNotEmpty) 'endsAt': endsAtIso,
            'notes': notes,
            'customer': {
              'fullName': fullName,
              if (email.trim().isNotEmpty) 'email': email.trim(),
              if (phone.trim().isNotEmpty) 'phone': phone.trim(),
              if (partySize != null && partySize > 0) 'partySize': partySize,
            },
          },
        );
    _invalidateBookings();
    final bookingJson = response.data?['booking'];
    return BookingRecord.fromJson(
      bookingJson is Map
          ? Map<String, dynamic>.from(bookingJson)
          : const <String, dynamic>{},
    );
  }

  Future<void> updateBookingStatus({
    required String bookingId,
    required String status,
    String? notes,
  }) async {
    await ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/bookings/$bookingId',
          data: {
            'status': status,
            if (notes != null) 'notes': notes,
          },
        );
    _invalidateBookings();
  }
}

final businessActionsProvider = Provider<BusinessActionsController>(
  (ref) => BusinessActionsController(ref),
);
