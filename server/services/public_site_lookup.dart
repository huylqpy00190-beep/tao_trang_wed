import 'dart:io';

import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import 'site_resolver.dart';
import 'template_seeds.dart';

class PublicPublishedSite {
  const PublicPublishedSite({
    required this.siteId,
    required this.siteUuid,
    required this.tenantId,
    required this.tenantUuid,
    required this.name,
    required this.slug,
    required this.allSettings,
    required this.publishedSnapshot,
    this.primaryDomain,
  });

  final String siteId;
  final UuidValue siteUuid;
  final String tenantId;
  final UuidValue tenantUuid;
  final String name;
  final String slug;
  final Map<String, dynamic> allSettings;
  final Map<String, dynamic> publishedSnapshot;
  final String? primaryDomain;

  String get baseDomain =>
      Platform.environment['PUBLIC_BASE_DOMAIN'] ?? 'studiosandbox.site';

  String get canonicalBaseUrl {
    if (primaryDomain != null && primaryDomain!.trim().isNotEmpty) {
      return 'https://${primaryDomain!.trim()}';
    }
    return 'https://$slug.$baseDomain';
  }
}

abstract final class PublicSiteLookup {
  static Future<PublicPublishedSite?> resolveBySlug(
    Session db,
    String siteSlug,
  ) async {
    final cleanSlug = siteSlug.trim().toLowerCase();
    if (cleanSlug.isEmpty) return null;

    final rows = await db.execute(
      Sql.named('''
        SELECT
          s.id::text AS id,
          s.tenant_id::text AS tenant_id,
          s.name,
          s.slug,
          s.settings,
          (
            SELECT d.hostname
            FROM domains d
            WHERE d.tenant_id = s.tenant_id
              AND d.site_id = s.id
              AND d.status = 'active'
              AND d.verification_status = 'verified'
            ORDER BY d.is_primary DESC, d.created_at ASC
            LIMIT 1
          ) AS primary_domain
        FROM sites s
        WHERE lower(s.slug) = @slug AND s.status = 'published'
        ORDER BY s.updated_at DESC
        LIMIT 1
      '''),
      parameters: {'slug': cleanSlug},
    );
    if (rows.isEmpty) return null;
    return _fromRow(rows.first);
  }

  static Future<PublicPublishedSite?> resolveByHostOrSlug(
    Session db, {
    String? host,
    String? siteSlug,
  }) async {
    if (siteSlug != null && siteSlug.trim().isNotEmpty) {
      return resolveBySlug(db, siteSlug);
    }

    final cleanHost = (host ?? '')
        .trim()
        .toLowerCase()
        .split(':')
        .first
        .replaceFirst(RegExp(r'^www\.'), '');
    if (cleanHost.isEmpty) return null;

    // 1. Match active custom domain
    final domainRows = await db.execute(
      Sql.named('''
        SELECT
          s.id::text AS id,
          s.tenant_id::text AS tenant_id,
          s.name,
          s.slug,
          s.settings,
          d.hostname AS primary_domain
        FROM domains d
        JOIN sites s ON s.id = d.site_id AND s.tenant_id = d.tenant_id
        WHERE (lower(d.hostname) = @host OR lower(d.hostname) = @wwwHost)
          AND d.status = 'active'
          AND s.status = 'published'
        LIMIT 1
      '''),
      parameters: {
        'host': cleanHost,
        'wwwHost': 'www.$cleanHost',
      },
    );
    if (domainRows.isNotEmpty) {
      return _fromRow(domainRows.first);
    }

    // 2. Match subdomain {slug}.{PUBLIC_BASE_DOMAIN} or {slug}.localhost
    final baseDomain =
        (Platform.environment['PUBLIC_BASE_DOMAIN'] ?? 'studiosandbox.site')
            .toLowerCase();
    String? extractedSlug;
    if (cleanHost.endsWith('.$baseDomain') &&
        cleanHost.length > baseDomain.length + 1) {
      extractedSlug =
          cleanHost.substring(0, cleanHost.length - baseDomain.length - 1);
    } else if (cleanHost.endsWith('.localhost') &&
        cleanHost.length > '.localhost'.length) {
      extractedSlug =
          cleanHost.substring(0, cleanHost.length - '.localhost'.length);
    }

    if (extractedSlug != null &&
        extractedSlug.isNotEmpty &&
        !extractedSlug.contains('.')) {
      return resolveBySlug(db, extractedSlug);
    }

    return null;
  }

  static Future<Map<String, dynamic>?> buildPublicPagePayload(
    Session db, {
    required PublicPublishedSite site,
    String? requestedPageSlug,
  }) async {
    final cleanPageSlug = (requestedPageSlug ?? '')
        .trim()
        .toLowerCase()
        .replaceAll(RegExp(r'^/+|/+$'), '');

    final pageRows = await db.execute(
      Sql.named('''
        SELECT
          p.id::text AS id,
          p.title,
          p.slug,
          p.is_home,
          p.sort_order,
          p.seo,
          pv.id::text AS version_id,
          pv.version_number,
          pv.document,
          pv.created_at AS published_version_at
        FROM pages p
        JOIN LATERAL (
          SELECT id, version_number, document, created_at
          FROM page_versions
          WHERE tenant_id = p.tenant_id
            AND page_id = p.id
            AND state = 'published'
          ORDER BY version_number DESC
          LIMIT 1
        ) pv ON true
        WHERE p.tenant_id = @tenant
          AND p.site_id = @site
          AND p.status <> 'archived'
        ORDER BY p.is_home DESC, p.sort_order ASC, p.created_at ASC
      '''),
      parameters: {
        'tenant': site.tenantUuid,
        'site': site.siteUuid,
      },
    );

    if (pageRows.isEmpty) return null;

    final pagesSummary = <Map<String, dynamic>>[];
    Map<String, dynamic>? matchedRowMap;
    Map<String, dynamic>? matchedDoc;

    for (final row in pageRows) {
      final map = row.toColumnMap();
      final snapDoc = Map<String, dynamic>.from(
        SiteResolver.decodeMap(map['document']),
      )..remove('_versionMeta');

      final snapTitle = (snapDoc['title']?.toString().trim().isNotEmpty ?? false)
          ? snapDoc['title'].toString()
          : (map['title']?.toString() ?? 'Trang');
      final snapSlug = snapDoc.containsKey('slug')
          ? (snapDoc['slug']?.toString() ?? '')
          : (map['slug']?.toString() ?? '');
      final snapIsHome = snapDoc['isHome'] is bool
          ? snapDoc['isHome'] as bool
          : (map['is_home'] == true);
      final snapSortOrder = (snapDoc['sortOrder'] as num?)?.toInt() ??
          (map['sort_order'] as num?)?.toInt() ??
          0;

      pagesSummary.add(<String, dynamic>{
        'id': map['id']?.toString() ?? '',
        'title': snapTitle,
        'slug': snapSlug,
        'isHome': snapIsHome,
        'sortOrder': snapSortOrder,
      });

      if (cleanPageSlug.isEmpty) {
        if (snapIsHome && matchedRowMap == null) {
          matchedRowMap = map;
          matchedDoc = snapDoc;
        }
      } else if (snapSlug.toLowerCase() == cleanPageSlug) {
        matchedRowMap = map;
        matchedDoc = snapDoc;
      }
    }

    if (cleanPageSlug.isEmpty && matchedRowMap == null) {
      matchedRowMap = pageRows.first.toColumnMap();
      matchedDoc = Map<String, dynamic>.from(
        SiteResolver.decodeMap(matchedRowMap['document']),
      )..remove('_versionMeta');
    }
    if (matchedRowMap == null || matchedDoc == null) {
      return null;
    }

    final doc = matchedDoc;
    final pageId = matchedRowMap['id']?.toString() ?? '';
    final pageTitle = (doc['title']?.toString().trim().isNotEmpty ?? false)
        ? doc['title'].toString()
        : (matchedRowMap['title']?.toString() ?? site.name);
    final pageSlug = doc.containsKey('slug')
        ? (doc['slug']?.toString() ?? '')
        : (matchedRowMap['slug']?.toString() ?? '');
    final isHome = doc['isHome'] is bool
        ? doc['isHome'] as bool
        : (matchedRowMap['is_home'] == true);

    final snapshotSeo = SiteResolver.decodeMap(doc['seo']);
    final mergedSeo = snapshotSeo.isNotEmpty
        ? snapshotSeo
        : SiteResolver.decodeMap(matchedRowMap['seo']);

    final snapshot = site.publishedSnapshot;
    final defaults = TemplateSeeds.defaultSiteSettings(
      dark: SiteResolver.decodeMap(snapshot['theme'])['mode'] == 'dark',
      companyName: site.name,
    );
    final theme = SiteResolver.decodeMap(snapshot['theme']).isNotEmpty
        ? SiteResolver.decodeMap(snapshot['theme'])
        : SiteResolver.decodeMap(defaults['theme']);
    final layout = SiteResolver.decodeMap(snapshot['layout']).isNotEmpty
        ? SiteResolver.decodeMap(snapshot['layout'])
        : SiteResolver.decodeMap(defaults['layout']);
    final popup = SiteResolver.decodeMap(snapshot['popup']).isNotEmpty
        ? SiteResolver.decodeMap(snapshot['popup'])
        : SiteResolver.decodeMap(defaults['popup']);
    final footer = SiteResolver.decodeMap(snapshot['footer']).isNotEmpty
        ? SiteResolver.decodeMap(snapshot['footer'])
        : SiteResolver.decodeMap(defaults['footer']);
    final menuItems = snapshot['menuItems'] is List
        ? SiteResolver.decodeMapList(snapshot['menuItems'])
        : TemplateSeeds.defaultNavigationItems(homePageId: pageId);

    final canonicalPath = (isHome || pageSlug.isEmpty) ? '' : '/$pageSlug';
    final canonicalUrl =
        (mergedSeo['canonicalUrl']?.toString().trim().isNotEmpty ?? false)
            ? mergedSeo['canonicalUrl'].toString().trim()
            : '${site.canonicalBaseUrl}$canonicalPath';
    final seoTitle =
        (mergedSeo['title']?.toString().trim().isNotEmpty ?? false)
            ? mergedSeo['title'].toString().trim()
            : (isHome ? site.name : '$pageTitle | ${site.name}');
    final seoDescription =
        (mergedSeo['description']?.toString().trim().isNotEmpty ?? false)
            ? mergedSeo['description'].toString().trim()
            : (footer['tagline']?.toString() ?? site.name);
    final ogImage = _rewritePublicMediaUrl(
      mergedSeo['ogImage']?.toString().trim() ?? '',
    );

    final computedSeo = <String, dynamic>{
      'title': seoTitle,
      'description': seoDescription,
      'canonicalUrl': canonicalUrl,
      'ogImage': ogImage,
      'keywords': mergedSeo['keywords']?.toString() ?? '',
      'noIndex': mergedSeo['noIndex'] == true,
      'siteName': site.name,
      'locale': 'vi_VN',
    };

    final jsonLd = <String, dynamic>{
      '@context': 'https://schema.org',
      '@type': isHome ? 'WebSite' : 'WebPage',
      'name': seoTitle,
      'description': seoDescription,
      'url': canonicalUrl,
      'publisher': <String, dynamic>{
        '@type': 'Organization',
        'name': footer['companyName']?.toString() ?? site.name,
        if ((footer['phone']?.toString() ?? '').isNotEmpty)
          'telephone': footer['phone'],
        if ((footer['email']?.toString() ?? '').isNotEmpty)
          'email': footer['email'],
      },
    };

    doc['id'] = pageId;
    doc['siteId'] = site.siteId;
    doc['title'] = pageTitle;
    doc['slug'] = pageSlug;
    doc['status'] = 'published';
    doc['isHome'] = isHome;
    doc['seo'] = computedSeo;

    return <String, dynamic>{
      'site': <String, dynamic>{
        'id': site.siteId,
        'name': site.name,
        'slug': site.slug,
        'status': 'published',
        'canonicalBaseUrl': site.canonicalBaseUrl,
        'primaryDomain': site.primaryDomain,
        'subdomainHost': '${site.slug}.${site.baseDomain}',
        'publishedAt': snapshot['publishedAt']?.toString(),
      },
      'settings': <String, dynamic>{
        'theme': theme,
        'layout': layout,
        'popup': popup,
        'footer': footer,
      },
      'menuItems': menuItems,
      'pages': pagesSummary,
      'currentPage': <String, dynamic>{
        'id': pageId,
        'title': pageTitle,
        'slug': pageSlug,
        'isHome': isHome,
        'versionId': matchedRowMap['version_id']?.toString(),
        'versionNumber': (matchedRowMap['version_number'] as num?)?.toInt(),
        'publishedAt':
            SiteResolver.isoOrNull(matchedRowMap['published_version_at']),
        'document': _rewriteDocumentMediaUrls(doc),
      },
      'seo': computedSeo,
      'jsonLd': jsonLd,
    };
  }

  static PublicPublishedSite _fromRow(ResultRow row) {
    final map = row.toColumnMap();
    final siteId = map['id']?.toString() ?? '';
    final tenantId = map['tenant_id']?.toString() ?? '';
    final allSettings = SiteResolver.decodeMap(map['settings']);
    final publishedSnapshot =
        SiteResolver.decodeMap(allSettings['publishedSnapshot']);
    return PublicPublishedSite(
      siteId: siteId,
      siteUuid: UuidValue.fromString(siteId),
      tenantId: tenantId,
      tenantUuid: UuidValue.fromString(tenantId),
      name: map['name']?.toString() ?? 'Website',
      slug: map['slug']?.toString() ?? '',
      allSettings: allSettings,
      publishedSnapshot: publishedSnapshot,
      primaryDomain: map['primary_domain']?.toString(),
    );
  }

  static final RegExp _authMediaPathRegex = RegExp(
    r'/api/v1/media/([0-9a-fA-F-]{36})/file',
  );

  static String _rewritePublicMediaUrl(String input) {
    if (input.isEmpty) return input;
    return input.replaceAllMapped(
      _authMediaPathRegex,
      (m) => '/api/v1/public/media/${m.group(1)}',
    );
  }

  static Map<String, dynamic> _rewriteDocumentMediaUrls(
    Map<String, dynamic> doc,
  ) {
    final cloned = <String, dynamic>{};
    for (final entry in doc.entries) {
      cloned[entry.key] = _rewriteValue(entry.value);
    }
    return cloned;
  }

  static Object? _rewriteValue(Object? value) {
    if (value is String) return _rewritePublicMediaUrl(value);
    if (value is List) return value.map(_rewriteValue).toList();
    if (value is Map) {
      return <String, dynamic>{
        for (final e in value.entries)
          e.key.toString(): _rewriteValue(e.value),
      };
    }
    return value;
  }
}
