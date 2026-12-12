import 'dart:async';

import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';

import '../auth/token_store.dart';

class ApiClient {
  ApiClient(this.tokens, {this.onUnauthorized}) {
    dio = Dio(
      BaseOptions(
        baseUrl: const String.fromEnvironment(
          'API_BASE_URL',
          defaultValue: 'http://localhost:8080/api/v1',
        ),
        connectTimeout: const Duration(seconds: 15),
        receiveTimeout: const Duration(seconds: 30),
        sendTimeout: kIsWeb ? null : const Duration(seconds: 60),
        headers: {'accept': 'application/json'},
      ),
    );
    dio.interceptors.add(
      _AuthInterceptor(dio, tokens, onUnauthorized: onUnauthorized),
    );
  }

  final TokenStore tokens;
  final VoidCallback? onUnauthorized;
  late final Dio dio;
}

class _AuthInterceptor extends Interceptor {
  _AuthInterceptor(this._dio, this._tokens, {this.onUnauthorized});

  final Dio _dio;
  final TokenStore _tokens;
  final VoidCallback? onUnauthorized;
  Completer<String?>? _refreshing;

  @override
  Future<void> onRequest(
    RequestOptions options,
    RequestInterceptorHandler handler,
  ) async {
    try {
      final token = await _tokens.accessToken;
      if (token != null && token.isNotEmpty) {
        options.headers['authorization'] = 'Bearer $token';
      }
    } on Object {
      // Proceed without token so backend returns a clean 401 if auth is needed.
    }
    handler.next(options);
  }

  @override
  Future<void> onError(
    DioException err,
    ErrorInterceptorHandler handler,
  ) async {
    final request = err.requestOptions;
    final isAuthRequest =
        request.path.contains('/auth/login') ||
        request.path.contains('/auth/register') ||
        request.path.contains('/auth/refresh') ||
        request.path.contains('/public/');
    if (err.response?.statusCode != 401 ||
        request.extra['retried'] == true ||
        isAuthRequest) {
      handler.next(err);
      return;
    }

    final token = await _refreshAccessToken();
    if (token == null) {
      await _tokens.clear();
      onUnauthorized?.call();
      handler.next(err);
      return;
    }
    request
      ..extra['retried'] = true
      ..headers['authorization'] = 'Bearer $token';
    try {
      handler.resolve(await _dio.fetch<dynamic>(request));
    } on DioException catch (retryError) {
      handler.next(retryError);
    }
  }

  Future<String?> _refreshAccessToken() async {
    final active = _refreshing;
    if (active != null) return active.future;
    final completer = Completer<String?>();
    _refreshing = completer;
    try {
      final refreshToken = await _tokens.refreshToken;
      final tenantId = await _tokens.tenantId;
      if (refreshToken == null || tenantId == null) {
        completer.complete(null);
        return null;
      }
      final response =
          await Dio(
            _dio.options.copyWith(headers: {'accept': 'application/json'}),
          ).post<Map<String, dynamic>>(
            '/auth/refresh',
            data: {'refreshToken': refreshToken},
          );
      final session = response.data?['session'] as Map<String, dynamic>?;
      final access = session?['accessToken'] as String?;
      final rotated = session?['refreshToken'] as String?;
      final activeTenant = session?['tenantId'] as String? ?? tenantId;
      if (access == null || rotated == null) {
        completer.complete(null);
        return null;
      }
      await _tokens.save(
        accessToken: access,
        refreshToken: rotated,
        tenantId: activeTenant,
      );
      completer.complete(access);
      return access;
    } on Object {
      completer.complete(null);
      return null;
    } finally {
      _refreshing = null;
    }
  }
}

String apiErrorMessage(Object error) {
  if (error is DioException) {
    final body = error.response?.data;
    if (body is Map<String, dynamic>) {
      final detail = body['error'];
      if (detail is Map<String, dynamic> && detail['message'] is String) {
        return detail['message'] as String;
      }
    }
    if (error.response?.statusCode == 401) {
      return 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
    }
    if (error.message != null && error.message!.isNotEmpty) {
      return error.message!;
    }
    if (error.error != null) {
      return 'Lỗi xử lý yêu cầu: ${error.error}';
    }
    return 'Không thể kết nối máy chủ.';
  }
  return error.toString();
}
