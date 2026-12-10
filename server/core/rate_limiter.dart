import 'package:dart_frog/dart_frog.dart';

import 'http.dart';

class RateLimitVerdict {
  const RateLimitVerdict({
    required this.allowed,
    required this.retryAfterSeconds,
  });

  final bool allowed;
  final int retryAfterSeconds;
}

class SlidingWindowRateLimiter {
  SlidingWindowRateLimiter._();

  static final SlidingWindowRateLimiter instance = SlidingWindowRateLimiter._();

  static const int _maxTrackedKeys = 4096;
  final Map<String, List<int>> _hitsByKey = <String, List<int>>{};
  int _opsSinceCleanup = 0;

  RateLimitVerdict check({
    required String bucket,
    required String clientIp,
    required int maxRequests,
    required Duration window,
  }) {
    final nowMs = DateTime.now().millisecondsSinceEpoch;
    final cutoffMs = nowMs - window.inMilliseconds;
    final key = '$bucket|$clientIp';

    if (++_opsSinceCleanup >= 250 || _hitsByKey.length > _maxTrackedKeys) {
      _evictExpired(nowMs, window.inMilliseconds);
      _opsSinceCleanup = 0;
    }

    final timestamps = _hitsByKey.putIfAbsent(key, () => <int>[])
      ..removeWhere((ts) => ts <= cutoffMs);

    if (timestamps.length >= maxRequests) {
      final oldestMs = timestamps.first;
      final waitMs = (oldestMs + window.inMilliseconds) - nowMs;
      final retrySec = (waitMs / 1000).ceil().clamp(1, window.inSeconds);
      return RateLimitVerdict(allowed: false, retryAfterSeconds: retrySec);
    }

    timestamps.add(nowMs);
    return const RateLimitVerdict(allowed: true, retryAfterSeconds: 0);
  }

  void _evictExpired(int nowMs, int maxWindowMs) {
    final cutoff = nowMs - maxWindowMs;
    _hitsByKey.removeWhere((_, hits) {
      hits.removeWhere((ts) => ts <= cutoff);
      return hits.isEmpty;
    });
    if (_hitsByKey.length > _maxTrackedKeys) {
      final overflow = _hitsByKey.length - _maxTrackedKeys;
      final keysToRemove = _hitsByKey.keys.take(overflow).toList();
      for (final k in keysToRemove) {
        _hitsByKey.remove(k);
      }
    }
  }

  static String extractClientIp(RequestContext context) {
    final forwarded = context.request.headers['x-forwarded-for'];
    if (forwarded != null && forwarded.trim().isNotEmpty) {
      return forwarded.split(',').first.trim();
    }
    final realIp = context.request.headers['x-real-ip'];
    if (realIp != null && realIp.trim().isNotEmpty) {
      return realIp.trim();
    }
    return context.request.connectionInfo.remoteAddress.address;
  }

  Response? enforceForRequest(RequestContext context) {
    if (context.request.method != HttpMethod.post) return null;
    final path = context.request.uri.path;
    final ip = extractClientIp(context);

    if (path == '/api/v1/auth/login' || path == '/api/v1/auth/register') {
      final verdict = check(
        bucket: 'auth_mutation',
        clientIp: ip,
        maxRequests: 20,
        window: const Duration(minutes: 1),
      );
      if (!verdict.allowed) {
        return jsonResponse(
          {
            'error': {
              'code': 'rate_limited',
              'message':
                  'Quá nhiều yêu cầu đăng nhập/đăng ký. Vui lòng thử lại sau ${verdict.retryAfterSeconds} giây.',
            },
          },
          statusCode: 429,
          headers: {'retry-after': '${verdict.retryAfterSeconds}'},
        );
      }
    } else if (path.startsWith('/api/v1/public/')) {
      final verdict = check(
        bucket: 'public_mutation',
        clientIp: ip,
        maxRequests: 30,
        window: const Duration(minutes: 1),
      );
      if (!verdict.allowed) {
        return jsonResponse(
          {
            'error': {
              'code': 'rate_limited',
              'message':
                  'Thao tác quá nhanh. Vui lòng thử lại sau ${verdict.retryAfterSeconds} giây.',
            },
          },
          statusCode: 429,
          headers: {'retry-after': '${verdict.retryAfterSeconds}'},
        );
      }
    }
    return null;
  }
}
