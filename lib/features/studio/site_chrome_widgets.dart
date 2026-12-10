import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/models/site_settings_model.dart';
import '../../features/business_profile/profile_provider.dart';
import 'site_settings_provider.dart';

class SiteChromeHeader extends ConsumerWidget {
  const SiteChromeHeader({
    required this.siteId,
    this.compact = false,
    this.onSelectPage,
    super.key,
  });

  final String siteId;
  final bool compact;
  final ValueChanged<String>? onSelectPage;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings =
        ref.watch(siteSettingsProvider(siteId)).valueOrNull ??
        const SiteSettingsModel();
    final menu = ref.watch(siteNavigationMenuProvider(siteId)).valueOrNull;
    final profile = ref.watch(businessProfileProvider).valueOrNull;

    final theme = settings.theme;
    final headerBg = theme.isDark
        ? Color.alphaBlend(Colors.white.withValues(alpha: 0.04), theme.background)
        : Colors.white;
    final headerText = theme.text;
    final brandTitle = settings.footer.companyName.trim().isNotEmpty
        ? settings.footer.companyName.trim()
        : (profile?['display_name']?.toString() ?? 'Website');

    final visibleItems = (menu?.items ?? const <NavMenuItemModel>[])
        .where((item) => item.visible)
        .toList();

    return Container(
      decoration: BoxDecoration(
        color: headerBg,
        border: Border(
          bottom: BorderSide(color: headerText.withValues(alpha: 0.12)),
        ),
      ),
      padding: EdgeInsets.symmetric(
        horizontal: compact ? 14 : 24,
        vertical: 12,
      ),
      child: Row(
        children: [
          Icon(Icons.waves_rounded, color: theme.primary, size: 22),
          const SizedBox(width: 8),
          Text(
            brandTitle,
            style: TextStyle(
              color: headerText,
              fontWeight: FontWeight.w700,
              fontSize: 15,
            ),
          ),
          const SizedBox(width: 20),
          Expanded(
            child: compact
                ? Align(
                    alignment: Alignment.centerRight,
                    child: _MobileMenuDropdown(
                      items: visibleItems,
                      theme: theme,
                      onSelectPage: onSelectPage,
                    ),
                  )
                : SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    reverse: false,
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.end,
                      children: [
                        for (final item in visibleItems)
                          _DesktopNavMenuItem(
                            item: item,
                            theme: theme,
                            onSelectPage: onSelectPage,
                          ),
                      ],
                    ),
                  ),
          ),
        ],
      ),
    );
  }
}

class _DesktopNavMenuItem extends StatelessWidget {
  const _DesktopNavMenuItem({
    required this.item,
    required this.theme,
    this.onSelectPage,
  });

  final NavMenuItemModel item;
  final SiteThemeConfig theme;
  final ValueChanged<String>? onSelectPage;

  void _triggerItem(NavMenuItemModel target) {
    if (target.pageId != null &&
        target.pageId!.isNotEmpty &&
        onSelectPage != null) {
      onSelectPage!(target.pageId!);
      return;
    }
    if (target.url.startsWith('http://') || target.url.startsWith('https://')) {
      final uri = Uri.tryParse(target.url);
      if (uri != null) launchUrl(uri);
    }
  }

  @override
  Widget build(BuildContext context) {
    final visibleChildren = item.children.where((c) => c.visible).toList();
    if (visibleChildren.isEmpty) {
      return TextButton(
        onPressed: () => _triggerItem(item),
        child: Text(
          item.label,
          style: TextStyle(
            color: theme.text.withValues(alpha: 0.88),
            fontWeight: FontWeight.w500,
          ),
        ),
      );
    }

    final nestedEntries = <PopupMenuEntry<NavMenuItemModel>>[
      PopupMenuItem<NavMenuItemModel>(
        value: item,
        child: Text(
          item.label,
          style: const TextStyle(fontWeight: FontWeight.w700),
        ),
      ),
      const PopupMenuDivider(height: 6),
      for (final child in visibleChildren) ...[
        PopupMenuItem<NavMenuItemModel>(
          value: child,
          child: Row(
            children: [
              Icon(Icons.chevron_right, size: 16, color: theme.primary),
              const SizedBox(width: 6),
              Expanded(child: Text(child.label)),
            ],
          ),
        ),
        for (final grandChild in child.children.where((g) => g.visible))
          PopupMenuItem<NavMenuItemModel>(
            value: grandChild,
            child: Padding(
              padding: const EdgeInsets.only(left: 20),
              child: Row(
                children: [
                  Icon(
                    Icons.subdirectory_arrow_right,
                    size: 14,
                    color: theme.secondary,
                  ),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      grandChild.label,
                      style: const TextStyle(fontSize: 13),
                    ),
                  ),
                ],
              ),
            ),
          ),
      ],
    ];

    return PopupMenuButton<NavMenuItemModel>(
      tooltip: item.label,
      onSelected: _triggerItem,
      itemBuilder: (_) => nestedEntries,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              item.label,
              style: TextStyle(
                color: theme.text.withValues(alpha: 0.9),
                fontWeight: FontWeight.w500,
              ),
            ),
            const SizedBox(width: 3),
            Icon(
              Icons.keyboard_arrow_down,
              size: 17,
              color: theme.text.withValues(alpha: 0.75),
            ),
          ],
        ),
      ),
    );
  }
}

class _MobileMenuDropdown extends StatelessWidget {
  const _MobileMenuDropdown({
    required this.items,
    required this.theme,
    this.onSelectPage,
  });

  final List<NavMenuItemModel> items;
  final SiteThemeConfig theme;
  final ValueChanged<String>? onSelectPage;

  @override
  Widget build(BuildContext context) {
    final flat = SiteNavigationMenuController.flatten(
      items,
    ).where((node) => node.item.visible).toList();
    return PopupMenuButton<NavMenuItemModel>(
      icon: Icon(Icons.menu, color: theme.text),
      onSelected: (selected) {
        if (selected.pageId != null && onSelectPage != null) {
          onSelectPage!(selected.pageId!);
        }
      },
      itemBuilder: (_) => flat
          .map(
            (entry) => PopupMenuItem<NavMenuItemModel>(
              value: entry.item,
              child: Padding(
                padding: EdgeInsets.only(left: entry.depth * 14.0),
                child: Text(entry.item.label),
              ),
            ),
          )
          .toList(),
    );
  }
}

class SiteSideMenuPanel extends ConsumerWidget {
  const SiteSideMenuPanel({
    required this.siteId,
    required this.width,
    required this.isLeft,
    this.onSelectPage,
    super.key,
  });

  final String siteId;
  final double width;
  final bool isLeft;
  final ValueChanged<String>? onSelectPage;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings =
        ref.watch(siteSettingsProvider(siteId)).valueOrNull ??
        const SiteSettingsModel();
    final menu = ref.watch(siteNavigationMenuProvider(siteId)).valueOrNull;
    final theme = settings.theme;
    final flat = SiteNavigationMenuController.flatten(
      menu?.items ?? const <NavMenuItemModel>[],
    ).where((e) => e.item.visible).toList();

    final panelBg = theme.isDark
        ? Color.alphaBlend(Colors.white.withValues(alpha: 0.03), theme.background)
        : Color.alphaBlend(theme.primary.withValues(alpha: 0.04), Colors.white);

    return Container(
      width: width,
      decoration: BoxDecoration(
        color: panelBg,
        border: Border(
          right: isLeft
              ? BorderSide(color: theme.text.withValues(alpha: 0.12))
              : BorderSide.none,
          left: !isLeft
              ? BorderSide(color: theme.text.withValues(alpha: 0.12))
              : BorderSide.none,
        ),
      ),
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            isLeft
                ? 'MENU TRÁI (${width.round()}px)'
                : 'MENU PHẢI (${width.round()}px)',
            style: TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.w700,
              color: theme.primary,
              letterSpacing: 0.6,
            ),
          ),
          const SizedBox(height: 10),
          for (final node in flat)
            InkWell(
              borderRadius: BorderRadius.circular(8),
              onTap: () {
                if (node.item.pageId != null && onSelectPage != null) {
                  onSelectPage!(node.item.pageId!);
                }
              },
              child: Padding(
                padding: EdgeInsets.fromLTRB(
                  8.0 + node.depth * 14.0,
                  7,
                  8,
                  7,
                ),
                child: Row(
                  children: [
                    if (node.depth > 0) ...[
                      Icon(
                        Icons.subdirectory_arrow_right,
                        size: 14,
                        color: theme.secondary,
                      ),
                      const SizedBox(width: 4),
                    ],
                    Expanded(
                      child: Text(
                        node.item.label,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          color: theme.text,
                          fontSize: node.depth == 0 ? 13 : 12,
                          fontWeight: node.depth == 0
                              ? FontWeight.w600
                              : FontWeight.w400,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class SiteChromeFooter extends ConsumerWidget {
  const SiteChromeFooter({required this.siteId, super.key});

  final String siteId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings =
        ref.watch(siteSettingsProvider(siteId)).valueOrNull ??
        const SiteSettingsModel();
    final footer = settings.footer;
    if (!footer.enabled) return const SizedBox.shrink();

    final profile = ref.watch(businessProfileProvider).valueOrNull;
    final theme = settings.theme;
    final footerBg = theme.isDark
        ? Color.alphaBlend(Colors.black.withValues(alpha: 0.28), theme.background)
        : Color.alphaBlend(theme.primary.withValues(alpha: 0.08), Colors.white);
    final fg = theme.text;

    final company = footer.companyName.trim().isNotEmpty
        ? footer.companyName
        : (profile?['display_name']?.toString() ?? 'Studio Sandbox');
    final phone = footer.phone.trim().isNotEmpty
        ? footer.phone
        : (profile?['phone']?.toString() ?? '');
    final email = footer.email.trim().isNotEmpty
        ? footer.email
        : (profile?['email']?.toString() ?? '');

    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        color: footerBg,
        border: Border(top: BorderSide(color: fg.withValues(alpha: 0.12))),
      ),
      padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: 32,
            runSpacing: 16,
            children: [
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 320),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      company,
                      style: TextStyle(
                        color: fg,
                        fontWeight: FontWeight.w700,
                        fontSize: 16,
                      ),
                    ),
                    if (footer.tagline.trim().isNotEmpty) ...[
                      const SizedBox(height: 6),
                      Text(
                        footer.tagline,
                        style: TextStyle(
                          color: fg.withValues(alpha: 0.74),
                          fontSize: 13,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (phone.isNotEmpty)
                    _FooterInfoRow(
                      icon: Icons.phone_outlined,
                      text: phone,
                      color: fg,
                      accent: theme.primary,
                    ),
                  if (email.isNotEmpty)
                    _FooterInfoRow(
                      icon: Icons.email_outlined,
                      text: email,
                      color: fg,
                      accent: theme.primary,
                    ),
                  if (footer.address.trim().isNotEmpty)
                    _FooterInfoRow(
                      icon: Icons.location_on_outlined,
                      text: footer.address,
                      color: fg,
                      accent: theme.primary,
                    ),
                  if (footer.workingHours.trim().isNotEmpty)
                    _FooterInfoRow(
                      icon: Icons.schedule_outlined,
                      text: footer.workingHours,
                      color: fg,
                      accent: theme.primary,
                    ),
                ],
              ),
              if (footer.facebookUrl.trim().isNotEmpty ||
                  footer.zaloUrl.trim().isNotEmpty)
                Wrap(
                  spacing: 8,
                  children: [
                    if (footer.facebookUrl.trim().isNotEmpty)
                      OutlinedButton.icon(
                        onPressed: () {
                          final uri = Uri.tryParse(footer.facebookUrl.trim());
                          if (uri != null) launchUrl(uri);
                        },
                        icon: Icon(Icons.facebook, size: 16, color: theme.primary),
                        label: Text('Facebook', style: TextStyle(color: fg)),
                      ),
                    if (footer.zaloUrl.trim().isNotEmpty)
                      OutlinedButton.icon(
                        onPressed: () {
                          final uri = Uri.tryParse(footer.zaloUrl.trim());
                          if (uri != null) launchUrl(uri);
                        },
                        icon: Icon(
                          Icons.chat_bubble_outline,
                          size: 16,
                          color: theme.primary,
                        ),
                        label: Text('Zalo', style: TextStyle(color: fg)),
                      ),
                  ],
                ),
            ],
          ),
          if (footer.copyrightText.trim().isNotEmpty) ...[
            const SizedBox(height: 16),
            Divider(color: fg.withValues(alpha: 0.1)),
            const SizedBox(height: 8),
            Text(
              footer.copyrightText,
              style: TextStyle(
                color: fg.withValues(alpha: 0.6),
                fontSize: 12,
              ),
            ),
          ],
        ],
      ),
    );
  }
}

class _FooterInfoRow extends StatelessWidget {
  const _FooterInfoRow({
    required this.icon,
    required this.text,
    required this.color,
    required this.accent,
  });

  final IconData icon;
  final String text;
  final Color color;
  final Color accent;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 6),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 15, color: accent),
        const SizedBox(width: 7),
        Flexible(
          child: Text(
            text,
            style: TextStyle(
              color: color.withValues(alpha: 0.84),
              fontSize: 13,
            ),
          ),
        ),
      ],
    ),
  );
}

class SitePopupModal extends StatelessWidget {
  const SitePopupModal({
    required this.popup,
    required this.theme,
    required this.onClose,
    super.key,
  });

  final SitePopupConfig popup;
  final SiteThemeConfig theme;
  final VoidCallback onClose;

  @override
  Widget build(BuildContext context) => Positioned.fill(
    child: Material(
      color: Colors.black54,
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 440),
          child: Container(
            margin: const EdgeInsets.all(20),
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: theme.background,
              borderRadius: BorderRadius.circular(20),
              border: Border.all(
                color: theme.primary.withValues(alpha: 0.45),
                width: 1.5,
              ),
              boxShadow: const [
                BoxShadow(
                  color: Color(0x66000000),
                  blurRadius: 30,
                  offset: Offset(0, 12),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: theme.primary.withValues(alpha: 0.14),
                        shape: BoxShape.circle,
                      ),
                      child: Icon(
                        Icons.campaign_outlined,
                        color: theme.primary,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        popup.title.isEmpty ? 'Thông báo' : popup.title,
                        style: TextStyle(
                          color: theme.text,
                          fontSize: 18,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    IconButton(
                      onPressed: onClose,
                      icon: Icon(Icons.close, color: theme.text),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Text(
                  popup.message.isEmpty
                      ? 'Cấu hình nội dung Popup trong phần Cài đặt Website.'
                      : popup.message,
                  style: TextStyle(
                    color: theme.text.withValues(alpha: 0.85),
                    fontSize: 14,
                    height: 1.5,
                  ),
                ),
                const SizedBox(height: 20),
                Row(
                  mainAxisAlignment: MainAxisAlignment.end,
                  children: [
                    TextButton(
                      onPressed: onClose,
                      child: Text(
                        'Để sau',
                        style: TextStyle(
                          color: theme.text.withValues(alpha: 0.7),
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    if (popup.ctaLabel.trim().isNotEmpty)
                      FilledButton(
                        style: FilledButton.styleFrom(
                          backgroundColor: theme.primary,
                          foregroundColor: Colors.white,
                        ),
                        onPressed: () {
                          final url = popup.ctaUrl.trim();
                          if (url.startsWith('http://') ||
                              url.startsWith('https://')) {
                            final uri = Uri.tryParse(url);
                            if (uri != null) launchUrl(uri);
                          }
                          onClose();
                        },
                        child: Text(popup.ctaLabel),
                      ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    ),
  );
}
