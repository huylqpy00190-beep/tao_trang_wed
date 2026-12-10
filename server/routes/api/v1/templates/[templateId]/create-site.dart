import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/template_seeds.dart';

class _TemplateSiteSlugConflict implements Exception {
  const _TemplateSiteSlugConflict();
}

Future<Response> onRequest(RequestContext context, String templateId) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }
  final error = await requireAuth(context);
  if (error != null) return error;
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final userId = claims['sub'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final templateUuid = _tryParseUuid(templateId);
  if (templateUuid == null) {
    return errorResponse('invalid_input', 'templateId không hợp lệ.', 400);
  }

  final body = await readJson(context);
  final name = stringValue(body?['name']);
  final slug = stringValue(body?['slug'])?.toLowerCase();
  if (name == null || slug == null || !_validSlug(slug)) {
    return errorResponse(
      'invalid_input',
      'Vui lòng nhập tên website và đường dẫn slug hợp lệ (a-z, 0-9, dấu gạch ngang).',
      400,
    );
  }

  final db = context.read<Connection>();
  await TemplateSeeds.ensureSeeded(db);

  final templateRows = await db.execute(
    Sql.named('''
      SELECT id::text, name, appearance, document
      FROM templates
      WHERE id = @id
        AND status = 'active'
        AND (is_system = true OR tenant_id = @tenant)
    '''),
    parameters: {'id': templateUuid, 'tenant': tenant},
  );
  if (templateRows.isEmpty) {
    return errorResponse('not_found', 'Không tìm thấy mẫu được chọn.', 404);
  }

  final row = templateRows.first.toColumnMap();
  final appearance = row['appearance']?.toString() ?? 'light';
  final rawDoc = row['document'];
  final templateDoc = rawDoc is Map
      ? Map<String, dynamic>.from(rawDoc)
      : (rawDoc is String && rawDoc.isNotEmpty
            ? Map<String, dynamic>.from(jsonDecode(rawDoc) as Map)
            : <String, dynamic>{});

  final siteId = const Uuid().v4();
  final pageId = const Uuid().v4();
  final menuId = const Uuid().v4();
  final siteUuid = UuidValue.fromString(siteId);
  final pageUuid = UuidValue.fromString(pageId);

  final siteSettings = TemplateSeeds.extractSiteSettings(
    templateDoc,
    appearance: appearance,
    siteName: name,
  );
  final pageDocument = TemplateSeeds.clonePageDocumentWithFreshIds(
    templateDoc: templateDoc,
    pageId: pageId,
    tenantId: tenantId,
    siteId: siteId,
    title: 'Trang chủ',
    slug: '',
    isHome: true,
  );
  final navItems = TemplateSeeds.extractNavigationItems(
    templateDoc,
    homePageId: pageId,
  );

  try {
    await db.runTx((tx) async {
      await tx.execute(
        Sql.named('SELECT pg_advisory_xact_lock(hashtext(@slug))'),
        parameters: {'slug': 'site_slug:$slug'},
      );
      final taken = await tx.execute(
        Sql.named('''
          SELECT 1 FROM sites
          WHERE lower(slug) = @slug AND status <> 'archived'
          LIMIT 1
        '''),
        parameters: {'slug': slug},
      );
      if (taken.isNotEmpty) {
        throw const _TemplateSiteSlugConflict();
      }

      await tx.execute(
        Sql.named('''
          INSERT INTO sites(id, tenant_id, name, slug, status, environment, settings)
          VALUES (@id, @tenant, @name, @slug, 'draft', 'production', @settings::jsonb)
        '''),
        parameters: {
          'id': siteUuid,
          'tenant': tenant,
          'name': name,
          'slug': slug,
          'settings': jsonEncode(siteSettings),
        },
      );

      await tx.execute(
        Sql.named('''
          INSERT INTO pages(id, tenant_id, site_id, title, slug, status, is_home, sort_order, seo)
          VALUES (@id, @tenant, @site, 'Trang chủ', '', 'draft', true, 0, @seo::jsonb)
        '''),
        parameters: {
          'id': pageUuid,
          'tenant': tenant,
          'site': siteUuid,
          'seo': jsonEncode(pageDocument['seo'] ?? <String, dynamic>{}),
        },
      );

      await tx.execute(
        Sql.named('''
          INSERT INTO page_versions(tenant_id, site_id, page_id, version_number, state, schema_version, document, created_by)
          VALUES (@tenant, @site, @page, 1, 'draft', 1, @document::jsonb, @user)
        '''),
        parameters: {
          'tenant': tenant,
          'site': siteUuid,
          'page': pageUuid,
          'document': jsonEncode(pageDocument),
          'user': UuidValue.fromString(userId),
        },
      );

      await tx.execute(
        Sql.named('''
          INSERT INTO navigation_menus(id, tenant_id, site_id, name, items, status)
          VALUES (@id, @tenant, @site, 'Menu chính', @items::jsonb, 'active')
        '''),
        parameters: {
          'id': UuidValue.fromString(menuId),
          'tenant': tenant,
          'site': siteUuid,
          'items': jsonEncode(navItems),
        },
      );
    });
  } on _TemplateSiteSlugConflict {
    return errorResponse(
      'slug_conflict',
      'Đường dẫn slug "$slug" đã được sử dụng trên hệ thống. Vui lòng chọn slug khác.',
      409,
    );
  } on Object {
    return errorResponse(
      'site_create_failed',
      'Không thể tạo website từ mẫu; đường dẫn slug có thể đã tồn tại.',
      409,
    );
  }

  return jsonResponse(
    {
      'id': siteId,
      'name': name,
      'slug': slug,
      'homePageId': pageId,
      'templateId': templateId,
    },
    statusCode: 201,
  );
}

UuidValue? _tryParseUuid(String value) {
  try {
    return UuidValue.fromString(value);
  } on Object {
    return null;
  }
}

bool _validSlug(String value) =>
    RegExp(r'^[a-z0-9]+(?:-[a-z0-9]+)*$').hasMatch(value);
