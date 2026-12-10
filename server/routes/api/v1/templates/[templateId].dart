import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context, String templateId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final templateUuid = _tryParseUuid(templateId);
  if (templateUuid == null) {
    return errorResponse('invalid_input', 'templateId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT id::text,
               tenant_id::text,
               name,
               slug,
               industry,
               appearance,
               document,
               is_system,
               status,
               created_at
        FROM templates
        WHERE id = @id
          AND status = 'active'
          AND (is_system = true OR tenant_id = @tenant)
      '''),
      parameters: {'id': templateUuid, 'tenant': tenant},
    );
    if (rows.isEmpty) {
      return errorResponse('not_found', 'Không tìm thấy mẫu.', 404);
    }
    final map = rows.first.toColumnMap();
    if (map['document'] is String) {
      map['document'] = jsonDecode(map['document'] as String);
    }
    if (map['created_at'] is DateTime) {
      map['created_at'] =
          (map['created_at'] as DateTime).toUtc().toIso8601String();
    }
    return jsonResponse({'template': map});
  }

  if (context.request.method == HttpMethod.delete) {
    if (!hasPermission(context, 'site.manage')) {
      return errorResponse('forbidden', 'site.manage permission required', 403);
    }
    final updated = await db.execute(
      Sql.named('''
        UPDATE templates
        SET status = 'archived'
        WHERE id = @id AND tenant_id = @tenant AND is_system = false
        RETURNING id::text
      '''),
      parameters: {'id': templateUuid, 'tenant': tenant},
    );
    if (updated.isEmpty) {
      return errorResponse(
        'not_found',
        'Không thể xóa mẫu hệ thống hoặc mẫu không tồn tại.',
        404,
      );
    }
    return jsonResponse({'deleted': true, 'id': templateId});
  }

  return errorResponse('method_not_allowed', 'GET or DELETE required', 405);
}

UuidValue? _tryParseUuid(String value) {
  try {
    return UuidValue.fromString(value);
  } on Object {
    return null;
  }
}
