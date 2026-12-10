import 'dart:convert';

import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

class ResolvedSite {
  const ResolvedSite({
    required this.id,
    required this.uuid,
    required this.name,
    required this.settings,
  });

  final String id;
  final UuidValue uuid;
  final String name;
  final Map<String, dynamic> settings;
}

abstract final class SiteResolver {
  static const _uuid = Uuid();

  static UuidValue? tryUuid(String? raw) {
    if (raw == null || raw.trim().isEmpty) return null;
    try {
      return UuidValue.fromString(raw.trim());
    } on Object {
      return null;
    }
  }

  static Future<ResolvedSite> resolve(
    Session db, {
    required String tenantId,
    String? requestedSiteId,
  }) async {
    final tenant = UuidValue.fromString(tenantId);
    final explicitSite = tryUuid(requestedSiteId);
    if (explicitSite != null) {
      final rows = await db.execute(
        Sql.named('''
          SELECT id::text, name, settings
          FROM sites
          WHERE tenant_id = @tenant AND id = @site AND status <> 'archived'
          LIMIT 1
        '''),
        parameters: {'tenant': tenant, 'site': explicitSite},
      );
      if (rows.isNotEmpty) {
        final col = rows.first.toColumnMap();
        return ResolvedSite(
          id: col['id'].toString(),
          uuid: explicitSite,
          name: col['name']?.toString() ?? 'Website',
          settings: decodeMap(col['settings']),
        );
      }
    }

    final latest = await db.execute(
      Sql.named('''
        SELECT id::text, name, settings
        FROM sites
        WHERE tenant_id = @tenant AND status <> 'archived'
        ORDER BY updated_at DESC, created_at ASC
        LIMIT 1
      '''),
      parameters: {'tenant': tenant},
    );
    if (latest.isNotEmpty) {
      final col = latest.first.toColumnMap();
      final id = col['id'].toString();
      return ResolvedSite(
        id: id,
        uuid: UuidValue.fromString(id),
        name: col['name']?.toString() ?? 'Website',
        settings: decodeMap(col['settings']),
      );
    }

    final createdId = _uuid.v4();
    final createdUuid = UuidValue.fromString(createdId);
    final slug = 'site-${createdId.substring(0, 8)}';
    await db.execute(
      Sql.named('''
        INSERT INTO sites(id, tenant_id, name, slug, status, environment)
        VALUES (@id, @tenant, 'Website chính', @slug, 'draft', 'production')
      '''),
      parameters: {'id': createdUuid, 'tenant': tenant, 'slug': slug},
    );
    return ResolvedSite(
      id: createdId,
      uuid: createdUuid,
      name: 'Website chính',
      settings: <String, dynamic>{},
    );
  }

  static Future<void> patchSettingsKey(
    Session db, {
    required UuidValue tenant,
    required UuidValue site,
    required String key,
    required Object value,
  }) async {
    await db.execute(
      Sql.named('''
        UPDATE sites
        SET settings = COALESCE(settings, '{}'::jsonb) || jsonb_build_object(@key::text, @val::jsonb),
            updated_at = now()
        WHERE tenant_id = @tenant AND id = @site
      '''),
      parameters: {
        'tenant': tenant,
        'site': site,
        'key': key,
        'val': jsonEncode(value),
      },
    );
  }

  static Future<({String customerId, Map<String, dynamic> snapshot})>
      upsertCustomer(
    Session tx, {
    required UuidValue tenant,
    required UuidValue site,
    required String fullName,
    String? email,
    String? phone,
    String? address,
    String? notes,
  }) async {
    final cleanName = fullName.trim().isEmpty ? 'Khách lẻ' : fullName.trim();
    final cleanEmail =
        email != null && email.trim().isNotEmpty ? email.trim().toLowerCase() : null;
    final cleanPhone =
        phone != null && phone.trim().isNotEmpty ? phone.trim() : null;

    String? existingId;
    if (cleanEmail != null || cleanPhone != null) {
      final found = await tx.execute(
        Sql.named('''
          SELECT id::text
          FROM customers
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND status <> 'archived'
            AND (
              (@hasEmail::boolean = true AND lower(email) = @email)
              OR (@hasPhone::boolean = true AND phone = @phone)
            )
          ORDER BY created_at ASC
          LIMIT 1
        '''),
        parameters: {
          'tenant': tenant,
          'site': site,
          'hasEmail': cleanEmail != null,
          'email': cleanEmail ?? '',
          'hasPhone': cleanPhone != null,
          'phone': cleanPhone ?? '',
        },
      );
      if (found.isNotEmpty) {
        existingId = found.first.toColumnMap()['id'].toString();
      }
    }

    if (existingId != null) {
      await tx.execute(
        Sql.named('''
          UPDATE customers
          SET full_name = @name,
              email = COALESCE(@email, email),
              phone = COALESCE(@phone, phone),
              metadata = COALESCE(metadata, '{}'::jsonb) || @meta::jsonb
          WHERE id = @id AND tenant_id = @tenant AND site_id = @site
        '''),
        parameters: {
          'id': UuidValue.fromString(existingId),
          'tenant': tenant,
          'site': site,
          'name': cleanName,
          'email': cleanEmail,
          'phone': cleanPhone,
          'meta': jsonEncode(<String, dynamic>{
            if (address != null && address.trim().isNotEmpty)
              'address': address.trim(),
          }),
        },
      );
    } else {
      existingId = _uuid.v4();
      await tx.execute(
        Sql.named('''
          INSERT INTO customers(id, tenant_id, site_id, email, phone, full_name, status, metadata)
          VALUES (@id, @tenant, @site, @email, @phone, @name, 'active', @meta::jsonb)
        '''),
        parameters: {
          'id': UuidValue.fromString(existingId),
          'tenant': tenant,
          'site': site,
          'email': cleanEmail,
          'phone': cleanPhone,
          'name': cleanName,
          'meta': jsonEncode(<String, dynamic>{
            if (address != null && address.trim().isNotEmpty)
              'address': address.trim(),
          }),
        },
      );
    }

    return (
      customerId: existingId,
      snapshot: <String, dynamic>{
        'customerId': existingId,
        'fullName': cleanName,
        if (cleanEmail != null) 'email': cleanEmail,
        if (cleanPhone != null) 'phone': cleanPhone,
        if (address != null && address.trim().isNotEmpty)
          'address': address.trim(),
        if (notes != null && notes.trim().isNotEmpty) 'notes': notes.trim(),
      },
    );
  }

  static Map<String, dynamic> decodeMap(Object? raw) {
    if (raw is Map<String, dynamic>) return Map<String, dynamic>.from(raw);
    if (raw is Map) return Map<String, dynamic>.from(raw);
    if (raw is String && raw.isNotEmpty) {
      final decoded = jsonDecode(raw);
      if (decoded is Map) return Map<String, dynamic>.from(decoded);
    }
    return <String, dynamic>{};
  }

  static List<Map<String, dynamic>> decodeMapList(Object? raw) {
    List<dynamic> list = const [];
    if (raw is List) {
      list = raw;
    } else if (raw is String && raw.isNotEmpty) {
      final decoded = jsonDecode(raw);
      if (decoded is List) list = decoded;
    }
    return list
        .whereType<Map<dynamic, dynamic>>()
        .map((item) => Map<String, dynamic>.from(item))
        .toList();
  }

  static String slugify(String input) {
    final cleaned = input
        .toLowerCase()
        .replaceAll(RegExp('[àáạảãâầấậẩẫăằắặẳẵ]'), 'a')
        .replaceAll(RegExp('[èéẹẻẽêềếệểễ]'), 'e')
        .replaceAll(RegExp('[ìíịỉĩ]'), 'i')
        .replaceAll(RegExp('[òóọỏõôồốộổỗơờớợởỡ]'), 'o')
        .replaceAll(RegExp('[ùúụủũưừứựửữ]'), 'u')
        .replaceAll(RegExp('[ỳýỵỷỹ]'), 'y')
        .replaceAll('đ', 'd')
        .replaceAll(RegExp('[^a-z0-9]+'), '-')
        .replaceAll(RegExp(r'^-+|-+$'), '');
    return cleaned.isEmpty ? 'item-${_uuid.v4().substring(0, 6)}' : cleaned;
  }

  static String? isoOrNull(Object? value) {
    if (value == null) return null;
    if (value is DateTime) return value.toUtc().toIso8601String();
    return value.toString();
  }
}
