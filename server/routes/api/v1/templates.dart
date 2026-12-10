import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../core/auth.dart';
import '../../../core/http.dart';
import '../../../services/template_seeds.dart';

Future<Response> onRequest(RequestContext context) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();

  await TemplateSeeds.ensureSeeded(db);

  if (context.request.method == HttpMethod.get) {
    final params = context.request.uri.queryParameters;
    final industry = stringValue(params['industry']);
    final appearance = stringValue(params['appearance']);
    final query = stringValue(params['q']);

    final filterIndustry =
        industry != null &&
        industry != 'all' &&
        TemplateSeeds.allowedIndustries.contains(industry);
    final filterAppearance =
        appearance != null &&
        appearance != 'all' &&
        TemplateSeeds.allowedAppearances.contains(appearance);
    final filterQuery = query != null && query.isNotEmpty;

    final rows = await db.execute(
      Sql.named('''
        SELECT id::text,
               tenant_id::text,
               name,
               slug,
               industry,
               appearance,
               document,
               is_system,
               status,
               created_at
        FROM templates
        WHERE status = 'active'
          AND (is_system = true OR tenant_id = @tenant)
          AND (@filterIndustry::boolean = false OR industry = @industry)
          AND (@filterAppearance::boolean = false OR appearance = @appearance)
          AND (
            @filterQuery::boolean = false
            OR name ILIKE @pattern
            OR slug ILIKE @pattern
          )
        ORDER BY is_system ASC, created_at DESC, name ASC
      '''),
      parameters: {
        'tenant': tenant,
        'filterIndustry': filterIndustry,
        'industry': industry ?? '',
        'filterAppearance': filterAppearance,
        'appearance': appearance ?? '',
        'filterQuery': filterQuery,
        'pattern': '%${query ?? ''}%',
      },
    );

    final templates = rows.map(_normalizeTemplateRow).toList();
    return jsonResponse({'templates': templates});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final body = await readJson(context);
  final name = stringValue(body?['name']);
  final rawSlug = stringValue(body?['slug']);
  final industry = stringValue(body?['industry']) ?? 'business';
  final appearance = stringValue(body?['appearance']) ?? 'light';
  final description = stringValue(body?['description']) ?? '';
  final pageId = stringValue(body?['pageId']);

  if (name == null) {
    return errorResponse('invalid_input', 'Tên mẫu là bắt buộc.', 400);
  }
  if (!TemplateSeeds.allowedIndustries.contains(industry)) {
    return errorResponse('invalid_input', 'Ngành nghề không hợp lệ.', 400);
  }
  if (!TemplateSeeds.allowedAppearances.contains(appearance)) {
    return errorResponse('invalid_input', 'Tông màu chỉ nhận light hoặc dark.', 400);
  }

  final baseSlug = _slugify(rawSlug ?? name);
  if (baseSlug.isEmpty) {
    return errorResponse('invalid_input', 'Slug mẫu không hợp lệ.', 400);
  }

  Map<String, dynamic> templateDocument;
  if (pageId != null) {
    final pageUuid = _tryParseUuid(pageId);
    if (pageUuid == null) {
      return errorResponse('invalid_input', 'pageId không đúng định dạng UUID.', 400);
    }
    final pageRows = await db.execute(
      Sql.named('''
        SELECT p.site_id::text, p.title, p.seo, s.settings AS site_settings,
               v.document AS page_document
        FROM pages p
        JOIN sites s ON s.tenant_id = p.tenant_id AND s.id = p.site_id
        LEFT JOIN LATERAL (
          SELECT document FROM page_versions
          WHERE tenant_id = p.tenant_id AND page_id = p.id AND state = 'draft'
          ORDER BY version_number DESC LIMIT 1
        ) v ON true
        WHERE p.id = @page AND p.tenant_id = @tenant
      '''),
      parameters: {'page': pageUuid, 'tenant': tenant},
    );
    if (pageRows.isEmpty) {
      return errorResponse('not_found', 'Không tìm thấy trang để lưu mẫu.', 404);
    }
    final row = pageRows.first.toColumnMap();
    final pageDoc = _decodeMap(row['page_document']);
    final siteSettings = _decodeMap(row['site_settings']);
    final siteUuid = UuidValue.fromString(row['site_id'].toString());

    final menuRows = await db.execute(
      Sql.named('''
        SELECT items FROM navigation_menus
        WHERE tenant_id = @tenant AND site_id = @site AND status = 'active'
        ORDER BY created_at DESC LIMIT 1
      '''),
      parameters: {'tenant': tenant, 'site': siteUuid},
    );
    final navItems = menuRows.isEmpty
        ? <dynamic>[]
        : _decodeList(menuRows.first.toColumnMap()['items']);

    templateDocument = <String, dynamic>{
      'description': description,
      'sections': pageDoc['sections'] is List ? pageDoc['sections'] : <dynamic>[],
      'seo': pageDoc['seo'] is Map ? pageDoc['seo'] : _decodeMap(row['seo']),
      'pageSettings': pageDoc['settings'] is Map
          ? pageDoc['settings']
          : <String, dynamic>{},
      if (siteSettings.isNotEmpty) 'siteSettings': siteSettings,
      if (navItems.isNotEmpty) 'navigationItems': navItems,
    };
  } else if (body?['document'] is Map) {
    final provided = Map<String, dynamic>.from(body!['document'] as Map);
    templateDocument = <String, dynamic>{
      ...provided,
      if (description.isNotEmpty) 'description': description,
    };
  } else {
    return errorResponse(
      'invalid_input',
      'Cần truyền pageId hoặc document để lưu mẫu.',
      400,
    );
  }

  final templateId = const Uuid().v4();
  var finalSlug = baseSlug;
  final existingSlug = await db.execute(
    Sql.named(
      'SELECT 1 FROM templates WHERE tenant_id = @tenant AND slug = @slug',
    ),
    parameters: {'tenant': tenant, 'slug': finalSlug},
  );
  if (existingSlug.isNotEmpty) {
    finalSlug = '$baseSlug-${templateId.substring(0, 6)}';
  }

  final inserted = await db.execute(
    Sql.named('''
      INSERT INTO templates(id, tenant_id, name, slug, industry, appearance, document, is_system, status)
      VALUES (@id, @tenant, @name, @slug, @industry, @appearance, @document::jsonb, false, 'active')
      RETURNING id::text, tenant_id::text, name, slug, industry, appearance, document, is_system, status, created_at
    '''),
    parameters: {
      'id': UuidValue.fromString(templateId),
      'tenant': tenant,
      'name': name,
      'slug': finalSlug,
      'industry': industry,
      'appearance': appearance,
      'document': jsonEncode(templateDocument),
    },
  );

  return jsonResponse(
    {'template': _normalizeTemplateRow(inserted.first)},
    statusCode: 201,
  );
}

Map<String, dynamic> _normalizeTemplateRow(ResultRow row) {
  final map = row.toColumnMap();
  map['document'] = _decodeMap(map['document']);
  final createdAt = map['created_at'];
  if (createdAt is DateTime) {
    map['created_at'] = createdAt.toUtc().toIso8601String();
  }
  return map;
}

Map<String, dynamic> _decodeMap(Object? raw) {
  if (raw is Map<String, dynamic>) return raw;
  if (raw is Map) return Map<String, dynamic>.from(raw);
  if (raw is String && raw.isNotEmpty) {
    final decoded = jsonDecode(raw);
    if (decoded is Map) return Map<String, dynamic>.from(decoded);
  }
  return <String, dynamic>{};
}

List<dynamic> _decodeList(Object? raw) {
  if (raw is List) return raw;
  if (raw is String && raw.isNotEmpty) {
    final decoded = jsonDecode(raw);
    if (decoded is List) return decoded;
  }
  return <dynamic>[];
}

UuidValue? _tryParseUuid(String value) {
  try {
    return UuidValue.fromString(value);
  } on Object {
    return null;
  }
}

String _slugify(String input) {
  final lower = input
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
  return lower;
}
