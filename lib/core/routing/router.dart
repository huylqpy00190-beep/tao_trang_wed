import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../features/auth/auth_screen.dart';
import '../../features/business_profile/business_profile_screen.dart';
import '../../features/media/media_screen.dart';
import '../../features/presentation/app_shell.dart';
import '../../features/presentation/loading_screen.dart';
import '../../features/studio/site_settings_screen.dart';
import '../../features/studio/studio_editor_screen.dart';
import '../../features/studio/studio_home_screen.dart';
import '../../features/studio/studio_preview_screen.dart';
import '../../features/studio/templates_gallery_screen.dart';
import '../auth/auth_provider.dart';

final routerProvider = Provider<GoRouter>((ref) {
  final refresh = _RouterRefresh();
  ref.listen(authProvider, (previous, next) => refresh.notify());
  final router = GoRouter(
    initialLocation: '/loading',
    refreshListenable: refresh,
    redirect: (context, state) {
      final auth = ref.read(authProvider);
      final path = state.uri.path;
      if (auth.isLoading) return path == '/loading' ? null : '/loading';
      final signedIn = auth.valueOrNull != null;
      if (!signedIn && path.startsWith('/app')) return '/login';
      if (signedIn &&
          (path == '/login' || path == '/register' || path == '/loading')) {
        return '/app/business';
      }
      if (path == '/') return signedIn ? '/app/business' : '/login';
      return null;
    },
    routes: [
      GoRoute(path: '/', redirect: (_, __) => '/loading'),
      GoRoute(path: '/loading', builder: (_, __) => const LoadingScreen()),
      GoRoute(path: '/login', builder: (_, __) => const AuthScreen()),
      GoRoute(
        path: '/register',
        builder: (_, __) => const AuthScreen(register: true),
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
            path: '/app/templates',
            builder: (_, __) => const TemplatesGalleryScreen(),
          ),
          GoRoute(path: '/app/media', builder: (_, __) => const MediaScreen()),
        ],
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
