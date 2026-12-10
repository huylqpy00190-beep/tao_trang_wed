import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';

final sitesProvider = FutureProvider<List<Map<String, dynamic>>>((ref) async {
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>('/sites');
  return (response.data?['sites'] as List<dynamic>? ?? const [])
      .map((site) => Map<String, dynamic>.from(site as Map))
      .toList();
});

final sitePagesProvider =
    FutureProvider.family<List<Map<String, dynamic>>, String>((
      ref,
      siteId,
    ) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>('/sites/$siteId/pages');
      return (response.data?['pages'] as List<dynamic>? ?? const [])
          .map((page) => Map<String, dynamic>.from(page as Map))
          .toList();
    });

class StudioDataController {
  const StudioDataController(this.ref);
  final Ref ref;

  Future<String> createSite(String name, String slug) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/sites',
          data: {'name': name, 'slug': slug},
        );
    ref.invalidate(sitesProvider);
    final id = response.data?['id'];
    final pageId = response.data?['homePageId'];
    if (id is! String || pageId is! String) {
      throw const FormatException(
        'API did not return the new site and page IDs.',
      );
    }
    return pageId;
  }

  Future<String> createPage(
    String siteId,
    String title,
    String slug, {
    required String pageType,
  }) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .post<Map<String, dynamic>>(
          '/sites/$siteId/pages',
          data: {'title': title, 'slug': slug, 'pageType': pageType},
        );
    ref.invalidate(sitePagesProvider(siteId));
    final page = response.data?['page'];
    final id = page is Map ? page['id'] : null;
    if (id is! String) {
      throw const FormatException('API did not return the new page ID.');
    }
    return id;
  }
}

final studioDataControllerProvider = Provider<StudioDataController>(
  (ref) => StudioDataController(ref),
);
