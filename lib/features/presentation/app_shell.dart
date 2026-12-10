import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/localization/generated/app_localizations.dart';
import '../../core/theme/theme_provider.dart';
import '../../features/business_profile/profile_provider.dart';
import '../../features/media/media_provider.dart';
import '../../features/studio/site_settings_provider.dart';
import '../../features/studio/studio_data_provider.dart';
import '../../features/workspace/workspace_provider.dart';
import '../../shared/widgets/app_components.dart';

class AppShell extends ConsumerWidget {
  const AppShell({required this.location, required this.child, super.key});

  final String location;
  final Widget child;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final width = MediaQuery.sizeOf(context).width;
    final compact = width < 900;
    final profile = ref.watch(businessProfileProvider).valueOrNull;
    final industry = profile?['industry'] ?? 'business';
    final items = _navigation(context, industry.toString());
    final selected = location.contains('/media')
        ? 4
        : location.contains('/templates')
        ? 3
        : location.contains('/studio')
        ? 2
        : 0;
    return Scaffold(
      drawer: compact
          ? Drawer(
              child: _Sidebar(items: items, selected: selected),
            )
          : null,
      body: SafeArea(
        child: Row(
          children: [
            if (!compact)
              SizedBox(
                width: 250,
                child: _Sidebar(items: items, selected: selected),
              ),
            Expanded(
              child: Column(
                children: [
                  _Topbar(compact: compact),
                  _Breadcrumb(location: location),
                  Expanded(child: child),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  List<_NavItem> _navigation(BuildContext context, String industry) {
    final strings = AppLocalizations.of(context)!;
    final offering = switch (industry) {
      'restaurant' => 'Thực đơn & món ăn',
      'beauty_salon' => 'Dịch vụ & lịch hẹn',
      'market' => 'Sản phẩm & cửa hàng',
      'pos_tech' => 'Thiết bị & giải pháp',
      'design_coding' => 'Mẫu thiết kế',
      _ => 'Sản phẩm & dịch vụ',
    };
    return [
      _NavItem(
        strings.businessProfile,
        Icons.storefront_outlined,
        '/app/business',
      ),
      _NavItem(offering, Icons.category_outlined, '/app/business'),
      const _NavItem(
        'Webbuilder Studio',
        Icons.design_services_outlined,
        '/app/studio',
      ),
      const _NavItem(
        'Kho mẫu giao diện',
        Icons.style_outlined,
        '/app/templates',
      ),
      _NavItem(
        strings.mediaLibrary,
        Icons.photo_library_outlined,
        '/app/media',
      ),
    ];
  }
}

class _NavItem {
  const _NavItem(this.label, this.icon, this.route);
  final String label;
  final IconData icon;
  final String route;
}

class _Sidebar extends ConsumerWidget {
  const _Sidebar({required this.items, required this.selected});

  final List<_NavItem> items;
  final int selected;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final strings = AppLocalizations.of(context)!;
    final session = ref.watch(authProvider).valueOrNull;
    return Container(
      decoration: BoxDecoration(
        color: Theme.of(context).brightness == Brightness.dark
            ? const Color(0xFF091722)
            : Colors.white,
        border: Border(
          right: BorderSide(color: Theme.of(context).dividerColor),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(22, 24, 18, 18),
            child: Row(
              children: [
                const Icon(
                  Icons.waves_rounded,
                  color: Color(0xFF43D9C3),
                  size: 28,
                ),
                const SizedBox(width: 10),
                Text(
                  'Studio Sandbox',
                  style: Theme.of(context).textTheme.titleMedium,
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 14),
            child: OutlinedButton.icon(
              onPressed: () => _selectWorkspace(context, ref),
              icon: const Icon(Icons.workspaces_outline, size: 18),
              label: Text(
                session?.tenantId.substring(
                      0,
                      session.tenantId.length.clamp(0, 8),
                    ) ??
                    strings.workspace,
                overflow: TextOverflow.ellipsis,
              ),
              style: OutlinedButton.styleFrom(alignment: Alignment.centerLeft),
            ),
          ),
          const SizedBox(height: 22),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20),
            child: Text(
              'WORKSPACE',
              style: Theme.of(context).textTheme.labelSmall,
            ),
          ),
          const SizedBox(height: 8),
          for (var i = 0; i < items.length; i++)
            _SidebarItem(item: items[i], selected: i == selected),
          const Spacer(),
          const Divider(height: 1),
          Padding(
            padding: const EdgeInsets.all(14),
            child: Text(
              'Ocean Studio • 0.1',
              style: Theme.of(context).textTheme.bodySmall,
            ),
          ),
        ],
      ),
    );
  }

  Future<void> _selectWorkspace(BuildContext context, WidgetRef ref) async {
    final selected = await showDialog<Map<String, dynamic>>(
      context: context,
      builder: (context) => const _WorkspaceDialog(),
    );
    if (!context.mounted || selected == null) return;
    final current = ref.read(authProvider).valueOrNull?.tenantId;
    if (selected['id'] == current) return;
    try {
      await ref
          .read(workspaceSwitcherProvider)
          .switchTo(selected['id'] as String);
      ref.invalidate(businessProfileProvider);
      ref.invalidate(mediaProvider);
      ref.invalidate(mediaFoldersProvider);
      ref.invalidate(sitesProvider);
      ref.invalidate(templatesProvider);
      ref.invalidate(workspacesProvider);
    } catch (error) {
      if (context.mounted)
        AppToast.show(context, error.toString(), error: true);
    }
  }
}

class _WorkspaceDialog extends ConsumerWidget {
  const _WorkspaceDialog();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final value = ref.watch(workspacesProvider);
    return AlertDialog(
      title: const Text('Chuyển workspace'),
      content: SizedBox(
        width: 380,
        child: value.when(
          loading: () => const Center(child: CircularProgressIndicator()),
          error: (error, _) => Text('Không tải được workspace: $error'),
          data: (items) => items.isEmpty
              ? const EmptyStateView(title: 'Không có workspace khả dụng')
              : Column(
                  mainAxisSize: MainAxisSize.min,
                  children: items
                      .map(
                        (item) => ListTile(
                          leading: const Icon(Icons.business_outlined),
                          title: Text(item['name']?.toString() ?? ''),
                          subtitle: Text(item['environment']?.toString() ?? ''),
                          onTap: () => Navigator.of(context).pop(item),
                        ),
                      )
                      .toList(),
                ),
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Đóng'),
        ),
      ],
    );
  }
}

class _SidebarItem extends StatelessWidget {
  const _SidebarItem({required this.item, required this.selected});

  final _NavItem item;
  final bool selected;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 2),
    child: ListTile(
      selected: selected,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      leading: Icon(item.icon),
      title: Text(item.label),
      onTap: () => context.go(item.route),
    ),
  );
}

class _Topbar extends ConsumerWidget {
  const _Topbar({required this.compact});
  final bool compact;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final theme = ref.watch(themeModeProvider);
    final locale = ref.watch(localeProvider);
    return SizedBox(
      height: 68,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20),
        child: Row(
          children: [
            if (compact)
              Builder(
                builder: (context) => IconButton(
                  onPressed: () => Scaffold.of(context).openDrawer(),
                  icon: const Icon(Icons.menu),
                ),
              ),
            Text('Studio', style: Theme.of(context).textTheme.titleMedium),
            const Spacer(),
            IconButton(
              tooltip: 'Chuyển giao diện',
              onPressed: () => ref.read(themeModeProvider.notifier).toggle(),
              icon: Icon(
                theme == ThemeMode.dark
                    ? Icons.light_mode_outlined
                    : Icons.dark_mode_outlined,
              ),
            ),
            TextButton(
              onPressed: () => ref.read(localeProvider.notifier).toggle(),
              child: Text(locale.languageCode.toUpperCase()),
            ),
            IconButton(
              tooltip: 'Thông báo',
              onPressed: () =>
                  AppToast.show(context, 'Bạn đã cập nhật đến hiện tại.'),
              icon: const Icon(Icons.notifications_none),
            ),
            PopupMenuButton<String>(
              icon: const CircleAvatar(
                radius: 16,
                child: Icon(Icons.person_outline, size: 19),
              ),
              onSelected: (value) {
                if (value == 'signout')
                  ref.read(authProvider.notifier).signOut();
              },
              itemBuilder: (_) => const [
                PopupMenuItem(value: 'signout', child: Text('Đăng xuất')),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _Breadcrumb extends StatelessWidget {
  const _Breadcrumb({required this.location});
  final String location;

  @override
  Widget build(BuildContext context) {
    final label = location.contains('media')
        ? 'Thư viện Media'
        : location.contains('templates')
        ? 'Kho mẫu giao diện'
        : 'Hồ sơ doanh nghiệp';
    return Container(
      height: 42,
      alignment: Alignment.centerLeft,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: Row(
        children: [
          Text('Workspace', style: Theme.of(context).textTheme.bodySmall),
          const Icon(Icons.chevron_right, size: 16),
          Text(label, style: Theme.of(context).textTheme.bodySmall),
        ],
      ),
    );
  }
}
