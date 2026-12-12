import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class TokenStore {
  TokenStore({FlutterSecureStorage? storage})
    : _storage = storage ?? const FlutterSecureStorage();

  static const _accessKey = 'studio.access_token';
  static const _refreshKey = 'studio.refresh_token';
  static const _tenantKey = 'studio.tenant_id';
  final FlutterSecureStorage _storage;

  String? _cachedAccess;
  String? _cachedRefresh;
  String? _cachedTenant;
  Future<void>? _pendingOp;

  Future<T> _serialize<T>(Future<T> Function() action) {
    final previous = _pendingOp;
    final future = Future<T>(() async {
      if (previous != null) {
        try {
          await previous;
        } on Object {
          // Continue queue even if a previous storage call failed.
        }
      }
      return action();
    });
    _pendingOp = future.then<void>((_) {}, onError: (_) {});
    return future;
  }

  Future<String?> _safeRead(String key) async {
    try {
      return await _storage.read(key: key);
    } on Object {
      // Recover automatically if Web Crypto localStorage key/ciphertext got out
      // of sync (e.g., from concurrent writes on initial key generation).
      _cachedAccess = null;
      _cachedRefresh = null;
      _cachedTenant = null;
      try {
        await _storage.deleteAll();
      } on Object {
        // Ignore cleanup failure.
      }
      return null;
    }
  }

  Future<String?> get accessToken => _serialize(() async {
    if (_cachedAccess != null) return _cachedAccess;
    _cachedAccess = await _safeRead(_accessKey);
    return _cachedAccess;
  });

  Future<String?> get refreshToken => _serialize(() async {
    if (_cachedRefresh != null) return _cachedRefresh;
    _cachedRefresh = await _safeRead(_refreshKey);
    return _cachedRefresh;
  });

  Future<String?> get tenantId => _serialize(() async {
    if (_cachedTenant != null) return _cachedTenant;
    _cachedTenant = await _safeRead(_tenantKey);
    return _cachedTenant;
  });

  Future<void> save({
    required String accessToken,
    required String refreshToken,
    required String tenantId,
  }) => _serialize(() async {
    _cachedAccess = accessToken;
    _cachedRefresh = refreshToken;
    _cachedTenant = tenantId;
    // Write sequentially so flutter_secure_storage_web generates a single AES
    // key before encrypting subsequent entries.
    await _storage.write(key: _accessKey, value: accessToken);
    await _storage.write(key: _refreshKey, value: refreshToken);
    await _storage.write(key: _tenantKey, value: tenantId);
  });

  Future<void> clear() => _serialize(() async {
    _cachedAccess = null;
    _cachedRefresh = null;
    _cachedTenant = null;
    await _storage.delete(key: _accessKey);
    await _storage.delete(key: _refreshKey);
    await _storage.delete(key: _tenantKey);
  });
}
