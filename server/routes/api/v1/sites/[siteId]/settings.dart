import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/template_seeds.dart';

Future<Response> onRequest(RequestContext context, String siteId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final site = _tryParseUuid(siteId);
  if (site == null) {
    return errorResponse('invalid_input', 'siteId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT id::text, name, slug, status, settings
        FROM sites
        WHERE id = @site AND tenant_id = @tenant
      '''),
      parameters: {'site': site, 'tenant': tenant},
    );
    if (rows.isEmpty) {
      return errorResponse('not_found', 'Không tìm thấy website.', 404);
    }
    final row = rows.first.toColumnMap();
    final siteName = row['name']?.toString() ?? 'Website';
    final stored = _decodeMap(row['settings']);
    final normalized = _normalizeSettings(stored, fallbackName: siteName);
    return jsonResponse({
      'siteId': siteId,
      'siteName': siteName,
      'slug': row['slug'],
      'settings': normalized,
    });
  }

  if (context.request.method != HttpMethod.put) {
    return errorResponse('method_not_allowed', 'GET or PUT required', 405);
  }
  if (!hasPermission(context, 'site.manage')) {
    return errorResponse('forbidden', 'site.manage permission required', 403);
  }

  final body = await readJson(context);
  final rawSettings = body?['settings'];
  if (rawSettings is! Map) {
    return errorResponse(
      'invalid_input',
      'Trường settings (object) là bắt buộc.',
      400,
    );
  }

  final existingRows = await db.execute(
    Sql.named(
      'SELECT name FROM sites WHERE id = @site AND tenant_id = @tenant',
    ),
    parameters: {'site': site, 'tenant': tenant},
  );
  if (existingRows.isEmpty) {
    return errorResponse('not_found', 'Không tìm thấy website.', 404);
  }
  final currentName =
      existingRows.first.toColumnMap()['name']?.toString() ?? 'Website';
  final nextSiteName = stringValue(body?['siteName']) ?? currentName;
  final normalized = _normalizeSettings(
    Map<String, dynamic>.from(rawSettings),
    fallbackName: nextSiteName,
  );

  await db.execute(
    Sql.named('''
      UPDATE sites
      SET name = @name,
          settings = COALESCE(settings, '{}'::jsonb) || @settings::jsonb,
          updated_at = now()
      WHERE id = @site AND tenant_id = @tenant
    '''),
    parameters: {
      'name': nextSiteName,
      'settings': jsonEncode(normalized),
      'site': site,
      'tenant': tenant,
    },
  );

  return jsonResponse({
    'saved': true,
    'siteId': siteId,
    'siteName': nextSiteName,
    'settings': normalized,
  });
}

Map<String, dynamic> _normalizeSettings(
  Map<String, dynamic> input, {
  required String fallbackName,
}) {
  final rawTheme = _decodeMap(input['theme']);
  final mode = rawTheme['mode'] == 'dark' ? 'dark' : 'light';
  final defaults = TemplateSeeds.defaultSiteSettings(
    dark: mode == 'dark',
    companyName: fallbackName,
  );
  final defTheme = defaults['theme'] as Map<String, dynamic>;
  final defLayout = defaults['layout'] as Map<String, dynamic>;
  final defPopup = defaults['popup'] as Map<String, dynamic>;
  final defFooter = defaults['footer'] as Map<String, dynamic>;

  final rawLayout = _decodeMap(input['layout']);
  final rawPopup = _decodeMap(input['popup']);
  final rawFooter = _decodeMap(input['footer']);

  const allowedTriggers = {
    'immediate',
    'after_delay',
    'on_scroll',
    'once_per_session',
  };
  const allowedTargets = {'all', 'home_only'};
  final trigger = rawPopup['triggerCondition']?.toString() ?? 'after_delay';
  final target = rawPopup['targetPages']?.toString() ?? 'all';

  return <String, dynamic>{
    'theme': <String, dynamic>{
      'mode': mode,
      'primaryColor': _hexOrFallback(
        rawTheme['primaryColor'],
        defTheme['primaryColor'] as String,
      ),
      'secondaryColor': _hexOrFallback(
        rawTheme['secondaryColor'],
        defTheme['secondaryColor'] as String,
      ),
      'backgroundColor': _hexOrFallback(
        rawTheme['backgroundColor'],
        defTheme['backgroundColor'] as String,
      ),
      'textColor': _hexOrFallback(
        rawTheme['textColor'],
        defTheme['textColor'] as String,
      ),
    },
    'layout': <String, dynamic>{
      'leftMenuWidth': _clampDouble(
        rawLayout['leftMenuWidth'],
        defLayout['leftMenuWidth'] as double,
        180,
        520,
      ),
      'rightMenuWidth': _clampDouble(
        rawLayout['rightMenuWidth'],
        defLayout['rightMenuWidth'] as double,
        220,
        520,
      ),
      'leftMenuEnabled': rawLayout['leftMenuEnabled'] == true,
      'rightMenuEnabled': rawLayout['rightMenuEnabled'] == true,
    },
    'popup': <String, dynamic>{
      'enabled': rawPopup['enabled'] == true,
      'title': rawPopup['title']?.toString() ?? defPopup['title'],
      'message': rawPopup['message']?.toString() ?? defPopup['message'],
      'ctaLabel': rawPopup['ctaLabel']?.toString() ?? defPopup['ctaLabel'],
      'ctaUrl': rawPopup['ctaUrl']?.toString() ?? defPopup['ctaUrl'],
      'delaySeconds': _clampInt(
        rawPopup['delaySeconds'],
        defPopup['delaySeconds'] as int,
        0,
        120,
      ),
      'triggerCondition': allowedTriggers.contains(trigger)
          ? trigger
          : 'after_delay',
      'targetPages': allowedTargets.contains(target) ? target : 'all',
    },
    'footer': <String, dynamic>{
      'enabled': rawFooter['enabled'] != false,
      'companyName':
          rawFooter['companyName']?.toString() ?? defFooter['companyName'],
      'tagline': rawFooter['tagline']?.toString() ?? defFooter['tagline'],
      'phone': rawFooter['phone']?.toString() ?? defFooter['phone'],
      'email': rawFooter['email']?.toString() ?? defFooter['email'],
      'address': rawFooter['address']?.toString() ?? defFooter['address'],
      'workingHours':
          rawFooter['workingHours']?.toString() ?? defFooter['workingHours'],
      'facebookUrl':
          rawFooter['facebookUrl']?.toString() ?? defFooter['facebookUrl'],
      'zaloUrl': rawFooter['zaloUrl']?.toString() ?? defFooter['zaloUrl'],
      'copyrightText':
          rawFooter['copyrightText']?.toString() ?? defFooter['copyrightText'],
    },
  };
}

String _hexOrFallback(Object? value, String fallback) {
  if (value is! String) return fallback;
  final trimmed = value.trim().toUpperCase();
  final hex = trimmed.startsWith('#') ? trimmed : '#$trimmed';
  if (RegExp(r'^#([0-9A-F]{6}|[0-9A-F]{8})$').hasMatch(hex)) return hex;
  return fallback;
}

double _clampDouble(Object? value, double fallback, double min, double max) {
  final parsed = switch (value) {
    final num number => number.toDouble(),
    final String text => double.tryParse(text),
    _ => null,
  };
  if (parsed == null || parsed.isNaN) return fallback;
  return parsed.clamp(min, max);
}

int _clampInt(Object? value, int fallback, int min, int max) {
  final parsed = switch (value) {
    final int number => number,
    final num number => number.round(),
    final String text => int.tryParse(text),
    _ => null,
  };
  if (parsed == null) return fallback;
  return parsed.clamp(min, max);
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

UuidValue? _tryParseUuid(String value) {
  try {
    return UuidValue.fromString(value);
  } on Object {
    return null;
  }
}
