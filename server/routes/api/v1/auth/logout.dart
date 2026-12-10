import 'dart:convert';

import 'package:crypto/crypto.dart';
import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }
  final body = await readJson(context);
  final token = stringValue(body?['refreshToken']);
  if (token != null) {
    final hash = sha256.convert(utf8.encode(token)).toString();
    await context.read<Connection>().execute(
      Sql.named(
          'UPDATE refresh_sessions SET revoked_at=now() WHERE token_hash=@hash AND revoked_at IS NULL'),
      parameters: {'hash': hash},
    );
  }
  return jsonResponse({'signedOut': true});
}
