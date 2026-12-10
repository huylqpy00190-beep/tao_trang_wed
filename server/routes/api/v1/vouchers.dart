import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/site_resolver.dart';
import '../../../services/voucher_calculator.dart';

const _uuid = Uuid();

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  if (context.request.method == HttpMethod.get) {
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: params['siteId'],
    );
    final rows = await db.execute(
      Sql.named('''
        SELECT id::text, site_id::text, code, discount_type, discount_value,
               status, starts_at, ends_at, usage_limit, usage_count, created_at
        FROM vouchers
        WHERE tenant_id = @tenant
          AND site_id = @site
          AND status <> 'archived'
        ORDER BY created_at DESC
      '''),
      parameters: {'tenant': tenant, 'site': site.uuid},
    );
    final conditions = SiteResolver.decodeMap(
      site.settings['voucherConditions'],
    );
    final vouchers = rows
        .map((row) => VoucherCalculator.normalizeRow(row, conditions))
        .toList();
    return jsonResponse({'siteId': site.id, 'vouchers': vouchers});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'commerce.manage')) {
    return errorResponse(
      'forbidden',
      'commerce.manage permission required',
      403,
    );
  }

  final body = await readJson(context);
  final rawCode = stringValue(body?['code']);
  if (rawCode == null) {
    return errorResponse('invalid_input', 'Mã voucher là bắt buộc.', 400);
  }
  final code = rawCode.toUpperCase().replaceAll(RegExp('[^A-Z0-9_-]'), '');
  if (code.length < 3) {
    return errorResponse(
      'invalid_input',
      'Mã voucher cần ít nhất 3 ký tự chữ/số.',
      400,
    );
  }
  final discountType = body?['discountType'] == 'percentage'
      ? 'percentage'
      : 'fixed';
  final discountValue = _parseInt(body?['discountValue']);
  if (discountValue <= 0 ||
      (discountType == 'percentage' && discountValue > 100)) {
    return errorResponse(
      'invalid_input',
      discountType == 'percentage'
          ? 'Phần trăm giảm phải từ 1% đến 100%.'
          : 'Giá trị giảm phải lớn hơn 0.',
      400,
    );
  }

  final startsAt = _parseDate(body?['startsAt']);
  final endsAt = _parseDate(body?['endsAt']);
  if (startsAt != null && endsAt != null && !endsAt.isAfter(startsAt)) {
    return errorResponse(
      'invalid_input',
      'Thời gian kết thúc phải sau thời gian bắt đầu.',
      400,
    );
  }
  final usageLimit = _parseNullablePositiveInt(body?['usageLimit']);
  final minOrderMinor = _parseInt(body?['minOrderMinor']).clamp(0, 999999999999);
  final maxDiscountMinor =
      _parseInt(body?['maxDiscountMinor']).clamp(0, 999999999999);
  final description = body?['description']?.toString().trim() ?? '';

  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: stringValue(body?['siteId']) ?? params['siteId'],
  );

  final voucherId = _uuid.v4();
  final conditions = SiteResolver.decodeMap(site.settings['voucherConditions']);
  conditions[voucherId] = <String, dynamic>{
    'minOrderMinor': minOrderMinor,
    'maxDiscountMinor': maxDiscountMinor,
    'description': description,
  };

  try {
    final created = await db.runTx((tx) async {
      final rows = await tx.execute(
        Sql.named('''
          INSERT INTO vouchers(
            id, tenant_id, site_id, code, discount_type, discount_value,
            status, starts_at, ends_at, usage_limit
          )
          VALUES (
            @id, @tenant, @site, @code, @type, @val,
            'active', @starts, @ends, @limit
          )
          RETURNING id::text, site_id::text, code, discount_type, discount_value,
                    status, starts_at, ends_at, usage_limit, usage_count, created_at
        '''),
        parameters: {
          'id': UuidValue.fromString(voucherId),
          'tenant': tenant,
          'site': site.uuid,
          'code': code,
          'type': discountType,
          'val': discountValue,
          'starts': startsAt,
          'ends': endsAt,
          'limit': usageLimit,
        },
      );
      await SiteResolver.patchSettingsKey(
        tx,
        tenant: tenant,
        site: site.uuid,
        key: 'voucherConditions',
        value: conditions,
      );
      return rows.first;
    });
    return jsonResponse(
      {
        'voucher': VoucherCalculator.normalizeRow(created, conditions),
      },
      statusCode: 201,
    );
  } on Object {
    return errorResponse(
      'voucher_conflict',
      'Mã voucher "$code" đã tồn tại trên website này.',
      409,
    );
  }
}

int _parseInt(Object? raw) {
  if (raw is int) return raw;
  if (raw is num) return raw.round();
  if (raw is String) return int.tryParse(raw.trim()) ?? 0;
  return 0;
}

int? _parseNullablePositiveInt(Object? raw) {
  if (raw == null) return null;
  final parsed = _parseInt(raw);
  return parsed > 0 ? parsed : null;
}

DateTime? _parseDate(Object? raw) {
  if (raw is! String || raw.trim().isEmpty) return null;
  return DateTime.tryParse(raw.trim())?.toUtc();
}
