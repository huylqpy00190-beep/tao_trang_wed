import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../../../../core/http.dart';
import '../../../../../../../services/public_site_lookup.dart';
import '../../../../../../../services/voucher_calculator.dart';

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
  final code = stringValue(body?['code']) ?? '';
  final subtotalMinor = ((body?['subtotalMinor'] as num?)?.toInt() ?? 0).clamp(
    0,
    999999999999,
  );

  final eval = await VoucherCalculator.evaluateCode(
    db,
    tenant: site.tenantUuid,
    site: site.siteUuid,
    siteSettings: site.allSettings,
    code: code,
    subtotalMinor: subtotalMinor,
  );

  return jsonResponse({
    'valid': eval.valid,
    'discountMinor': eval.discountMinor,
    'totalAfterDiscountMinor':
        (subtotalMinor - eval.discountMinor).clamp(0, subtotalMinor),
    if (eval.voucher != null) 'voucher': eval.voucher,
    if (eval.errorMessage != null) 'message': eval.errorMessage,
  });
}
