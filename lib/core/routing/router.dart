import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../features/auth/auth_screen.dart';
import '../../features/business_modules/bookings_management_screen.dart';
import '../../features/business_modules/customers_analytics_screen.dart';
import '../../features/business_modules/shop_management_screen.dart';
import '../../features/business_modules/vouchers_screen.dart';
import '../../features/business_profile/business_profile_screen.dart';
import '../../features/media/media_screen.dart';
import '../../features/presentation/app_shell.dart';
import '../../features/presentation/loading_screen.dart';
import '../../features/public_site/public_website_screen.dart';
import '../../features/public_site/seo_dom_updater.dart';
import '../../features/studio/site_settings_screen.dart';
import '../../features/studio/studio_editor_screen.dart';
import '../../features/studio/studio_home_screen.dart';
import '../../features/studio/studio_preview_screen.dart';
import '../../features/studio/templates_gallery_screen.dart';
import '../auth/auth_provider.dart';

bool _isPublicSiteRoute(String path) =>
    path == '/s' || path.startsWith('/s/');

final routerProvider = Provider<GoRouter>((ref) {
  final refresh = _RouterRefresh();
  ref.listen(authProvider, (previous, next) => refresh.notify());
  final router = GoRouter(
    refreshListenable: refresh,
    redirect: (context, state) {
      final path = state.uri.path;

      // 1. Public website paths (/s/:siteSlug and /s/:siteSlug/:pageSlug) run without Studio auth
      if (_isPublicSiteRoute(path)) {
        return null;
      }

      // 2. Visitor opening directly on Subdomain ({slug}.domain) or Custom Domain
      final isVisitorDomain = SeoDomUpdater.isCustomOrSubdomainVisitorHost();
      final isStudioOrAuthPath =
          path.startsWith('/app') ||
          path == '/login' ||
          path == '/register';
      if (isVisitorDomain && !isStudioOrAuthPath) {
        if (path == '/loading') return '/';
        return null;
      }

      // 3. Studio / Admin authentication flow
      final auth = ref.read(authProvider);
      if (auth.isLoading) return path == '/loading' ? null : '/loading';
      final signedIn = auth.valueOrNull != null;
      if (!signedIn && path.startsWith('/app')) return '/login';
      if (signedIn &&
          (path == '/login' || path == '/register' || path == '/loading')) {
        return '/app/business';
      }
      if (path == '/' || path == '/loading') {
        return signedIn ? '/app/business' : '/login';
      }
      return null;
    },
    routes: [
      GoRoute(
        path: '/',
        builder: (_, __) => const PublicWebsiteScreen(),
      ),
      GoRoute(path: '/loading', builder: (_, __) => const LoadingScreen()),
      GoRoute(path: '/login', builder: (_, __) => const AuthScreen()),
      GoRoute(
        path: '/register',
        builder: (_, __) => const AuthScreen(register: true),
      ),
      GoRoute(
        path: '/s/:siteSlug',
        builder: (_, state) => PublicWebsiteScreen(
          siteSlug: state.pathParameters['siteSlug'],
        ),
      ),
      GoRoute(
        path: '/s/:siteSlug/:pageSlug',
        builder: (_, state) => PublicWebsiteScreen(
          siteSlug: state.pathParameters['siteSlug'],
          pageSlug: state.pathParameters['pageSlug'],
        ),
      ),
      GoRoute(
        path: '/app/studio',
        builder: (_, __) => const StudioHomeScreen(),
      ),
      GoRoute(
        path: '/app/studio/templates',
        builder: (_, __) => const TemplatesGalleryScreen(standalone: true),
      ),
      GoRoute(
        path: '/app/studio/site/:siteId/settings',
        builder: (_, state) => SiteSettingsScreen(
          siteId: state.pathParameters['siteId']!,
          returnPageId: state.uri.queryParameters['returnPageId'],
          initialTab:
              int.tryParse(state.uri.queryParameters['tab'] ?? '0') ?? 0,
        ),
      ),
      GoRoute(
        path: '/app/studio/page/:pageId',
        builder: (_, state) =>
            StudioEditorScreen(pageId: state.pathParameters['pageId']!),
      ),
      GoRoute(
        path: '/app/studio/page/:pageId/preview',
        builder: (_, state) =>
            StudioPreviewScreen(pageId: state.pathParameters['pageId']!),
      ),
      ShellRoute(
        builder: (context, state, child) =>
            AppShell(location: state.uri.path, child: child),
        routes: [
          GoRoute(
            path: '/app/business',
            builder: (_, __) => const BusinessProfileScreen(),
          ),
          GoRoute(
            path: '/app/analytics',
            builder: (_, __) => const CustomersAnalyticsScreen(),
          ),
          GoRoute(
            path: '/app/shop',
            builder: (_, __) => const ShopManagementScreen(),
          ),
          GoRoute(
            path: '/app/bookings',
            builder: (_, __) => const BookingsManagementScreen(),
          ),
          GoRoute(
            path: '/app/vouchers',
            builder: (_, __) => const VouchersScreen(),
          ),
          GoRoute(
            path: '/app/templates',
            builder: (_, __) => const TemplatesGalleryScreen(),
          ),
          GoRoute(path: '/app/media', builder: (_, __) => const MediaScreen()),
        ],
      ),
      GoRoute(
        path: '/:pageSlug',
        builder: (_, state) => PublicWebsiteScreen(
          pageSlug: state.pathParameters['pageSlug'],
        ),
      ),
    ],
  );
  ref.onDispose(() {
    router.dispose();
    refresh.dispose();
  });
  return router;
});

class _RouterRefresh extends ChangeNotifier {
  void notify() => notifyListeners();
}
