import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import 'site_resolver.dart';

class VoucherEvaluation {
  const VoucherEvaluation({
    required this.valid,
    required this.discountMinor,
    this.voucher,
    this.errorMessage,
  });

  final bool valid;
  final int discountMinor;
  final Map<String, dynamic>? voucher;
  final String? errorMessage;
}

abstract final class VoucherCalculator {
  static Map<String, dynamic> normalizeRow(
    ResultRow row,
    Map<String, dynamic> allConditions,
  ) {
    final col = row.toColumnMap();
    final id = col['id']?.toString() ?? '';
    final cond = SiteResolver.decodeMap(allConditions[id]);
    final minOrderMinor = (cond['minOrderMinor'] as num?)?.toInt() ?? 0;
    final maxDiscountMinor = (cond['maxDiscountMinor'] as num?)?.toInt() ?? 0;
    final description = cond['description']?.toString() ?? '';

    final startsAt = col['starts_at'] is DateTime
        ? (col['starts_at'] as DateTime).toUtc()
        : DateTime.tryParse(col['starts_at']?.toString() ?? '');
    final endsAt = col['ends_at'] is DateTime
        ? (col['ends_at'] as DateTime).toUtc()
        : DateTime.tryParse(col['ends_at']?.toString() ?? '');
    var status = col['status']?.toString() ?? 'active';
    if (status == 'active' &&
        endsAt != null &&
        DateTime.now().toUtc().isAfter(endsAt)) {
      status = 'expired';
    }

    return <String, dynamic>{
      'id': id,
      'siteId': col['site_id']?.toString() ?? '',
      'code': col['code']?.toString() ?? '',
      'discountType': col['discount_type']?.toString() ?? 'fixed',
      'discountValue': (col['discount_value'] as num?)?.toInt() ?? 0,
      'status': status,
      'startsAt': startsAt?.toIso8601String(),
      'endsAt': endsAt?.toIso8601String(),
      'usageLimit': (col['usage_limit'] as num?)?.toInt(),
      'usageCount': (col['usage_count'] as num?)?.toInt() ?? 0,
      'minOrderMinor': minOrderMinor,
      'maxDiscountMinor': maxDiscountMinor,
      'description': description,
      'createdAt': SiteResolver.isoOrNull(col['created_at']),
    };
  }

  static Future<VoucherEvaluation> evaluateCode(
    Session db, {
    required UuidValue tenant,
    required UuidValue site,
    required Map<String, dynamic> siteSettings,
    required String code,
    required int subtotalMinor,
    bool forUpdate = false,
  }) async {
    final normalizedCode = code.trim().toUpperCase();
    if (normalizedCode.isEmpty) {
      return const VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        errorMessage: 'Vui lòng nhập mã giảm giá.',
      );
    }

    final lockClause = forUpdate ? 'FOR UPDATE' : '';
    final rows = await db.execute(
      Sql.named('''
        SELECT id::text, site_id::text, code, discount_type, discount_value,
               status, starts_at, ends_at, usage_limit, usage_count, created_at
        FROM vouchers
        WHERE tenant_id = @tenant
          AND site_id = @site
          AND upper(code) = @code
          AND status <> 'archived'
        LIMIT 1
        $lockClause
      '''),
      parameters: {
        'tenant': tenant,
        'site': site,
        'code': normalizedCode,
      },
    );

    if (rows.isEmpty) {
      return const VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        errorMessage: 'Mã giảm giá không tồn tại.',
      );
    }

    final conditions = SiteResolver.decodeMap(
      siteSettings['voucherConditions'],
    );
    final voucher = normalizeRow(rows.first, conditions);
    final status = voucher['status']?.toString() ?? '';
    if (status == 'paused') {
      return VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        voucher: voucher,
        errorMessage: 'Mã giảm giá đang tạm dừng áp dụng.',
      );
    }
    if (status != 'active') {
      return VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        voucher: voucher,
        errorMessage: 'Mã giảm giá đã hết hạn.',
      );
    }

    final now = DateTime.now().toUtc();
    final startsAt = DateTime.tryParse(voucher['startsAt']?.toString() ?? '');
    if (startsAt != null && now.isBefore(startsAt)) {
      return VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        voucher: voucher,
        errorMessage: 'Mã giảm giá chưa đến thời gian bắt đầu.',
      );
    }
    final endsAt = DateTime.tryParse(voucher['endsAt']?.toString() ?? '');
    if (endsAt != null && now.isAfter(endsAt)) {
      return VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        voucher: voucher,
        errorMessage: 'Mã giảm giá đã hết thời hạn sử dụng.',
      );
    }

    final usageLimit = voucher['usageLimit'] as int?;
    final usageCount = voucher['usageCount'] as int? ?? 0;
    if (usageLimit != null && usageCount >= usageLimit) {
      return VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        voucher: voucher,
        errorMessage: 'Mã giảm giá đã hết lượt sử dụng.',
      );
    }

    final minOrderMinor = voucher['minOrderMinor'] as int? ?? 0;
    if (subtotalMinor < minOrderMinor) {
      return VoucherEvaluation(
        valid: false,
        discountMinor: 0,
        voucher: voucher,
        errorMessage:
            'Đơn hàng cần đạt tối thiểu $minOrderMinor ₫ để dùng mã này.',
      );
    }

    final type = voucher['discountType']?.toString() ?? 'fixed';
    final value = voucher['discountValue'] as int? ?? 0;
    final maxDiscount = voucher['maxDiscountMinor'] as int? ?? 0;

    var discount = type == 'percentage'
        ? ((subtotalMinor * value) ~/ 100)
        : value;
    if (type == 'percentage' && maxDiscount > 0 && discount > maxDiscount) {
      discount = maxDiscount;
    }
    if (discount > subtotalMinor) discount = subtotalMinor;
    if (discount < 0) discount = 0;

    return VoucherEvaluation(
      valid: true,
      discountMinor: discount,
      voucher: voucher,
    );
  }
}
