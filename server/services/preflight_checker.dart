import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import 'media_storage.dart';
import 'site_resolver.dart';

class PreflightCheckItem {
  const PreflightCheckItem({
    required this.id,
    required this.category,
    required this.title,
    required this.severity,
    required this.message,
    this.pageId,
    this.pageTitle,
  });

  final String id;
  final String category;
  final String title;
  final String severity; // 'passed' | 'warning' | 'error'
  final String message;
  final String? pageId;
  final String? pageTitle;

  Map<String, dynamic> toJson() => <String, dynamic>{
        'id': id,
        'category': category,
        'title': title,
        'severity': severity,
        'message': message,
        if (pageId != null) 'pageId': pageId,
        if (pageTitle != null) 'pageTitle': pageTitle,
      };
}

class PreflightReport {
  const PreflightReport({
    required this.siteId,
    required this.siteName,
    required this.siteSlug,
    required this.siteStatus,
    required this.pageCount,
    required this.checks,
    this.homePageId,
    this.lastPublishedAt,
  });

  final String siteId;
  final String siteName;
  final String siteSlug;
  final String siteStatus;
  final int pageCount;
  final String? homePageId;
  final String? lastPublishedAt;
  final List<PreflightCheckItem> checks;

  int get errorCount => checks.where((c) => c.severity == 'error').length;
  int get warningCount => checks.where((c) => c.severity == 'warning').length;
  int get passedCount => checks.where((c) => c.severity == 'passed').length;
  bool get readyToPublish => errorCount == 0;

  Map<String, dynamic> toJson() => <String, dynamic>{
        'siteId': siteId,
        'siteName': siteName,
        'siteSlug': siteSlug,
        'siteStatus': siteStatus,
        'pageCount': pageCount,
        if (homePageId != null) 'homePageId': homePageId,
        if (lastPublishedAt != null) 'lastPublishedAt': lastPublishedAt,
        'readyToPublish': readyToPublish,
        'errorCount': errorCount,
        'warningCount': warningCount,
        'passedCount': passedCount,
        'checks': checks.map((c) => c.toJson()).toList(),
      };
}

abstract final class PreflightChecker {
  static final RegExp _slugRegex = RegExp(r'^[a-z0-9]+(?:-[a-z0-9]+)*$');
  static final RegExp _uuidRegex = RegExp(
    r'^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
  );
  static final RegExp _mediaUrlUuidRegex = RegExp(
    r'/media/([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})(?:/file)?',
  );

  static const Set<String> _mediaIdPropKeys = <String>{
    'imageId',
    'mediaId',
    'logoMediaId',
    'backgroundMediaId',
    'avatarMediaId',
    'bannerMediaId',
    'thumbnailMediaId',
  };

  static const Set<String> _imageUrlPropKeys = <String>{
    'imageUrl',
    'backgroundImageUrl',
    'logoUrl',
    'avatarUrl',
    'ogImage',
    'thumbnailUrl',
  };

  static Future<PreflightReport?> inspectSite(
    Session db, {
    required UuidValue tenant,
    required UuidValue site,
  }) async {
    final siteRows = await db.execute(
      Sql.named('''
        SELECT id::text, name, slug, status, settings
        FROM sites
        WHERE id = @site AND tenant_id = @tenant AND status <> 'archived'
        LIMIT 1
      '''),
      parameters: {'site': site, 'tenant': tenant},
    );
    if (siteRows.isEmpty) return null;

    final siteMap = siteRows.first.toColumnMap();
    final siteId = siteMap['id']?.toString() ?? '';
    final siteName = siteMap['name']?.toString() ?? 'Website';
    final siteSlug = siteMap['slug']?.toString() ?? '';
    final siteStatus = siteMap['status']?.toString() ?? 'draft';
    final siteSettings = SiteResolver.decodeMap(siteMap['settings']);
    final publishedSnapshot =
        SiteResolver.decodeMap(siteSettings['publishedSnapshot']);
    final lastPublishedAt = publishedSnapshot['publishedAt']?.toString();

    final pageRows = await db.execute(
      Sql.named('''
        SELECT
          p.id::text AS id,
          p.title,
          p.slug,
          p.status,
          p.is_home,
          p.seo,
          (
            SELECT pv.document
            FROM page_versions pv
            WHERE pv.tenant_id = p.tenant_id
              AND pv.page_id = p.id
              AND pv.state = 'draft'
            ORDER BY pv.version_number DESC
            LIMIT 1
          ) AS draft_document
        FROM pages p
        WHERE p.tenant_id = @tenant
          AND p.site_id = @site
          AND p.status <> 'archived'
        ORDER BY p.is_home DESC, p.sort_order ASC, p.created_at ASC
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );

    final checks = <PreflightCheckItem>[];
    String? homePageId;

    // 1. Check Home Page
    final homeRows = pageRows
        .map((r) => r.toColumnMap())
        .where((m) => m['is_home'] == true)
        .toList();
    if (pageRows.isEmpty) {
      checks.add(
        const PreflightCheckItem(
          id: 'home_missing_pages',
          category: 'home_page',
          title: 'Trang chủ (Home Page)',
          severity: 'error',
          message: 'Website chưa có bất kỳ trang nào để xuất bản.',
        ),
      );
    } else if (homeRows.isEmpty) {
      checks.add(
        const PreflightCheckItem(
          id: 'home_not_set',
          category: 'home_page',
          title: 'Trang chủ (Home Page)',
          severity: 'error',
          message:
              'Chưa chỉ định Trang chủ (is_home). Hãy chọn một trang làm Trang chủ trong Cài đặt SEO trang.',
        ),
      );
    } else {
      final home = homeRows.first;
      homePageId = home['id']?.toString();
      final homeTitle = home['title']?.toString() ?? 'Home';
      final draftDoc = SiteResolver.decodeMap(home['draft_document']);
      final blockCount = _countVisibleBlocks(draftDoc);
      if (draftDoc.isEmpty) {
        checks.add(
          PreflightCheckItem(
            id: 'home_missing_draft',
            category: 'home_page',
            title: 'Trang chủ: $homeTitle',
            severity: 'error',
            message: 'Trang chủ chưa có bản thảo (draft) hợp lệ.',
            pageId: homePageId,
            pageTitle: homeTitle,
          ),
        );
      } else if (blockCount == 0) {
        checks.add(
          PreflightCheckItem(
            id: 'home_empty_blocks',
            category: 'home_page',
            title: 'Trang chủ: $homeTitle',
            severity: 'warning',
            message:
                'Trang chủ hiện chưa có block hiển thị nào. Bạn vẫn có thể publish nhưng trang sẽ trống.',
            pageId: homePageId,
            pageTitle: homeTitle,
          ),
        );
      } else {
        checks.add(
          PreflightCheckItem(
            id: 'home_ready',
            category: 'home_page',
            title: 'Trang chủ: $homeTitle',
            severity: 'passed',
            message:
                'Trang chủ hợp lệ với $blockCount block nội dung sẵn sàng xuất bản.',
            pageId: homePageId,
            pageTitle: homeTitle,
          ),
        );
      }
    }

    // 2. Check Site & Page Slugs
    if (siteSlug.isEmpty || !_slugRegex.hasMatch(siteSlug)) {
      checks.add(
        PreflightCheckItem(
          id: 'site_slug_invalid',
          category: 'slug_check',
          title: 'Subdomain / Slug Website',
          severity: 'error',
          message:
              'Slug website "$siteSlug" không hợp lệ (chỉ dùng a-z, 0-9 và dấu gạch ngang).',
        ),
      );
    } else {
      final slugCollision = await db.execute(
        Sql.named('''
          SELECT 1 FROM sites
          WHERE lower(slug) = @slug
            AND id <> @site
            AND status = 'published'
          LIMIT 1
        '''),
        parameters: {'slug': siteSlug.toLowerCase(), 'site': site},
      );
      if (slugCollision.isNotEmpty) {
        checks.add(
          PreflightCheckItem(
            id: 'site_slug_conflict',
            category: 'slug_check',
            title: 'Subdomain / Slug Website',
            severity: 'error',
            message:
                'Subdomain "$siteSlug" đang được sử dụng bởi một website đã xuất bản khác. Vui lòng đổi Subdomain trong mục Tên miền trước khi Publish.',
          ),
        );
      } else {
        checks.add(
          PreflightCheckItem(
            id: 'site_slug_valid',
            category: 'slug_check',
            title: 'Subdomain / Slug Website',
            severity: 'passed',
            message: 'Định danh website "$siteSlug" hợp lệ cho URL công khai.',
          ),
        );
      }
    }

    final seenSlugs = <String, String>{};
    var invalidPageSlugs = 0;
    for (final row in pageRows) {
      final map = row.toColumnMap();
      final pageId = map['id']?.toString() ?? '';
      final pageTitle = map['title']?.toString() ?? 'Trang';
      final isHome = map['is_home'] == true;
      final slug = map['slug']?.toString().trim() ?? '';

      if (isHome && slug.isEmpty) {
        continue;
      }
      if (slug.isEmpty || !_slugRegex.hasMatch(slug)) {
        invalidPageSlugs++;
        checks.add(
          PreflightCheckItem(
            id: 'page_slug_invalid_$pageId',
            category: 'slug_check',
            title: 'Đường dẫn trang "$pageTitle"',
            severity: 'error',
            message: slug.isEmpty
                ? 'Trang phụ "$pageTitle" chưa có đường dẫn (slug).'
                : 'Slug "$slug" của trang "$pageTitle" chứa ký tự không hợp lệ.',
            pageId: pageId,
            pageTitle: pageTitle,
          ),
        );
        continue;
      }
      final existingTitle = seenSlugs[slug];
      if (existingTitle != null) {
        invalidPageSlugs++;
        checks.add(
          PreflightCheckItem(
            id: 'page_slug_dup_$pageId',
            category: 'slug_check',
            title: 'Trùng đường dẫn "/$slug"',
            severity: 'error',
            message:
                'Trang "$pageTitle" bị trùng slug "/$slug" với trang "$existingTitle".',
            pageId: pageId,
            pageTitle: pageTitle,
          ),
        );
      } else {
        seenSlugs[slug] = pageTitle;
      }
    }
    if (pageRows.isNotEmpty && invalidPageSlugs == 0) {
      checks.add(
        PreflightCheckItem(
          id: 'page_slugs_passed',
          category: 'slug_check',
          title: 'Đường dẫn (Slug) các trang',
          severity: 'passed',
          message:
              'Tất cả ${pageRows.length} trang đều có đường dẫn URL hợp lệ và không trùng lặp.',
        ),
      );
    }

    // 3. Check SEO Title & Description + collect Media / Image references
    final referencedMediaUuids = <String, List<String>>{};
    final malformedImageUrls = <({String pageId, String pageTitle, String url})>[];
    var seoReadyPages = 0;

    for (final row in pageRows) {
      final map = row.toColumnMap();
      final pageId = map['id']?.toString() ?? '';
      final pageTitle = map['title']?.toString() ?? 'Trang';
      final pageSeo = SiteResolver.decodeMap(map['seo']);
      final draftDoc = SiteResolver.decodeMap(map['draft_document']);
      final docSeo = SiteResolver.decodeMap(draftDoc['seo']);
      final mergedSeo = <String, dynamic>{...docSeo, ...pageSeo};

      final seoTitle = (mergedSeo['title']?.toString().trim() ?? '');
      final seoDesc = (mergedSeo['description']?.toString().trim() ?? '');

      if (seoTitle.isEmpty || seoDesc.isEmpty) {
        final missingParts = <String>[
          if (seoTitle.isEmpty) 'SEO Title',
          if (seoDesc.isEmpty) 'SEO Description',
        ].join(' và ');
        checks.add(
          PreflightCheckItem(
            id: 'seo_missing_$pageId',
            category: 'seo_check',
            title: 'SEO trang "$pageTitle"',
            severity: 'warning',
            message:
                'Trang "$pageTitle" chưa cấu hình $missingParts. Nên bổ sung để tối ưu Google & chia sẻ mạng xã hội.',
            pageId: pageId,
            pageTitle: pageTitle,
          ),
        );
      } else if (seoDesc.length < 20) {
        checks.add(
          PreflightCheckItem(
            id: 'seo_short_desc_$pageId',
            category: 'seo_check',
            title: 'SEO trang "$pageTitle"',
            severity: 'warning',
            message:
                'SEO Description của trang "$pageTitle" quá ngắn (${seoDesc.length} ký tự, khuyến nghị 50–160 ký tự).',
            pageId: pageId,
            pageTitle: pageTitle,
          ),
        );
      } else {
        seoReadyPages++;
      }

      // Inspect SEO ogImage
      final ogImage = mergedSeo['ogImage']?.toString().trim() ?? '';
      if (ogImage.isNotEmpty) {
        _collectImageRef(
          rawValue: ogImage,
          keyHint: 'ogImage',
          pageId: pageId,
          pageTitle: pageTitle,
          mediaMap: referencedMediaUuids,
          malformedUrls: malformedImageUrls,
        );
      }

      // Inspect draft sections & blocks
      _scanNodeForImages(
        node: draftDoc['sections'],
        pageId: pageId,
        pageTitle: pageTitle,
        mediaMap: referencedMediaUuids,
        malformedUrls: malformedImageUrls,
      );
    }

    if (pageRows.isNotEmpty && seoReadyPages == pageRows.length) {
      checks.add(
        PreflightCheckItem(
          id: 'seo_all_passed',
          category: 'seo_check',
          title: 'Chuẩn SEO Title & Description',
          severity: 'passed',
          message:
              'Tất cả $seoReadyPages/${pageRows.length} trang đã có đầy đủ SEO Title & Description đạt chuẩn.',
        ),
      );
    }

    // Also inspect active product images for this site so shop cards have no broken media
    final productRows = await db.execute(
      Sql.named('''
        SELECT name, metadata
        FROM products
        WHERE tenant_id = @tenant AND site_id = @site AND status = 'active'
      '''),
      parameters: {'tenant': tenant, 'site': site},
    );
    for (final prod in productRows) {
      final pMap = prod.toColumnMap();
      final pName = pMap['name']?.toString() ?? 'Sản phẩm';
      final meta = SiteResolver.decodeMap(pMap['metadata']);
      _scanNodeForImages(
        node: meta,
        pageId: homePageId ?? '',
        pageTitle: 'Sản phẩm: $pName',
        mediaMap: referencedMediaUuids,
        malformedUrls: malformedImageUrls,
      );
    }

    // 4. Verify Media Assets in DB & on disk
    var brokenAssetCount = 0;
    if (referencedMediaUuids.isNotEmpty) {
      final storage = MediaStorage.fromEnvironment();
      for (final entry in referencedMediaUuids.entries) {
        final mediaUuidStr = entry.key;
        final locations = entry.value.toSet().join(', ');
        final mediaUuid = SiteResolver.tryUuid(mediaUuidStr);
        if (mediaUuid == null) continue;

        final mediaRows = await db.execute(
          Sql.named('''
            SELECT status, object_key
            FROM media_assets
            WHERE id = @id AND tenant_id = @tenant
            LIMIT 1
          '''),
          parameters: {'id': mediaUuid, 'tenant': tenant},
        );

        if (mediaRows.isEmpty) {
          brokenAssetCount++;
          checks.add(
            PreflightCheckItem(
              id: 'media_missing_$mediaUuidStr',
              category: 'broken_images',
              title: 'Ảnh/Media không tồn tại',
              severity: 'error',
              message:
                  'Tệp media ($mediaUuidStr) được gắn tại [$locations] đã bị xóa hoặc không tồn tại.',
            ),
          );
          continue;
        }

        final mCol = mediaRows.first.toColumnMap();
        final mStatus = mCol['status']?.toString() ?? '';
        final objectKey = mCol['object_key']?.toString() ?? '';
        if (mStatus != 'ready' || objectKey.isEmpty) {
          brokenAssetCount++;
          checks.add(
            PreflightCheckItem(
              id: 'media_unready_$mediaUuidStr',
              category: 'broken_images',
              title: 'Ảnh/Media chưa sẵn sàng',
              severity: 'error',
              message:
                  'Tệp media ($mediaUuidStr) tại [$locations] có trạng thái "$mStatus".',
            ),
          );
          continue;
        }

        try {
          final bytes = await storage.get(objectKey);
          if (bytes.isEmpty) {
            brokenAssetCount++;
            checks.add(
              PreflightCheckItem(
                id: 'media_empty_$mediaUuidStr',
                category: 'broken_images',
                title: 'Tệp ảnh rỗng (0 byte)',
                severity: 'error',
                message:
                    'Tệp media ($mediaUuidStr) tại [$locations] bị hỏng (0 byte).',
              ),
            );
          }
        } on Object {
          brokenAssetCount++;
          checks.add(
            PreflightCheckItem(
              id: 'media_file_missing_$mediaUuidStr',
              category: 'broken_images',
              title: 'Mất file ảnh gốc trên ổ đĩa',
              severity: 'error',
              message:
                  'Không đọc được file vật lý của media ($mediaUuidStr) tại [$locations].',
            ),
          );
        }
      }
    }

    for (var i = 0; i < malformedImageUrls.length; i++) {
      final item = malformedImageUrls[i];
      checks.add(
        PreflightCheckItem(
          id: 'img_url_malformed_$i',
          category: 'broken_images',
          title: 'URL hình ảnh không hợp lệ',
          severity: 'warning',
          message:
              'Đường dẫn ảnh "${item.url}" tại "${item.pageTitle}" không đúng định dạng http/https hoặc đường dẫn tương đối.',
          pageId: item.pageId.isEmpty ? null : item.pageId,
          pageTitle: item.pageTitle,
        ),
      );
    }

    if (brokenAssetCount == 0 && malformedImageUrls.isEmpty) {
      final checkedTotal = referencedMediaUuids.length;
      checks.add(
        PreflightCheckItem(
          id: 'images_all_healthy',
          category: 'broken_images',
          title: 'Kiểm tra hình ảnh & Media',
          severity: 'passed',
          message: checkedTotal == 0
              ? 'Không phát hiện liên kết hình ảnh lỗi trên toàn bộ trang.'
              : 'Đã xác minh $checkedTotal tệp media hợp lệ và toàn vẹn.',
        ),
      );
    }

    return PreflightReport(
      siteId: siteId,
      siteName: siteName,
      siteSlug: siteSlug,
      siteStatus: siteStatus,
      pageCount: pageRows.length,
      homePageId: homePageId,
      lastPublishedAt: lastPublishedAt,
      checks: checks,
    );
  }

  static int _countVisibleBlocks(Map<String, dynamic> doc) {
    final sections = doc['sections'];
    if (sections is! List) return 0;
    var total = 0;
    for (final sec in sections) {
      if (sec is! Map) continue;
      if (sec['visible'] == false) continue;
      final blocks = sec['blocks'];
      if (blocks is! List) continue;
      for (final blk in blocks) {
        if (blk is Map && blk['visible'] != false) {
          total++;
        }
      }
    }
    return total;
  }

  static void _scanNodeForImages({
    required Object? node,
    required String pageId,
    required String pageTitle,
    required Map<String, List<String>> mediaMap,
    required List<({String pageId, String pageTitle, String url})> malformedUrls,
  }) {
    if (node is List) {
      for (final item in node) {
        _scanNodeForImages(
          node: item,
          pageId: pageId,
          pageTitle: pageTitle,
          mediaMap: mediaMap,
          malformedUrls: malformedUrls,
        );
      }
      return;
    }
    if (node is Map) {
      for (final entry in node.entries) {
        final key = entry.key.toString();
        final val = entry.value;
        if (val is String && val.trim().isNotEmpty) {
          _collectImageRef(
            rawValue: val.trim(),
            keyHint: key,
            pageId: pageId,
            pageTitle: pageTitle,
            mediaMap: mediaMap,
            malformedUrls: malformedUrls,
          );
        } else if (val is Map || val is List) {
          _scanNodeForImages(
            node: val,
            pageId: pageId,
            pageTitle: pageTitle,
            mediaMap: mediaMap,
            malformedUrls: malformedUrls,
          );
        }
      }
    }
  }

  static void _collectImageRef({
    required String rawValue,
    required String keyHint,
    required String pageId,
    required String pageTitle,
    required Map<String, List<String>> mediaMap,
    required List<({String pageId, String pageTitle, String url})> malformedUrls,
  }) {
    final match = _mediaUrlUuidRegex.firstMatch(rawValue);
    if (match != null) {
      final uuid = match.group(1)!.toLowerCase();
      mediaMap.putIfAbsent(uuid, () => <String>[]).add(pageTitle);
      return;
    }

    if (_mediaIdPropKeys.contains(keyHint)) {
      if (_uuidRegex.hasMatch(rawValue)) {
        mediaMap
            .putIfAbsent(rawValue.toLowerCase(), () => <String>[])
            .add(pageTitle);
      } else {
        malformedUrls.add(
          (pageId: pageId, pageTitle: pageTitle, url: rawValue),
        );
      }
      return;
    }

    if (_imageUrlPropKeys.contains(keyHint)) {
      if (_uuidRegex.hasMatch(rawValue)) {
        mediaMap
            .putIfAbsent(rawValue.toLowerCase(), () => <String>[])
            .add(pageTitle);
        return;
      }
      if (rawValue.startsWith('/') ||
          rawValue.startsWith('data:image/') ||
          rawValue.startsWith('assets/')) {
        return;
      }
      final uri = Uri.tryParse(rawValue);
      if (uri == null ||
          !(uri.scheme == 'http' || uri.scheme == 'https') ||
          uri.host.isEmpty) {
        malformedUrls.add(
          (pageId: pageId, pageTitle: pageTitle, url: rawValue),
        );
      }
    }
  }
}
