import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../core/auth.dart';
import '../core/database.dart';

Handler middleware(Handler handler) {
  return (context) async {
    final origin = context.request.headers['origin'];
    final configured = Platform.environment['CORS_ALLOWED_ORIGINS'];
    final localUri = origin == null ? null : Uri.tryParse(origin);
    final localDevelopmentOrigin = configured == null &&
        localUri != null &&
        (localUri.host == 'localhost' || localUri.host == '127.0.0.1');
    final allowed = localDevelopmentOrigin ||
        (configured ?? '')
            .split(',')
            .map((value) => value.trim())
            .contains(origin);
    final corsHeaders = <String, Object>{
      if (allowed && origin != null) 'access-control-allow-origin': origin,
      if (allowed) 'vary': 'Origin',
      if (allowed)
        'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS',
      if (allowed)
        'access-control-allow-headers': 'Authorization, Content-Type, Range',
      if (allowed)
        'access-control-expose-headers':
            'Content-Length, Content-Range, Accept-Ranges',
      if (allowed) 'access-control-max-age': '600',
    };
    if (context.request.method == HttpMethod.options) {
      return Response(statusCode: 204, headers: corsHeaders);
    }

    final connection = await Database.instance.connection;
    final auth = AuthService.fromEnvironment();
    final scoped = context
        .provide<Connection>(() => connection)
        .provide<AuthService>(() => auth);
    final response = await handler(scoped);
    if (!allowed) return response;
    return response.copyWith(headers: {...response.headers, ...corsHeaders});
  };
}
