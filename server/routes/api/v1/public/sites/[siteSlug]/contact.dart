import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../../core/http.dart';
import '../../../../../../services/public_site_lookup.dart';
import '../../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String siteSlug) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }

  final db = context.read<Connection>();
  final site = await PublicSiteLookup.resolveBySlug(db, siteSlug);
  if (site == null) {
    return errorResponse(
      'site_not_published',
      'Website chưa được xuất bản.',
      404,
    );
  }

  final body = await readJson(context);
  final fullName = stringValue(body?['fullName']) ?? '';
  final phone = stringValue(body?['phone']);
  final email = stringValue(body?['email']);
  final message = stringValue(body?['message']) ?? '';

  if (fullName.isEmpty) {
    return errorResponse('invalid_input', 'Vui lòng nhập họ tên.', 400);
  }
  if ((phone == null || phone.isEmpty) && (email == null || email.isEmpty)) {
    return errorResponse(
      'invalid_input',
      'Vui lòng nhập số điện thoại hoặc email liên hệ.',
      400,
    );
  }

  final lead = await db.runTx((tx) async {
    final upserted = await SiteResolver.upsertCustomer(
      tx,
      tenant: site.tenantUuid,
      site: site.siteUuid,
      fullName: fullName,
      email: email,
      phone: phone,
      notes: message,
    );
    if (message.isNotEmpty) {
      await tx.execute(
        Sql.named('''
          UPDATE customers
          SET metadata = COALESCE(metadata, '{}'::jsonb) || @meta::jsonb
          WHERE id = @id AND tenant_id = @tenant AND site_id = @site
        '''),
        parameters: {
          'id': UuidValue.fromString(upserted.customerId),
          'tenant': site.tenantUuid,
          'site': site.siteUuid,
          'meta': jsonEncode(<String, dynamic>{
            'lastContactMessage': message,
            'lastContactAt': DateTime.now().toUtc().toIso8601String(),
          }),
        },
      );
    }
    return upserted;
  });

  return jsonResponse(
    {
      'submitted': true,
      'customerId': lead.customerId,
      'message': 'Cảm ơn bạn đã để lại thông tin! Chúng tôi sẽ phản hồi sớm nhất.',
    },
    statusCode: 201,
  );
}
