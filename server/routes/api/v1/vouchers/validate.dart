import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';
import '../../../../services/voucher_calculator.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();

  final body = await readJson(context);
  final code = stringValue(body?['code']) ?? '';
  final subtotalRaw = body?['subtotalMinor'];
  final subtotalMinor = switch (subtotalRaw) {
    final int val => val,
    final num val => val.round(),
    final String val => int.tryParse(val) ?? 0,
    _ => 0,
  };

  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId:
        stringValue(body?['siteId']) ??
        context.request.uri.queryParameters['siteId'],
  );

  final evaluation = await VoucherCalculator.evaluateCode(
    db,
    tenant: tenant,
    site: site.uuid,
    siteSettings: site.settings,
    code: code,
    subtotalMinor: subtotalMinor < 0 ? 0 : subtotalMinor,
  );

  if (!evaluation.valid) {
    return errorResponse(
      'invalid_voucher',
      evaluation.errorMessage ?? 'Mã giảm giá không hợp lệ.',
      400,
    );
  }

  return jsonResponse({
    'valid': true,
    'discountMinor': evaluation.discountMinor,
    'finalTotalMinor': (subtotalMinor - evaluation.discountMinor).clamp(
      0,
      subtotalMinor,
    ),
    'voucher': evaluation.voucher,
  });
}
