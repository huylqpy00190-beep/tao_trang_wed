import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';

const _industries = {
  'restaurant',
  'beauty_salon',
  'market',
  'pos_tech',
  'business',
  'design_coding'
};

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final db = context.read<Connection>();
  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('SELECT * FROM business_profiles WHERE tenant_id=@tenant'),
      parameters: {'tenant': UuidValue.fromString(tenantId)},
    );
    if (rows.isEmpty)
      return jsonResponse({'profile': null, 'openingHours': []});
    final hours = await db.execute(
      Sql.named(
          'SELECT weekday,opens_at,closes_at,is_closed FROM opening_hours WHERE tenant_id=@tenant ORDER BY weekday'),
      parameters: {'tenant': UuidValue.fromString(tenantId)},
    );
    return jsonResponse({
      'profile': rows.first.toColumnMap(),
      'openingHours': hours.map((row) => row.toColumnMap()).toList(),
    });
  }
  if (context.request.method == HttpMethod.delete) {
    if (!hasPermission(context, 'tenant.manage'))
      return errorResponse('forbidden', 'tenant.manage required', 403);
    await db.runTx((tx) async {
      await tx.execute(
          Sql.named('DELETE FROM opening_hours WHERE tenant_id=@tenant'),
          parameters: {'tenant': UuidValue.fromString(tenantId)});
      await tx.execute(
          Sql.named('DELETE FROM business_profiles WHERE tenant_id=@tenant'),
          parameters: {'tenant': UuidValue.fromString(tenantId)});
    });
    return jsonResponse({'deleted': true});
  }
  if (context.request.method != HttpMethod.put)
    return errorResponse(
        'method_not_allowed', 'GET, PUT or DELETE required', 405);
  if (!hasPermission(context, 'tenant.manage'))
    return errorResponse('forbidden', 'tenant.manage required', 403);
  final body = await readJson(context);
  final name = stringValue(body?['displayName']);
  final industry = stringValue(body?['industry']);
  if (name == null || industry == null || !_industries.contains(industry)) {
    return errorResponse('invalid_input',
        'displayName and supported industry are required', 400);
  }
  final address = body?['address'] is Map ? jsonEncode(body!['address']) : '{}';
  final brand = body?['brand'] is Map ? jsonEncode(body!['brand']) : '{}';
  final legal =
      body?['servicesLegal'] is Map ? jsonEncode(body!['servicesLegal']) : '{}';
  final hours = body?['openingHours'];
  if (hours != null && hours is! List)
    return errorResponse(
        'invalid_opening_hours', 'openingHours must be an array', 400);
  if (hours is List && hours.length > 7)
    return errorResponse(
        'invalid_opening_hours', 'At most seven weekdays are allowed', 400);
  await db.runTx((tx) async {
    await tx.execute(
      Sql.named('''
        INSERT INTO business_profiles(tenant_id,legal_name,display_name,industry,phone,email,address,timezone,brand,services_legal,updated_at)
        VALUES(@tenant,@legal,@name,@industry,@phone,@email,@address::jsonb,@timezone,@brand::jsonb,@legalData::jsonb,now())
        ON CONFLICT(tenant_id) DO UPDATE SET legal_name=EXCLUDED.legal_name,display_name=EXCLUDED.display_name,
        industry=EXCLUDED.industry,phone=EXCLUDED.phone,email=EXCLUDED.email,address=EXCLUDED.address,
        timezone=EXCLUDED.timezone,brand=EXCLUDED.brand,services_legal=EXCLUDED.services_legal,updated_at=now()
      '''),
      parameters: {
        'tenant': UuidValue.fromString(tenantId),
        'legal': stringValue(body?['legalName']),
        'name': name,
        'industry': industry,
        'phone': stringValue(body?['phone']),
        'email': stringValue(body?['email']),
        'address': address,
        'timezone': stringValue(body?['timezone']) ?? 'Asia/Ho_Chi_Minh',
        'brand': brand,
        'legalData': legal,
      },
    );
    if (hours is List) {
      await tx.execute(
          Sql.named('DELETE FROM opening_hours WHERE tenant_id=@tenant'),
          parameters: {'tenant': UuidValue.fromString(tenantId)});
      for (final item in hours) {
        if (item is! Map ||
            item['weekday'] is! int ||
            (item['weekday'] as int) < 0 ||
            (item['weekday'] as int) > 6) {
          throw const FormatException('Invalid opening hours entry');
        }
        await tx.execute(
          Sql.named(
              'INSERT INTO opening_hours(tenant_id,weekday,opens_at,closes_at,is_closed) VALUES(@tenant,@day,@opens::time,@closes::time,@closed)'),
          parameters: {
            'tenant': UuidValue.fromString(tenantId),
            'day': item['weekday'],
            'opens': stringValue(item['opensAt']),
            'closes': stringValue(item['closesAt']),
            'closed': item['isClosed'] == true,
          },
        );
      }
    }
  });
  return jsonResponse({'saved': true});
}
