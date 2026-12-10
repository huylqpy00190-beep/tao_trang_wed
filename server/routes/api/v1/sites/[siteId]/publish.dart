import 'dart:convert';
import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/preflight_checker.dart';
import '../../../../../services/site_resolver.dart';
import '../../../../../services/template_seeds.dart';

Future<Response> onRequest(RequestContext context, String siteId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  final claims = authClaims(context)!;
  final tenantId = claims['tid'] as String;
  final userId = claims['sub'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final site = SiteResolver.tryUuid(siteId);
  if (site == null) {
    return errorResponse('invalid_input', 'siteId không hợp lệ.', 400);
  }
  final db = context.read<Connection>();
  final baseDomain =
      Platform.environment['PUBLIC_BASE_DOMAIN'] ?? 'studiosandbox.site';

  if (context.request.method == HttpMethod.get) {
    final rows = await db.execute(
      Sql.named('''
        SELECT
          ph.id::text AS id,
          ph.page_id::text AS page_id,
          ph.version_id::text AS version_id,
          ph.status,
          ph.message,
          ph.created_at,
          u.display_name AS actor_name,
          u.email AS actor_email,
          pv.version_number
        FROM publish_histories ph
        LEFT JOIN users u ON u.id = ph.actor_user_id
        LEFT JOIN page_versions pv
          ON pv.id = ph.version_id
         AND pv.tenant_id = ph.tenant_id
        WHERE ph.tenant_id = @tenant AND ph.site_id = @site
        ORDER BY ph.created_at DESC
        LIMIT 30
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );

    final histories = rows.map((row) {
      final map = row.toColumnMap();
      return <String, dynamic>{
        'id': map['id']?.toString() ?? '',
        'pageId': map['page_id']?.toString(),
        'versionId': map['version_id']?.toString(),
        'versionNumber': (map['version_number'] as num?)?.toInt(),
        'status': map['status']?.toString() ?? 'succeeded',
        'message': map['message']?.toString() ?? '',
        'actorName': map['actor_name']?.toString() ??
            map['actor_email']?.toString() ??
            'Hệ thống',
        'createdAt': SiteResolver.isoOrNull(map['created_at']),
      };
    }).toList();

    return jsonResponse({'histories': histories});
  }

  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'GET or POST required', 405);
  }
  if (!hasPermission(context, 'content.publish')) {
    return errorResponse(
      'forbidden',
      'Quyền content.publish là bắt buộc để xuất bản website.',
      403,
    );
  }

  final body = await readJson(context);
  final releaseNote = stringValue(body?['releaseNote']) ?? '';

  final report = await PreflightChecker.inspectSite(
    db,
    tenant: tenant,
    site: site,
  );
  if (report == null) {
    return errorResponse('not_found', 'Không tìm thấy website.', 404);
  }

  if (!report.readyToPublish) {
    await db.execute(
      Sql.named('''
        INSERT INTO publish_histories(tenant_id, site_id, actor_user_id, status, message)
        VALUES (@tenant, @site, @actor, 'failed', @msg)
      '''),
      parameters: {
        'tenant': tenant,
        'site': site,
        'actor': UuidValue.fromString(userId),
        'msg':
            'Pre-flight thất bại với ${report.errorCount} lỗi nghiêm trọng.',
      },
    );
    return jsonResponse(
      {
        'error': {
          'code': 'preflight_failed',
          'message':
              'Không thể xuất bản vì còn ${report.errorCount} lỗi cần khắc phục trong bước kiểm tra Pre-flight.',
        },
        'preflight': report.toJson(),
      },
      statusCode: 422,
    );
  }

  final publishedAtIso = DateTime.now().toUtc().toIso8601String();
  final actorUuid = UuidValue.fromString(userId);

  final publishResult = await db.runTx((tx) async {
    final siteRows = await tx.execute(
      Sql.named('''
        SELECT name, slug, settings
        FROM sites
        WHERE id = @site AND tenant_id = @tenant
        FOR UPDATE
      '''),
      parameters: {'site': site, 'tenant': tenant},
    );
    final siteMap = siteRows.first.toColumnMap();
    final siteName = siteMap['name']?.toString() ?? 'Website';
    final siteSlug = siteMap['slug']?.toString() ?? '';
    final currentSettings = SiteResolver.decodeMap(siteMap['settings']);

    // Load active navigation menu items
    final menuRows = await tx.execute(
      Sql.named('''
        SELECT items
        FROM navigation_menus
        WHERE tenant_id = @tenant AND site_id = @site AND status = 'active'
        ORDER BY created_at DESC
        LIMIT 1
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );
    final menuItems = menuRows.isNotEmpty
        ? SiteResolver.decodeMapList(menuRows.first.toColumnMap()['items'])
        : TemplateSeeds.defaultNavigationItems(homePageId: report.homePageId);

    // Load all non-archived pages
    final pageRows = await tx.execute(
      Sql.named('''
        SELECT id::text AS id, title, slug, is_home, sort_order, seo
        FROM pages
        WHERE tenant_id = @tenant AND site_id = @site AND status <> 'archived'
        ORDER BY is_home DESC, sort_order ASC, created_at ASC
        FOR UPDATE
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );

    // Archive any previously published snapshots so only the new snapshot has state = 'published'
    await tx.execute(
      Sql.named('''
        UPDATE page_versions
        SET state = 'archived'
        WHERE tenant_id = @tenant AND site_id = @site AND state = 'published'
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );

    UuidValue? homePublishedVersionUuid;
    UuidValue? homePageUuid;
    int? homePublishedVersionNumber;
    final snapshotPagesIndex = <Map<String, dynamic>>[];

    for (final pageRow in pageRows) {
      final pMap = pageRow.toColumnMap();
      final pageIdStr = pMap['id']?.toString() ?? '';
      final pageUuid = UuidValue.fromString(pageIdStr);
      final pageTitle = pMap['title']?.toString() ?? 'Trang';
      final pageSlug = pMap['slug']?.toString() ?? '';
      final isHome = pMap['is_home'] == true;
      final sortOrder = (pMap['sort_order'] as num?)?.toInt() ?? 0;
      final pageSeo = SiteResolver.decodeMap(pMap['seo']);

      final draftRows = await tx.execute(
        Sql.named('''
          SELECT schema_version, document
          FROM page_versions
          WHERE tenant_id = @tenant AND page_id = @page AND state = 'draft'
          ORDER BY version_number DESC
          LIMIT 1
        '''),
        parameters: {'tenant': tenant, 'page': pageUuid},
      );

      final maxRows = await tx.execute(
        Sql.named('''
          SELECT COALESCE(max(version_number), 0) AS version
          FROM page_versions
          WHERE tenant_id = @tenant AND page_id = @page
        '''),
        parameters: {'tenant': tenant, 'page': pageUuid},
      );
      final nextVersionNumber =
          ((maxRows.first.toColumnMap()['version'] as num?)?.toInt() ?? 0) + 1;

      final schemaVersion = draftRows.isNotEmpty
          ? ((draftRows.first.toColumnMap()['schema_version'] as num?)
                  ?.toInt() ??
              1)
          : 1;
      final draftDoc = draftRows.isNotEmpty
          ? SiteResolver.decodeMap(draftRows.first.toColumnMap()['document'])
          : <String, dynamic>{'sections': <Map<String, dynamic>>[]};

      final mergedSeo = <String, dynamic>{
        ...SiteResolver.decodeMap(draftDoc['seo']),
        ...pageSeo,
      };
      if ((mergedSeo['title']?.toString().trim() ?? '').isEmpty) {
        mergedSeo['title'] = isHome ? siteName : '$pageTitle | $siteName';
      }

      // Build completely detached immutable snapshot document
      final publishedDoc = <String, dynamic>{
        ...draftDoc,
        'id': pageIdStr,
        'tenantId': tenantId,
        'siteId': siteId,
        'title': pageTitle,
        'slug': pageSlug,
        'status': 'published',
        'isHome': isHome,
        'sortOrder': sortOrder,
        'seo': mergedSeo,
        '_versionMeta': <String, dynamic>{
          'versionName': releaseNote.isEmpty
              ? 'Bản xuất bản #$nextVersionNumber'
              : 'Publish: $releaseNote',
          'note': releaseNote,
          'isNamed': true,
          'publishedAt': publishedAtIso,
        },
      };

      final insertedVersion = await tx.execute(
        Sql.named('''
          INSERT INTO page_versions(
            tenant_id, site_id, page_id, version_number, state, schema_version, document, created_by
          )
          VALUES (
            @tenant, @site, @page, @version, 'published', @schemaVersion, @document::jsonb, @actor
          )
          RETURNING id::text AS id
        '''),
        parameters: {
          'tenant': tenant,
          'site': site,
          'page': pageUuid,
          'version': nextVersionNumber,
          'schemaVersion': schemaVersion,
          'document': jsonEncode(publishedDoc),
          'actor': actorUuid,
        },
      );
      final insertedIdStr =
          insertedVersion.first.toColumnMap()['id']?.toString() ?? '';

      await tx.execute(
        Sql.named('''
          UPDATE pages
          SET status = 'published', seo = @seo::jsonb, updated_at = now()
          WHERE id = @page AND tenant_id = @tenant
        '''),
        parameters: {
          'page': pageUuid,
          'tenant': tenant,
          'seo': jsonEncode(mergedSeo),
        },
      );

      if (isHome || homePublishedVersionUuid == null) {
        homePublishedVersionUuid = UuidValue.fromString(insertedIdStr);
        homePageUuid = pageUuid;
        homePublishedVersionNumber = nextVersionNumber;
      }

      snapshotPagesIndex.add(<String, dynamic>{
        'id': pageIdStr,
        'title': pageTitle,
        'slug': pageSlug,
        'isHome': isHome,
        'sortOrder': sortOrder,
        'versionId': insertedIdStr,
        'versionNumber': nextVersionNumber,
        'seo': mergedSeo,
      });
    }

    final defaults = TemplateSeeds.defaultSiteSettings(
      dark: SiteResolver.decodeMap(currentSettings['theme'])['mode'] == 'dark',
      companyName: siteName,
    );
    final publishedSnapshot = <String, dynamic>{
      'publishedAt': publishedAtIso,
      'releaseNote': releaseNote,
      'siteName': siteName,
      'siteSlug': siteSlug,
      'theme': currentSettings['theme'] ?? defaults['theme'],
      'layout': currentSettings['layout'] ?? defaults['layout'],
      'popup': currentSettings['popup'] ?? defaults['popup'],
      'footer': currentSettings['footer'] ?? defaults['footer'],
      'menuItems': menuItems,
      'pages': snapshotPagesIndex,
    };

    final updatedSettings = <String, dynamic>{
      ...currentSettings,
      'publishedSnapshot': publishedSnapshot,
    };

    await tx.execute(
      Sql.named('''
        UPDATE sites
        SET status = 'published',
            published_version_id = @publishedVersionId,
            settings = @settings::jsonb,
            updated_at = now()
        WHERE id = @site AND tenant_id = @tenant
      '''),
      parameters: {
        'publishedVersionId': homePublishedVersionUuid,
        'settings': jsonEncode(updatedSettings),
        'site': site,
        'tenant': tenant,
      },
    );

    final historyMsg = releaseNote.isEmpty
        ? 'Xuất bản thành công ${snapshotPagesIndex.length} trang.'
        : 'Xuất bản thành công (${snapshotPagesIndex.length} trang): $releaseNote';

    final historyRows = await tx.execute(
      Sql.named('''
        INSERT INTO publish_histories(
          tenant_id, site_id, page_id, version_id, actor_user_id, status, message
        )
        VALUES (
          @tenant, @site, @page, @version, @actor, 'succeeded', @msg
        )
        RETURNING id::text AS id
      '''),
      parameters: {
        'tenant': tenant,
        'site': site,
        'page': homePageUuid,
        'version': homePublishedVersionUuid,
        'actor': actorUuid,
        'msg': historyMsg,
      },
    );

    final domainRows = await tx.execute(
      Sql.named('''
        SELECT hostname
        FROM domains
        WHERE tenant_id = @tenant
          AND site_id = @site
          AND status = 'active'
          AND verification_status = 'verified'
        ORDER BY is_primary DESC, created_at ASC
        LIMIT 1
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );
    final verifiedCustomDomain = domainRows.isNotEmpty
        ? domainRows.first.toColumnMap()['hostname']?.toString()
        : null;

    return <String, dynamic>{
      'published': true,
      'publishHistoryId':
          historyRows.first.toColumnMap()['id']?.toString() ?? '',
      'siteId': siteId,
      'siteName': siteName,
      'siteSlug': siteSlug,
      'status': 'published',
      'publishedAt': publishedAtIso,
      'publishedPageCount': snapshotPagesIndex.length,
      'publishedVersionId': homePublishedVersionUuid?.toString(),
      'publishedVersionNumber': homePublishedVersionNumber,
      'publicPath': '/s/$siteSlug',
      'subdomainUrl': 'https://$siteSlug.$baseDomain',
      if (verifiedCustomDomain != null)
        'customDomainUrl': 'https://$verifiedCustomDomain',
    };
  });

  return jsonResponse(publishResult);
}
