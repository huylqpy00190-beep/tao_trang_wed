import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/site_resolver.dart';

const _uuid = Uuid();
final _slugRegex = RegExp(r'^[a-z0-9]+(?:-[a-z0-9]+)*$');
final _hostnameRegex = RegExp(
  r'^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$',
);

Future<Response> onRequest(RequestContext context, String siteId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenant = UuidValue.fromString(claims['tid'] as String);
  final site = SiteResolver.tryUuid(siteId);
  if (site == null) {
    return errorResponse('invalid_input', 'siteId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();
  final baseDomain =
      Platform.environment['PUBLIC_BASE_DOMAIN'] ?? 'studiosandbox.site';
  final edgeIp = Platform.environment['PUBLIC_EDGE_IP'] ?? '203.0.113.50';

  final siteRows = await db.execute(
    Sql.named('''
      SELECT id::text, name, slug, status, settings
      FROM sites
      WHERE id = @site AND tenant_id = @tenant AND status <> 'archived'
      LIMIT 1
    '''),
    parameters: {'site': site, 'tenant': tenant},
  );
  if (siteRows.isEmpty) {
    return errorResponse('not_found', 'Không tìm thấy website.', 404);
  }
  final siteMap = siteRows.first.toColumnMap();
  final currentSlug = siteMap['slug']?.toString() ?? '';
  final siteStatus = siteMap['status']?.toString() ?? 'draft';

  if (context.request.method == HttpMethod.get) {
    return _buildDomainsPayload(
      db,
      tenant: tenant,
      site: site,
      siteId: siteId,
      siteSlug: currentSlug,
      siteStatus: siteStatus,
      baseDomain: baseDomain,
      edgeIp: edgeIp,
    );
  }

  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final body = await readJson(context);

  // PUT -> Update subdomain slug ({slug}.domain)
  if (context.request.method == HttpMethod.put) {
    final nextSlug = (stringValue(body?['subdomainSlug']) ?? '')
        .trim()
        .toLowerCase();
    if (nextSlug.isEmpty || !_slugRegex.hasMatch(nextSlug)) {
      return errorResponse(
        'invalid_slug',
        'Subdomain chỉ được chứa chữ thường (a-z), số (0-9) và dấu gạch ngang.',
        400,
      );
    }

    var slugTaken = false;
    await db.runTx((tx) async {
      await tx.execute(
        Sql.named('SELECT pg_advisory_xact_lock(hashtext(@slug))'),
        parameters: {'slug': 'site_slug:$nextSlug'},
      );
      final conflict = await tx.execute(
        Sql.named('''
          SELECT 1 FROM sites
          WHERE lower(slug) = @slug AND id <> @site AND status <> 'archived'
          LIMIT 1
        '''),
        parameters: {'slug': nextSlug, 'site': site},
      );
      if (conflict.isNotEmpty) {
        slugTaken = true;
        return;
      }

      await tx.execute(
        Sql.named('''
          UPDATE sites
          SET slug = @slug, updated_at = now()
          WHERE id = @site AND tenant_id = @tenant
        '''),
        parameters: {'slug': nextSlug, 'site': site, 'tenant': tenant},
      );
    });

    if (slugTaken) {
      return errorResponse(
        'slug_conflict',
        'Subdomain "$nextSlug.$baseDomain" đã được sử dụng bởi một website khác.',
        409,
      );
    }

    return _buildDomainsPayload(
      db,
      tenant: tenant,
      site: site,
      siteId: siteId,
      siteSlug: nextSlug,
      siteStatus: siteStatus,
      baseDomain: baseDomain,
      edgeIp: edgeIp,
    );
  }

  // POST -> Add a Custom Domain
  if (context.request.method == HttpMethod.post) {
    final rawHost = (stringValue(body?['hostname']) ?? '')
        .trim()
        .toLowerCase()
        .replaceFirst(RegExp('^https?://'), '')
        .split('/')
        .first
        .split(':')
        .first;
    if (rawHost.isEmpty || !_hostnameRegex.hasMatch(rawHost)) {
      return errorResponse(
        'invalid_hostname',
        'Tên miền không hợp lệ (ví dụ hợp lệ: shop.thuonghieu.vn hoặc thuonghieu.com).',
        400,
      );
    }
    if (rawHost.endsWith('.$baseDomain') || rawHost == baseDomain) {
      return errorResponse(
        'reserved_domain',
        'Không thể thêm tên miền hệ thống "$baseDomain" làm Custom Domain. Hãy đổi Subdomain ở mục bên trên.',
        400,
      );
    }

    final existing = await db.execute(
      Sql.named('SELECT 1 FROM domains WHERE lower(hostname) = @host LIMIT 1'),
      parameters: {'host': rawHost},
    );
    if (existing.isNotEmpty) {
      return errorResponse(
        'domain_conflict',
        'Tên miền "$rawHost" đã được liên kết trên hệ thống.',
        409,
      );
    }

    final makePrimary = body?['isPrimary'] == true;
    final newDomainId = _uuid.v4();

    await db.runTx((tx) async {
      if (makePrimary) {
        await tx.execute(
          Sql.named('''
            UPDATE domains
            SET is_primary = false
            WHERE tenant_id = @tenant AND site_id = @site AND is_primary = true
          '''),
          parameters: {'tenant': tenant, 'site': site},
        );
      }
      await tx.execute(
        Sql.named('''
          INSERT INTO domains(
            id, tenant_id, site_id, hostname, is_primary, verification_status, status
          )
          VALUES (
            @id, @tenant, @site, @host, @isPrimary, 'pending', 'active'
          )
        '''),
        parameters: {
          'id': UuidValue.fromString(newDomainId),
          'tenant': tenant,
          'site': site,
          'host': rawHost,
          'isPrimary': makePrimary,
        },
      );
    });

    return _buildDomainsPayload(
      db,
      tenant: tenant,
      site: site,
      siteId: siteId,
      siteSlug: currentSlug,
      siteStatus: siteStatus,
      baseDomain: baseDomain,
      edgeIp: edgeIp,
      statusCode: 201,
    );
  }

  return errorResponse(
    'method_not_allowed',
    'GET, PUT or POST required',
    405,
  );
}

Future<Response> _buildDomainsPayload(
  Session db, {
  required UuidValue tenant,
  required UuidValue site,
  required String siteId,
  required String siteSlug,
  required String siteStatus,
  required String baseDomain,
  required String edgeIp,
  int statusCode = 200,
}) async {
  final rows = await db.execute(
    Sql.named('''
      SELECT
        id::text AS id,
        hostname,
        is_primary,
        verification_status,
        status,
        created_at
      FROM domains
      WHERE tenant_id = @tenant AND site_id = @site
      ORDER BY is_primary DESC, created_at DESC
    '''),
    parameters: {'tenant': tenant, 'site': site},
  );

  final subdomainHost = '$siteSlug.$baseDomain';
  final domains = rows.map((row) {
    final map = row.toColumnMap();
    final id = map['id']?.toString() ?? '';
    final hostname = map['hostname']?.toString() ?? '';
    final verification = map['verification_status']?.toString() ?? 'pending';
    final status = map['status']?.toString() ?? 'active';
    final isApex = hostname.split('.').length <= 2;

    final sslStatus = status != 'active'
        ? 'disabled'
        : (verification == 'verified'
            ? 'active'
            : (verification == 'failed' ? 'error' : 'provisioning'));

    return <String, dynamic>{
      'id': id,
      'hostname': hostname,
      'isPrimary': map['is_primary'] == true,
      'verificationStatus': verification,
      'sslStatus': sslStatus,
      'status': status,
      'createdAt': SiteResolver.isoOrNull(map['created_at']),
      'dnsRecords': <Map<String, dynamic>>[
        if (isApex)
          <String, dynamic>{
            'type': 'A',
            'name': '@',
            'value': edgeIp,
            'ttl': 3600,
          }
        else
          <String, dynamic>{
            'type': 'CNAME',
            'name': hostname.split('.').first,
            'value': subdomainHost,
            'ttl': 3600,
          },
        <String, dynamic>{
          'type': 'TXT',
          'name': '_studio-verify',
          'value': 'studio-site=$siteId',
          'ttl': 3600,
        },
      ],
    };
  }).toList();

  return jsonResponse(
    {
      'siteId': siteId,
      'siteStatus': siteStatus,
      'subdomainSlug': siteSlug,
      'baseDomain': baseDomain,
      'subdomainHost': subdomainHost,
      'subdomainUrl': 'https://$subdomainHost',
      'publicPath': '/s/$siteSlug',
      'subdomainSslStatus': 'active',
      'edgeIp': edgeIp,
      'domains': domains,
    },
    statusCode: statusCode,
  );
}
