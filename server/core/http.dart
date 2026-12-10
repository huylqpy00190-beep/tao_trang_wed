import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';

HttpResponse jsonResponse(
  Object? body, {
  int statusCode = 200,
  Map<String, String> headers = const {},
}) =>
    Response.json(
      statusCode: statusCode,
      body: body,
      headers: {'cache-control': 'no-store', ...headers},
    );

HttpResponse errorResponse(String code, String message, int statusCode) =>
    jsonResponse(
      {'error': {'code': code, 'message': message}},
      statusCode: statusCode,
    );

Future<Map<String, dynamic>?> readJson(RequestContext context) async {
  try {
    final body = jsonDecode(await context.request.body()) as Map<String, dynamic>;
    return body;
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
