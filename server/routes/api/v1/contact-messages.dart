import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }

  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final body = await readJson(context);

  final fullName = stringValue(body?['fullName']) ?? '';
  final message = stringValue(body?['message']) ?? '';
  if (fullName.isEmpty || message.isEmpty) {
    return errorResponse(
      'invalid_input',
      'Vui lòng nhập họ tên và nội dung liên hệ.',
      400,
    );
  }

  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId:
        stringValue(body?['siteId']) ??
        context.request.uri.queryParameters['siteId'],
  );

  final upserted = await SiteResolver.upsertCustomer(
    db,
    tenant: tenant,
    site: site.uuid,
    fullName: fullName,
    email: stringValue(body?['email']),
    phone: stringValue(body?['phone']),
    notes: message,
  );

  return jsonResponse(
    {
      'siteId': site.id,
      'customerId': upserted.customerId,
      'receivedAt': DateTime.now().toUtc().toIso8601String(),
    },
    statusCode: 201,
  );
}
