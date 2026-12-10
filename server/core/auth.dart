import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:bcrypt/bcrypt.dart';
import 'package:crypto/crypto.dart';
import 'package:dart_frog/dart_frog.dart';
import 'package:dart_jsonwebtoken/dart_jsonwebtoken.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import 'http.dart';

class AuthService {
  AuthService(this.secret, this.accessMinutes, this.refreshDays);

  factory AuthService.fromEnvironment() {
    final secret = Platform.environment['JWT_SECRET'] ?? '';
    if (secret.length < 32) {
      throw StateError('JWT_SECRET must contain at least 32 characters');
    }
    return AuthService(
      secret,
      int.tryParse(Platform.environment['ACCESS_TOKEN_TTL_MINUTES'] ?? '') ??
          15,
      int.tryParse(Platform.environment['REFRESH_TOKEN_TTL_DAYS'] ?? '') ?? 30,
    );
  }

  final String secret;
  final int accessMinutes;
  final int refreshDays;
  static const _uuid = Uuid();

  String hashPassword(String password) =>
      BCrypt.hashpw(password, BCrypt.gensalt());

  bool verifyPassword(String password, String hash) {
    try {
      return BCrypt.checkpw(password, hash);
    } on Object {
      return false;
    }
  }

  String _newRefreshToken() {
    final random = Random.secure();
    final bytes = List<int>.generate(48, (_) => random.nextInt(256));
    return base64Url.encode(bytes).replaceAll('=', '');
  }

  String _digest(String value) => sha256.convert(utf8.encode(value)).toString();

  String _accessToken({
    required String userId,
    required String tenantId,
    required List<String> roles,
    required List<String> permissions,
  }) {
    final jwt = JWT({
      'sub': userId,
      'tid': tenantId,
      'roles': roles,
      'permissions': permissions,
      'jti': _uuid.v4(),
      'iss': 'studio-sandbox',
      'aud': 'studio-sandbox-api',
    });
    return jwt.sign(
      SecretKey(secret),
      expiresIn: Duration(minutes: accessMinutes),
    );
  }

  Future<Map<String, dynamic>?> issueSession(
    Connection db, {
    required String userId,
    required String tenantId,
  }) async {
    final membership = await db.execute(
      Sql.named('''
        SELECT t.status AS tenant_status, tm.status AS member_status,
               COALESCE(array_agg(DISTINCT r.key) FILTER (WHERE r.key IS NOT NULL), '{}') AS roles,
               COALESCE(array_agg(DISTINCT p.key) FILTER (WHERE p.key IS NOT NULL), '{}') AS permissions
        FROM tenant_members tm
        JOIN tenants t ON t.id=tm.tenant_id
        JOIN users u ON u.id=tm.user_id AND u.status='active'
        LEFT JOIN member_roles mr ON mr.tenant_id=tm.tenant_id AND mr.user_id=tm.user_id
        LEFT JOIN roles r ON r.id=mr.role_id AND r.tenant_id=tm.tenant_id
        LEFT JOIN role_permissions rp ON rp.role_id=r.id AND rp.tenant_id=tm.tenant_id
        LEFT JOIN permissions p ON p.id=rp.permission_id
        WHERE tm.tenant_id=@tenant AND tm.user_id=@user
        GROUP BY t.status,tm.status
      '''),
      parameters: {
        'tenant': UuidValue.fromString(tenantId),
        'user': UuidValue.fromString(userId),
      },
    );
    if (membership.isEmpty ||
        membership.first.toColumnMap()['tenant_status'] != 'active' ||
        membership.first.toColumnMap()['member_status'] != 'active') {
      return null;
    }
    final row = membership.first.toColumnMap();
    final roles = (row['roles'] as List).cast<String>();
    final permissions = (row['permissions'] as List).cast<String>();
    final refreshToken = _newRefreshToken();
    final expires = DateTime.now().toUtc().add(Duration(days: refreshDays));
    await db.execute(
      Sql.named('''
        INSERT INTO refresh_sessions(user_id,tenant_id,token_hash,expires_at)
        VALUES(@user,@tenant,@hash,@expires)
      '''),
      parameters: {
        'user': UuidValue.fromString(userId),
        'tenant': UuidValue.fromString(tenantId),
        'hash': _digest(refreshToken),
        'expires': expires,
      },
    );
    return {
      'accessToken': _accessToken(
        userId: userId,
        tenantId: tenantId,
        roles: roles,
        permissions: permissions,
      ),
      'refreshToken': refreshToken,
      'tokenType': 'Bearer',
      'expiresIn': accessMinutes * 60,
      'tenantId': tenantId,
      'roles': roles,
    };
  }

  Map<String, dynamic>? verifyAccessToken(String token) {
    try {
      final jwt = JWT.verify(token, SecretKey(secret));
      final claims = Map<String, dynamic>.from(jwt.payload as Map);
      if (claims['iss'] != 'studio-sandbox' ||
          claims['aud'] != 'studio-sandbox-api') return null;
      return claims;
    } on Object {
      return null;
    }
  }
}

Future<Response?> requireAuth(RequestContext context) async {
  final token = bearerToken(context);
  if (token == null)
    return errorResponse('unauthorized', 'Bearer token required', 401);
  final claims = context.read<AuthService>().verifyAccessToken(token);
  if (claims == null || claims['sub'] is! String || claims['tid'] is! String) {
    return errorResponse(
        'unauthorized', 'Invalid or expired access token', 401);
  }
  return null;
}

Map<String, dynamic>? authClaims(RequestContext context) =>
    context.read<AuthService>().verifyAccessToken(bearerToken(context) ?? '');

bool hasPermission(RequestContext context, String permission) {
  final permissions = authClaims(context)?['permissions'];
  return permissions is List && permissions.contains(permission);
}
