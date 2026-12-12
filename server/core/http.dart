import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

Response jsonResponse(
  Object? body, {
  int statusCode = 200,
  Map<String, String> headers = const {},
}) =>
    Response(
      statusCode: statusCode,
      body: jsonEncode(
        body,
        toEncodable: (Object? nonEncodable) {
          if (nonEncodable is DateTime) {
            return nonEncodable.toUtc().toIso8601String();
          }
          if (nonEncodable is Time) {
            final hh = nonEncodable.hour.toString().padLeft(2, '0');
            final mm = nonEncodable.minute.toString().padLeft(2, '0');
            final ss = nonEncodable.second.toString().padLeft(2, '0');
            return '$hh:$mm:$ss';
          }
          if (nonEncodable is UndecodedBytes) {
            return nonEncodable.asString;
          }
          return nonEncodable.toString();
        },
      ),
      headers: {
        'content-type': 'application/json',
        'cache-control': 'no-store',
        ...headers,
      },
    );

Response errorResponse(String code, String message, int statusCode) =>
    jsonResponse(
      {
        'error': {'code': code, 'message': message}
      },
      statusCode: statusCode,
    );

Future<Map<String, dynamic>?> readJson(RequestContext context) async {
  try {
    return jsonDecode(await context.request.body()) as Map<String, dynamic>;
  } on Object {
    return null;
  }
}

String? bearerToken(RequestContext context) {
  final value = context.request.headers['authorization'];
  if (value == null || !value.startsWith('Bearer ')) return null;
  return value.substring(7).trim();
}

String? stringValue(Object? value) =>
    value is String && value.trim().isNotEmpty ? value.trim() : null;
