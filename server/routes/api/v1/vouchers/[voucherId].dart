import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';
import '../../../../services/site_resolver.dart';
import '../../../../services/voucher_calculator.dart';

const _allowedStatuses = {'active', 'paused', 'expired', 'archived'};

Future<Response> onRequest(RequestContext context, String voucherId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (!hasPermission(context, 'commerce.manage')) {
    return errorResponse(
      'forbidden',
      'commerce.manage permission required',
      403,
    );
  }
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final voucherUuid = SiteResolver.tryUuid(voucherId);
  if (voucherUuid == null) {
    return errorResponse('invalid_input', 'voucherId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.delete) {
    final deleted = await db.execute(
      Sql.named('''
        UPDATE vouchers
        SET status = 'archived'
        WHERE id = @id AND tenant_id = @tenant AND status <> 'archived'
        RETURNING id::text
      '''),
      parameters: {'id': voucherUuid, 'tenant': tenant},
    );
    if (deleted.isEmpty) {
      return errorResponse('not_found', 'Không tìm thấy voucher.', 404);
    }
    return jsonResponse({'deleted': true, 'id': voucherId});
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'PUT or DELETE required', 405);
  }

  final existing = await db.execute(
    Sql.named('''
      SELECT site_id::text, status, discount_type, discount_value,
             starts_at, ends_at, usage_limit
      FROM vouchers
      WHERE id = @id AND tenant_id = @tenant AND status <> 'archived'
    '''),
    parameters: {'id': voucherUuid, 'tenant': tenant},
  );
  if (existing.isEmpty) {
    return errorResponse('not_found', 'Không tìm thấy voucher.', 404);
  }
  final current = existing.first.toColumnMap();
  final site = await SiteResolver.resolve(
    db,
    tenantId: tenantId,
    requestedSiteId: current['site_id'].toString(),
  );

  final body = await readJson(context);
  final statusRaw =
      stringValue(body?['status']) ?? current['status']?.toString() ?? 'active';
  final nextStatus = _allowedStatuses.contains(statusRaw) ? statusRaw : 'active';
  final discountType = body?.containsKey('discountType') == true
      ? (body?['discountType'] == 'percentage' ? 'percentage' : 'fixed')
      : current['discount_type'].toString();
  final discountValue = body?.containsKey('discountValue') == true
      ? _parseInt(body?['discountValue'])
      : ((current['discount_value'] as num?)?.toInt() ?? 1);
  if (discountValue <= 0 ||
      (discountType == 'percentage' && discountValue > 100)) {
    return errorResponse('invalid_input', 'Giá trị giảm không hợp lệ.', 400);
  }

  final startsAt = body?.containsKey('startsAt') == true
      ? _parseDate(body?['startsAt'])
      : (current['starts_at'] as DateTime?);
  final endsAt = body?.containsKey('endsAt') == true
      ? _parseDate(body?['endsAt'])
      : (current['ends_at'] as DateTime?);
  if (startsAt != null && endsAt != null && !endsAt.isAfter(startsAt)) {
    return errorResponse(
      'invalid_input',
      'Thời gian kết thúc phải sau thời gian bắt đầu.',
      400,
    );
  }

  final usageLimit = body?.containsKey('usageLimit') == true
      ? _parseNullablePositiveInt(body?['usageLimit'])
      : (current['usage_limit'] as num?)?.toInt();

  final conditions = SiteResolver.decodeMap(site.settings['voucherConditions']);
  final oldCond = SiteResolver.decodeMap(conditions[voucherId]);
  conditions[voucherId] = <String, dynamic>{
    'minOrderMinor': body?.containsKey('minOrderMinor') == true
        ? _parseInt(body?['minOrderMinor']).clamp(0, 999999999999)
        : ((oldCond['minOrderMinor'] as num?)?.toInt() ?? 0),
    'maxDiscountMinor': body?.containsKey('maxDiscountMinor') == true
        ? _parseInt(body?['maxDiscountMinor']).clamp(0, 999999999999)
        : ((oldCond['maxDiscountMinor'] as num?)?.toInt() ?? 0),
    'description': body?.containsKey('description') == true
        ? (body?['description']?.toString().trim() ?? '')
        : (oldCond['description']?.toString() ?? ''),
  };

  final updatedRow = await db.runTx((tx) async {
    final rows = await tx.execute(
      Sql.named('''
        UPDATE vouchers
        SET status = @status,
            discount_type = @type,
            discount_value = @val,
            starts_at = @starts,
            ends_at = @ends,
            usage_limit = @limit
        WHERE id = @id AND tenant_id = @tenant
        RETURNING id::text, site_id::text, code, discount_type, discount_value,
                  status, starts_at, ends_at, usage_limit, usage_count, created_at
      '''),
      parameters: {
        'id': voucherUuid,
        'tenant': tenant,
        'status': nextStatus,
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

  return jsonResponse({
    'saved': true,
    'voucher': VoucherCalculator.normalizeRow(updatedRow, conditions),
  });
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
