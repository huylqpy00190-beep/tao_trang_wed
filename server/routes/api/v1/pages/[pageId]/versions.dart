import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';

Future<Response> onRequest(RequestContext context, String pageId) async {
  if (context.request.method != HttpMethod.get)
    return errorResponse('method_not_allowed', 'GET required', 405);
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenant = UuidValue.fromString(authClaims(context)!['tid'] as String);
  final page = UuidValue.fromString(pageId);
  final rows = await context.read<Connection>().execute(
      Sql.named(
          'SELECT id::text,version_number,state,schema_version,document,created_at FROM page_versions WHERE tenant_id=@tenant AND page_id=@page ORDER BY version_number DESC LIMIT 100'),
      parameters: {'tenant': tenant, 'page': page});
  return jsonResponse({
    'versions': rows.map((row) {
      final value = row.toColumnMap();
      if (value['document'] is String)
        value['document'] = jsonDecode(value['document'] as String);
      return value;
    }).toList()
  });
}
