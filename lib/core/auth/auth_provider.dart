import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../network/api_client.dart';
import '../auth/token_store.dart';

final tokenStoreProvider = Provider<TokenStore>((ref) => TokenStore());
final apiClientProvider = Provider<ApiClient>(
  (ref) => ApiClient(
    ref.watch(tokenStoreProvider),
    onUnauthorized: () => ref.invalidate(authProvider),
  ),
);
final authProvider = AsyncNotifierProvider<AuthController, AuthSession?>(
  AuthController.new,
);

class AuthSession {
  const AuthSession({
    required this.userId,
    required this.tenantId,
    required this.roles,
  });

  final String userId;
  final String tenantId;
  final List<String> roles;
}

class AuthController extends AsyncNotifier<AuthSession?> {
  @override
  Future<AuthSession?> build() async {
    final store = ref.read(tokenStoreProvider);
    final token = await store.accessToken;
    final tenant = await store.tenantId;
    if (token == null || tenant == null) {
      await store.clear();
      return null;
    }
    return AuthSession(userId: '', tenantId: tenant, roles: const []);
  }

  Future<void> login({
    required String email,
    required String password,
    String? tenantId,
  }) async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .post<Map<String, dynamic>>(
            '/auth/login',
            data: {
              'email': email,
              'password': password,
              if (tenantId != null) 'tenantId': tenantId,
            },
          );
      return _saveSession(
        response.data!,
        userId: response.data!['userId'] as String? ?? '',
      );
    });
  }

  Future<void> register({
    required String email,
    required String password,
    required String name,
    required String businessName,
  }) async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .post<Map<String, dynamic>>(
            '/auth/register',
            data: {
              'email': email,
              'password': password,
              'name': name,
              'businessName': businessName,
            },
          );
      return _saveSession(
        response.data!,
        userId: response.data!['userId'] as String? ?? '',
      );
    });
  }

  Future<void> switchWorkspace(String tenantId) async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .post<Map<String, dynamic>>(
            '/tenants/switch',
            data: {'tenantId': tenantId},
          );
      final sessionData = response.data?['session'] as Map<String, dynamic>?;
      if (sessionData == null)
        throw const FormatException('Thiếu session từ máy chủ.');
      return _saveSession({'session': sessionData}, userId: '');
    });
  }

  Future<AuthSession> _saveSession(
    Map<String, dynamic> payload, {
    required String userId,
  }) async {
    final session = payload['session'] as Map<String, dynamic>?;
    if (session == null)
      throw const FormatException('Máy chủ không trả session.');
    final access = session['accessToken'] as String?;
    final refresh = session['refreshToken'] as String?;
    final tenant = session['tenantId'] as String?;
    if (access == null || refresh == null || tenant == null) {
      throw const FormatException('Thông tin session không hợp lệ.');
    }
    await ref
        .read(tokenStoreProvider)
        .save(accessToken: access, refreshToken: refresh, tenantId: tenant);
    return AuthSession(
      userId: userId,
      tenantId: tenant,
      roles: (session['roles'] as List<dynamic>? ?? const []).cast<String>(),
    );
  }

  Future<void> signOut() async {
    final refresh = await ref.read(tokenStoreProvider).refreshToken;
    try {
      if (refresh != null) {
        await ref
            .read(apiClientProvider)
            .dio
            .post('/auth/logout', data: {'refreshToken': refresh});
      }
    } on DioException {
      // Local sign-out still completes when the API is unreachable.
    }
    await ref.read(tokenStoreProvider).clear();
    state = const AsyncData(null);
  }
}
