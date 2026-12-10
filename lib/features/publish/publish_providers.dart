import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';
import '../studio/editor_provider.dart';
import '../studio/studio_data_provider.dart';
import 'publish_models.dart';

final pageVersionsProvider =
    FutureProvider.family<List<PageVersionRecord>, String>((
      ref,
      pageId,
    ) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>('/pages/$pageId/versions');
      final raw = response.data?['versions'] as List<dynamic>? ?? const [];
      return raw
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (item) => PageVersionRecord.fromJson(
              Map<String, dynamic>.from(item),
            ),
          )
          .toList();
    });

final pageMetaProvider = FutureProvider.family<PageMetaModel, String>((
  ref,
  pageId,
) async {
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>('/pages/$pageId/meta');
  final raw = response.data?['page'];
  if (raw is! Map) {
    throw const FormatException('Không đọc được thông tin SEO trang.');
  }
  return PageMetaModel.fromJson(Map<String, dynamic>.from(raw));
});

final sitePreflightProvider =
    FutureProvider.family<PreflightReportModel, String>((ref, siteId) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>('/sites/$siteId/preflight');
      final raw = response.data?['preflight'];
      if (raw is! Map) {
        throw const FormatException('Không đọc được kết quả Pre-flight.');
      }
      return PreflightReportModel.fromJson(Map<String, dynamic>.from(raw));
    });

final sitePublishHistoryProvider =
    FutureProvider.family<List<PublishHistoryRecord>, String>((
      ref,
      siteId,
    ) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>('/sites/$siteId/publish');
      final raw = response.data?['histories'] as List<dynamic>? ?? const [];
      return raw
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (item) => PublishHistoryRecord.fromJson(
              Map<String, dynamic>.from(item),
            ),
          )
          .toList();
    });

final siteDomainsProvider =
    FutureProvider.family<SiteDomainsConfigModel, String>((ref, siteId) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>('/sites/$siteId/domains');
      final data = response.data ?? const <String, dynamic>{};
      return SiteDomainsConfigModel.fromJson(data);
    });

final publishActionsProvider = Provider<PublishActionsController>(
  PublishActionsController.new,
);

class PublishActionsController {
  const PublishActionsController(this._ref);

  final Ref _ref;

  Future<PageVersionRecord> createNamedVersion({
    required String pageId,
    required String name,
    String note = '',
  }) async {
    final raw = await _ref
        .read(pageEditorProvider(pageId).notifier)
        .createNamedVersion(name: name, note: note);
    _ref.invalidate(pageVersionsProvider(pageId));
    return PageVersionRecord.fromJson(raw);
  }

  Future<void> restoreVersion({
    required String pageId,
    required String versionId,
  }) async {
    await _ref
        .read(pageEditorProvider(pageId).notifier)
        .restoreVersion(versionId);
    _ref
      ..invalidate(pageVersionsProvider(pageId))
      ..invalidate(pageMetaProvider(pageId));
  }

  Future<PageMetaModel> updatePageMeta({
    required String pageId,
    required String siteId,
    required String title,
    required String slug,
    required bool isHome,
    required String seoTitle,
    required String seoDescription,
    String canonicalUrl = '',
    String ogImage = '',
    String keywords = '',
    bool noIndex = false,
  }) async {
    final response = await _ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/pages/$pageId/meta',
          data: <String, dynamic>{
            'title': title.trim(),
            'slug': slug.trim().toLowerCase(),
            'isHome': isHome,
            'seo': <String, dynamic>{
              'title': seoTitle.trim(),
              'description': seoDescription.trim(),
              'canonicalUrl': canonicalUrl.trim(),
              'ogImage': ogImage.trim(),
              'keywords': keywords.trim(),
              'noIndex': noIndex,
            },
          },
        );
    final raw = response.data?['page'];
    final updated = raw is Map
        ? PageMetaModel.fromJson(Map<String, dynamic>.from(raw))
        : throw const FormatException('Cập nhật SEO không hợp lệ.');

    _ref
      ..invalidate(pageMetaProvider(pageId))
      ..invalidate(sitePagesProvider(siteId))
      ..invalidate(sitePreflightProvider(siteId));

    if (_ref.exists(pageEditorProvider(pageId))) {
      await _ref.read(pageEditorProvider(pageId).notifier).reloadFromServer();
    }
    return updated;
  }

  Future<PublishResultModel> publishSite({
    required String siteId,
    String releaseNote = '',
    String? activeEditorPageId,
  }) async {
    if (activeEditorPageId != null &&
        _ref.exists(pageEditorProvider(activeEditorPageId))) {
      await _ref
          .read(pageEditorProvider(activeEditorPageId).notifier)
          .saveNow();
    }

    final response = await _ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/sites/$siteId/publish',
          data: <String, dynamic>{'releaseNote': releaseNote.trim()},
        );
    final result = PublishResultModel.fromJson(
      response.data ?? const <String, dynamic>{},
    );

    _ref
      ..invalidate(sitesProvider)
      ..invalidate(sitePagesProvider(siteId))
      ..invalidate(sitePreflightProvider(siteId))
      ..invalidate(sitePublishHistoryProvider(siteId))
      ..invalidate(siteDomainsProvider(siteId));
    if (activeEditorPageId != null) {
      _ref.invalidate(pageVersionsProvider(activeEditorPageId));
    }
    return result;
  }

  Future<SiteDomainsConfigModel> updateSubdomainSlug({
    required String siteId,
    required String subdomainSlug,
  }) async {
    final response = await _ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/sites/$siteId/domains',
          data: <String, dynamic>{
            'subdomainSlug': subdomainSlug.trim().toLowerCase(),
          },
        );
    final updated = SiteDomainsConfigModel.fromJson(
      response.data ?? const <String, dynamic>{},
    );
    _ref
      ..invalidate(siteDomainsProvider(siteId))
      ..invalidate(sitesProvider)
      ..invalidate(sitePreflightProvider(siteId));
    return updated;
  }

  Future<SiteDomainsConfigModel> addCustomDomain({
    required String siteId,
    required String hostname,
    bool isPrimary = false,
  }) async {
    final response = await _ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/sites/$siteId/domains',
          data: <String, dynamic>{
            'hostname': hostname.trim().toLowerCase(),
            'isPrimary': isPrimary,
          },
        );
    final updated = SiteDomainsConfigModel.fromJson(
      response.data ?? const <String, dynamic>{},
    );
    _ref
      ..invalidate(siteDomainsProvider(siteId))
      ..invalidate(sitesProvider);
    return updated;
  }

  Future<Map<String, dynamic>> verifyDomainDns({
    required String siteId,
    required String domainId,
    bool forceVerify = false,
  }) async {
    final response = await _ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/sites/$siteId/domains/$domainId',
          data: <String, dynamic>{
            'action': 'verify',
            'forceVerify': forceVerify,
          },
        );
    _ref
      ..invalidate(siteDomainsProvider(siteId))
      ..invalidate(sitesProvider);
    return response.data ?? const <String, dynamic>{};
  }

  Future<void> setPrimaryDomain({
    required String siteId,
    required String domainId,
  }) async {
    await _ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/sites/$siteId/domains/$domainId',
          data: const <String, dynamic>{'action': 'set_primary'},
        );
    _ref
      ..invalidate(siteDomainsProvider(siteId))
      ..invalidate(sitesProvider);
  }

  Future<void> toggleDomainStatus({
    required String siteId,
    required String domainId,
  }) async {
    await _ref
        .read(apiClientProvider)
        .dio
        .put<Map<String, dynamic>>(
          '/sites/$siteId/domains/$domainId',
          data: const <String, dynamic>{'action': 'toggle_status'},
        );
    _ref
      ..invalidate(siteDomainsProvider(siteId))
      ..invalidate(sitesProvider);
  }

  Future<void> deleteDomain({
    required String siteId,
    required String domainId,
  }) async {
    await _ref
        .read(apiClientProvider)
        .dio
        .delete<Map<String, dynamic>>('/sites/$siteId/domains/$domainId');
    _ref
      ..invalidate(siteDomainsProvider(siteId))
      ..invalidate(sitesProvider);
  }
}
