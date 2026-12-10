import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'public_site_models.dart';

const String kPublicApiBaseUrl = String.fromEnvironment(
  'API_BASE_URL',
  defaultValue: 'http://localhost:8080/api/v1',
);

final publicDioProvider = Provider<Dio>((ref) {
  final dio = Dio(
    BaseOptions(
      baseUrl: kPublicApiBaseUrl,
      connectTimeout: const Duration(seconds: 15),
      receiveTimeout: const Duration(seconds: 30),
      sendTimeout: const Duration(seconds: 30),
      headers: const <String, String>{'accept': 'application/json'},
    ),
  );
  ref.onDispose(dio.close);
  return dio;
});

typedef PublicSiteResolveKey = ({
  String? siteSlug,
  String? pageSlug,
  String? host,
});

final publicSitePayloadProvider =
    FutureProvider.family<PublicSitePayload, PublicSiteResolveKey>((
      ref,
      key,
    ) async {
      final dio = ref.read(publicDioProvider);
      final response = await dio.get<Map<String, dynamic>>(
        '/public/resolve',
        queryParameters: <String, dynamic>{
          if (key.siteSlug != null && key.siteSlug!.isNotEmpty)
            'siteSlug': key.siteSlug,
          if (key.pageSlug != null && key.pageSlug!.isNotEmpty)
            'pageSlug': key.pageSlug,
          if (key.host != null && key.host!.isNotEmpty) 'host': key.host,
        },
      );
      return PublicSitePayload.fromJson(
        response.data ?? const <String, dynamic>{},
      );
    });

final publicSiteCatalogProvider =
    FutureProvider.family<PublicCatalogData, String>((ref, siteSlug) async {
      final dio = ref.read(publicDioProvider);
      final response = await dio.get<Map<String, dynamic>>(
        '/public/sites/$siteSlug/catalog',
      );
      return PublicCatalogData.fromJson(
        response.data ?? const <String, dynamic>{},
      );
    });

typedef PublicBookingSlotsKey = ({
  String siteSlug,
  String dateYmd,
  String serviceName,
});

final publicBookingSlotsProvider =
    FutureProvider.family<PublicBookingAvailability, PublicBookingSlotsKey>((
      ref,
      key,
    ) async {
      final dio = ref.read(publicDioProvider);
      final response = await dio.get<Map<String, dynamic>>(
        '/public/sites/${key.siteSlug}/bookings',
        queryParameters: <String, dynamic>{
          'date': key.dateYmd,
          if (key.serviceName.isNotEmpty) 'serviceName': key.serviceName,
        },
      );
      return PublicBookingAvailability.fromJson(
        response.data ?? const <String, dynamic>{},
      );
    });

final publicCartProvider =
    StateNotifierProvider.family<PublicCartController, PublicCartState, String>(
      (ref, siteSlug) => PublicCartController(ref, siteSlug),
    );

class PublicCartController extends StateNotifier<PublicCartState> {
  PublicCartController(this._ref, this.siteSlug)
    : super(const PublicCartState());

  final Ref _ref;
  final String siteSlug;

  void addItem({
    required PublicProductItem product,
    PublicPackageItem? package,
    int quantity = 1,
  }) {
    final unitPrice = package?.priceMinor ?? product.priceMinor;
    final currency = package?.currency ?? product.currency;
    final incoming = PublicCartLine(
      productId: product.id,
      productName: product.name,
      packageId: package?.id,
      packageName: package?.name,
      unitPriceMinor: unitPrice,
      currency: currency,
      quantity: quantity.clamp(1, 99),
    );

    final updated = <PublicCartLine>[];
    var found = false;
    for (final line in state.lines) {
      if (line.lineKey == incoming.lineKey) {
        updated.add(
          line.copyWith(quantity: (line.quantity + incoming.quantity).clamp(1, 999)),
        );
        found = true;
      } else {
        updated.add(line);
      }
    }
    if (!found) updated.add(incoming);

    state = state.copyWith(
      lines: updated,
      discountMinor: 0,
      clearVoucherMessage: true,
    );
    if (state.voucherCode.isNotEmpty) {
      applyVoucher(state.voucherCode);
    }
  }

  void updateQuantity(String lineKey, int nextQty) {
    if (nextQty <= 0) {
      removeItem(lineKey);
      return;
    }
    final updated = [
      for (final line in state.lines)
        if (line.lineKey == lineKey) line.copyWith(quantity: nextQty) else line,
    ];
    state = state.copyWith(lines: updated, discountMinor: 0);
    if (state.voucherCode.isNotEmpty) {
      applyVoucher(state.voucherCode);
    }
  }

  void removeItem(String lineKey) {
    final updated = state.lines.where((l) => l.lineKey != lineKey).toList();
    state = state.copyWith(
      lines: updated,
      discountMinor: 0,
      voucherCode: updated.isEmpty ? '' : state.voucherCode,
      clearVoucherMessage: updated.isEmpty,
    );
    if (updated.isNotEmpty && state.voucherCode.isNotEmpty) {
      applyVoucher(state.voucherCode);
    }
  }

  void clearVoucher() {
    state = state.copyWith(
      voucherCode: '',
      discountMinor: 0,
      clearVoucherMessage: true,
    );
  }

  Future<bool> applyVoucher(String rawCode) async {
    final code = rawCode.trim().toUpperCase();
    if (code.isEmpty) {
      clearVoucher();
      return false;
    }
    state = state.copyWith(validatingVoucher: true, clearVoucherMessage: true);
    try {
      final response = await _ref
          .read(publicDioProvider)
          .post<Map<String, dynamic>>(
            '/public/sites/$siteSlug/vouchers/validate',
            data: <String, dynamic>{
              'code': code,
              'subtotalMinor': state.subtotalMinor,
            },
          );
      final data = response.data ?? const <String, dynamic>{};
      final valid = data['valid'] == true;
      final discount = (data['discountMinor'] as num?)?.toInt() ?? 0;
      state = state.copyWith(
        validatingVoucher: false,
        voucherCode: valid ? code : '',
        discountMinor: valid ? discount : 0,
        voucherMessage: valid
            ? 'Đã áp mã $code (-$discount ₫)'
            : (data['message']?.toString() ?? 'Mã giảm giá không hợp lệ.'),
      );
      return valid;
    } on DioException catch (err) {
      final msg =
          (err.response?.data is Map
                  ? (err.response?.data['error']?['message'])
                  : null)
              ?.toString() ??
          'Không kiểm tra được mã giảm giá.';
      state = state.copyWith(
        validatingVoucher: false,
        discountMinor: 0,
        voucherMessage: msg,
      );
      return false;
    }
  }

  Future<Map<String, dynamic>> checkout({
    required String fullName,
    required String phone,
    String email = '',
    String address = '',
    String notes = '',
  }) async {
    state = state.copyWith(submittingOrder: true);
    try {
      final response = await _ref
          .read(publicDioProvider)
          .post<Map<String, dynamic>>(
            '/public/sites/$siteSlug/orders',
            data: <String, dynamic>{
              'items': state.lines
                  .map(
                    (l) => <String, dynamic>{
                      'productId': l.productId,
                      if (l.packageId != null && l.packageId!.isNotEmpty)
                        'packageId': l.packageId,
                      'quantity': l.quantity,
                    },
                  )
                  .toList(),
              if (state.voucherCode.isNotEmpty)
                'voucherCode': state.voucherCode,
              'customer': <String, dynamic>{
                'fullName': fullName.trim(),
                'phone': phone.trim(),
                if (email.trim().isNotEmpty) 'email': email.trim(),
                if (address.trim().isNotEmpty) 'address': address.trim(),
                if (notes.trim().isNotEmpty) 'notes': notes.trim(),
              },
            },
          );
      final order = response.data?['order'] is Map
          ? Map<String, dynamic>.from(response.data!['order'] as Map)
          : const <String, dynamic>{};
      state = const PublicCartState();
      _ref.invalidate(publicSiteCatalogProvider(siteSlug));
      return order;
    } finally {
      if (mounted && state.submittingOrder) {
        state = state.copyWith(submittingOrder: false);
      }
    }
  }
}

final publicSiteActionsProvider = Provider<PublicSiteActionsController>(
  PublicSiteActionsController.new,
);

class PublicSiteActionsController {
  const PublicSiteActionsController(this._ref);

  final Ref _ref;

  Future<Map<String, dynamic>> submitBooking({
    required String siteSlug,
    required String serviceName,
    required String startsAt,
    required String endsAt,
    required String fullName,
    required String phone,
    String email = '',
    int? partySize,
    String notes = '',
  }) async {
    final response = await _ref
        .read(publicDioProvider)
        .post<Map<String, dynamic>>(
          '/public/sites/$siteSlug/bookings',
          data: <String, dynamic>{
            'serviceName': serviceName,
            'startsAt': startsAt,
            'endsAt': endsAt,
            'notes': notes.trim(),
            'customer': <String, dynamic>{
              'fullName': fullName.trim(),
              'phone': phone.trim(),
              if (email.trim().isNotEmpty) 'email': email.trim(),
              if (partySize != null && partySize > 0) 'partySize': partySize,
            },
          },
        );
    final booking = response.data?['booking'];
    return booking is Map
        ? Map<String, dynamic>.from(booking)
        : const <String, dynamic>{};
  }

  Future<String> submitContactLead({
    required String siteSlug,
    required String fullName,
    required String phone,
    String email = '',
    String message = '',
  }) async {
    final response = await _ref
        .read(publicDioProvider)
        .post<Map<String, dynamic>>(
          '/public/sites/$siteSlug/contact',
          data: <String, dynamic>{
            'fullName': fullName.trim(),
            'phone': phone.trim(),
            if (email.trim().isNotEmpty) 'email': email.trim(),
            'message': message.trim(),
          },
        );
    return response.data?['message']?.toString() ??
        'Cảm ơn bạn đã gửi thông tin liên hệ!';
  }
}

String resolvePublicImageUrl(String rawUrl) {
  if (rawUrl.isEmpty) return '';
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    return rawUrl;
  }
  if (rawUrl.startsWith('/api/v1/')) {
    final origin = kPublicApiBaseUrl.replaceFirst(RegExp(r'/api/v1/?$'), '');
    return '$origin$rawUrl';
  }
  return rawUrl;
}
