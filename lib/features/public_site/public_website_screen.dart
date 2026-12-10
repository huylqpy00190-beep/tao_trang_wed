import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/models/page_model.dart';
import '../../core/models/site_settings_model.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import '../studio/site_chrome_widgets.dart';
import '../studio/site_settings_provider.dart';
import 'public_interactive_blocks.dart';
import 'public_site_models.dart';
import 'public_site_providers.dart';
import 'seo_dom_updater.dart';

class PublicWebsiteScreen extends ConsumerStatefulWidget {
  const PublicWebsiteScreen({
    this.siteSlug,
    this.pageSlug,
    super.key,
  });

  final String? siteSlug;
  final String? pageSlug;

  @override
  ConsumerState<PublicWebsiteScreen> createState() =>
      _PublicWebsiteScreenState();
}

class _PublicWebsiteScreenState extends ConsumerState<PublicWebsiteScreen> {
  final ScrollController _scrollController = ScrollController();
  Timer? _popupTimer;

  String? _appliedSeoKey;
  String? _evaluatedPopupKey;
  PublicSitePayload? _activePayload;
  bool _showPopup = false;
  bool _shownOnceInSession = false;
  bool _scrollTriggered = false;

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(_handleScroll);
  }

  @override
  void didUpdateWidget(covariant PublicWebsiteScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.siteSlug != widget.siteSlug ||
        oldWidget.pageSlug != widget.pageSlug) {
      _popupTimer?.cancel();
      _scrollTriggered = false;
      _evaluatedPopupKey = null;
      _showPopup = false;
      if (_scrollController.hasClients) {
        _scrollController.jumpTo(0);
      }
    }
  }

  @override
  void dispose() {
    _popupTimer?.cancel();
    _scrollController
      ..removeListener(_handleScroll)
      ..dispose();
    super.dispose();
  }

  void _handleScroll() {
    if (_scrollTriggered || !_scrollController.hasClients) return;
    final payload = _activePayload;
    if (payload == null) return;
    final popup = payload.settings.popup;
    if (!popup.enabled || popup.triggerCondition != 'on_scroll') return;
    if (popup.targetPages == 'home_only' && !payload.page.isHome) return;

    final maxExtent = _scrollController.position.maxScrollExtent;
    if (maxExtent <= 0) return;
    if (_scrollController.offset / maxExtent >= 0.30) {
      _scrollTriggered = true;
      setState(() => _showPopup = true);
    }
  }

  void _syncSeoAndPopup(PublicSitePayload payload) {
    _activePayload = payload;
    final seoKey =
        '${payload.site.slug}:${payload.page.id}:${payload.versionNumber}';
    if (_appliedSeoKey != seoKey) {
      _appliedSeoKey = seoKey;
      final seo = payload.seo;
      SeoDomUpdater.apply(
        title: seo.title,
        description: seo.description,
        canonicalUrl: seo.canonicalUrl,
        ogImage: resolvePublicImageUrl(seo.ogImage),
        keywords: seo.keywords,
        noIndex: seo.noIndex,
        jsonLd: seo.jsonLd,
        primaryArgb: payload.settings.theme.primary.toARGB32(),
      );
    }

    final popup = payload.settings.popup;
    final popupKey =
        '${payload.page.id}:${popup.enabled}:${popup.triggerCondition}:${popup.delaySeconds}:${popup.targetPages}';
    if (_evaluatedPopupKey == popupKey) return;
    _evaluatedPopupKey = popupKey;
    _popupTimer?.cancel();

    if (!popup.enabled) return;
    if (popup.targetPages == 'home_only' && !payload.page.isHome) return;

    switch (popup.triggerCondition) {
      case 'immediate':
        WidgetsBinding.instance.addPostFrameCallback((_) {
          if (mounted) setState(() => _showPopup = true);
        });
      case 'after_delay':
        _popupTimer = Timer(Duration(seconds: popup.delaySeconds), () {
          if (mounted) setState(() => _showPopup = true);
        });
      case 'once_per_session':
        if (_shownOnceInSession) return;
        _popupTimer = Timer(Duration(seconds: popup.delaySeconds), () {
          if (!mounted) return;
          _shownOnceInSession = true;
          setState(() => _showPopup = true);
        });
      case 'on_scroll':
        break;
    }
  }

  void _navigateToNavItem(
    PublicSitePayload payload,
    NavMenuItemModel item,
  ) {
    final url = item.url.trim();
    if (url.startsWith('http://') || url.startsWith('https://')) {
      final uri = Uri.tryParse(url);
      if (uri != null) launchUrl(uri);
      return;
    }

    if (item.pageId != null && item.pageId!.isNotEmpty) {
      final target = payload.pages
          .where((p) => p.id == item.pageId)
          .firstOrNull;
      if (target != null) {
        _navigateToSitePage(payload.site.slug, target);
        return;
      }
    }

    final cleanSlug = url.replaceAll(RegExp(r'^/+|/+$'), '');
    if (cleanSlug.isEmpty) {
      _goPublicPath(payload.site.slug, '');
      return;
    }
    final bySlug = payload.pages
        .where((p) => p.slug.toLowerCase() == cleanSlug.toLowerCase())
        .firstOrNull;
    if (bySlug != null) {
      _navigateToSitePage(payload.site.slug, bySlug);
    } else {
      _goPublicPath(payload.site.slug, cleanSlug);
    }
  }

  void _navigateToSitePage(String siteSlug, PublicPageNavEntry entry) {
    if (entry.isHome || entry.slug.isEmpty) {
      _goPublicPath(siteSlug, '');
    } else {
      _goPublicPath(siteSlug, entry.slug);
    }
  }

  void _goPublicPath(String resolvedSiteSlug, String targetPageSlug) {
    final usingExplicitPrefix =
        widget.siteSlug != null && widget.siteSlug!.isNotEmpty;
    if (usingExplicitPrefix) {
      final nextPath = targetPageSlug.isEmpty
          ? '/s/$resolvedSiteSlug'
          : '/s/$resolvedSiteSlug/$targetPageSlug';
      context.go(nextPath);
    } else {
      final nextPath = targetPageSlug.isEmpty ? '/' : '/$targetPageSlug';
      context.go(nextPath);
    }
  }

  void _openCart(PublicSitePayload payload) {
    showDialog<void>(
      context: context,
      builder: (_) => PublicCartCheckoutDialog(
        siteSlug: payload.site.slug,
        theme: payload.settings.theme,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final resolveKey = (
      siteSlug: widget.siteSlug,
      pageSlug: widget.pageSlug,
      host: (widget.siteSlug == null || widget.siteSlug!.isEmpty)
          ? SeoDomUpdater.currentBrowserHost()
          : null,
    );
    final payloadAsync = ref.watch(publicSitePayloadProvider(resolveKey));

    return payloadAsync.when(
      loading: () => const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      ),
      error: (error, _) => Scaffold(
        body: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 520),
            child: EmptyStateView(
              title: 'Website chưa xuất bản hoặc không tồn tại',
              description: apiErrorMessage(error),
              icon: Icons.public_off_outlined,
              action: Wrap(
                spacing: 10,
                children: [
                  AppButton(
                    label: 'Tải lại',
                    onPressed: () =>
                        ref.invalidate(publicSitePayloadProvider(resolveKey)),
                  ),
                  AppButton(
                    label: 'Mở Studio Quản trị',
                    secondary: true,
                    onPressed: () => context.go('/login'),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
      data: (payload) {
        _syncSeoAndPopup(payload);
        final siteTheme = payload.settings.theme;
        final themeData = siteTheme.toThemeData();
        final cart = ref.watch(publicCartProvider(payload.site.slug));
        final screenWidth = MediaQuery.sizeOf(context).width;
        final isMobile = screenWidth < 760;
        final leftWidth = payload.settings.layout.leftMenuWidth.clamp(
          180.0,
          340.0,
        );
        final rightWidth = payload.settings.layout.rightMenuWidth.clamp(
          180.0,
          340.0,
        );

        return Theme(
          data: themeData,
          child: Scaffold(
            backgroundColor: siteTheme.background,
            floatingActionButton: cart.totalQuantity > 0
                ? FloatingActionButton.extended(
                    backgroundColor: siteTheme.primary,
                    foregroundColor: Colors.white,
                    onPressed: () => _openCart(payload),
                    icon: const Icon(Icons.shopping_bag_outlined),
                    label: Text('Giỏ hàng (${cart.totalQuantity})'),
                  )
                : null,
            body: Stack(
              children: [
                Positioned.fill(
                  child: SingleChildScrollView(
                    controller: _scrollController,
                    child: DefaultTextStyle.merge(
                      style: TextStyle(color: siteTheme.text),
                      child: Center(
                        child: ConstrainedBox(
                          constraints: const BoxConstraints(maxWidth: 1440),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              _PublicWebsiteHeader(
                                payload: payload,
                                compact: isMobile,
                                cartCount: cart.totalQuantity,
                                onSelectMenu: (item) =>
                                    _navigateToNavItem(payload, item),
                                onSelectPage: (entry) => _navigateToSitePage(
                                  payload.site.slug,
                                  entry,
                                ),
                                onOpenCart: () => _openCart(payload),
                              ),
                              Row(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  if (payload.settings.layout.leftMenuEnabled &&
                                      !isMobile)
                                    _PublicSideNavigation(
                                      width: leftWidth,
                                      isLeft: true,
                                      items: payload.menuItems,
                                      theme: siteTheme,
                                      onSelect: (item) =>
                                          _navigateToNavItem(payload, item),
                                    ),
                                  Expanded(
                                    child: _PublicSectionsBody(
                                      page: payload.page,
                                      siteSlug: payload.site.slug,
                                      theme: siteTheme,
                                      onOpenCart: () => _openCart(payload),
                                    ),
                                  ),
                                  if (payload
                                          .settings
                                          .layout
                                          .rightMenuEnabled &&
                                      !isMobile)
                                    _PublicSideNavigation(
                                      width: rightWidth,
                                      isLeft: false,
                                      items: payload.menuItems,
                                      theme: siteTheme,
                                      onSelect: (item) =>
                                          _navigateToNavItem(payload, item),
                                    ),
                                ],
                              ),
                              if (payload.settings.footer.enabled)
                                _PublicWebsiteFooter(
                                  site: payload.site,
                                  footer: payload.settings.footer,
                                  theme: siteTheme,
                                ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                if (_showPopup)
                  SitePopupModal(
                    popup: payload.settings.popup,
                    theme: siteTheme,
                    onClose: () => setState(() => _showPopup = false),
                  ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _PublicSectionsBody extends StatelessWidget {
  const _PublicSectionsBody({
    required this.page,
    required this.siteSlug,
    required this.theme,
    required this.onOpenCart,
  });

  final PageModel page;
  final String siteSlug;
  final SiteThemeConfig theme;
  final VoidCallback onOpenCart;

  @override
  Widget build(BuildContext context) {
    final visibleSections = page.sections.where((s) => s.visible).toList();
    if (visibleSections.isEmpty ||
        visibleSections.every((s) => s.children.isEmpty)) {
      return const SizedBox(
        height: 360,
        child: EmptyStateView(
          title: 'Trang đang được cập nhật nội dung',
          description: 'Vui lòng quay lại sau hoặc chọn mục khác trên menu.',
          icon: Icons.web_outlined,
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final section in visibleSections)
          RepaintBoundary(
            key: ValueKey(section.id),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                for (final node in section.children)
                  if (node.visibility.name == 'visible')
                    RepaintBoundary(
                      key: ValueKey(node.id),
                      child: Padding(
                        padding: EdgeInsets.fromLTRB(
                          node.style.margin?.left ?? 0,
                          node.style.margin?.top ?? 0,
                          node.style.margin?.right ?? 0,
                          node.style.margin?.bottom ?? 0,
                        ),
                        child: PublicInteractiveBlockDispatcher(
                          node: node,
                          siteSlug: siteSlug,
                          theme: theme,
                          onOpenCart: onOpenCart,
                        ),
                      ),
                    ),
              ],
            ),
          ),
      ],
    );
  }
}

class _PublicWebsiteHeader extends StatelessWidget {
  const _PublicWebsiteHeader({
    required this.payload,
    required this.compact,
    required this.cartCount,
    required this.onSelectMenu,
    required this.onSelectPage,
    required this.onOpenCart,
  });

  final PublicSitePayload payload;
  final bool compact;
  final int cartCount;
  final ValueChanged<NavMenuItemModel> onSelectMenu;
  final ValueChanged<PublicPageNavEntry> onSelectPage;
  final VoidCallback onOpenCart;

  @override
  Widget build(BuildContext context) {
    final theme = payload.settings.theme;
    final headerBg = theme.isDark
        ? Color.alphaBlend(
            Colors.white.withValues(alpha: 0.04),
            theme.background,
          )
        : Colors.white;
    final brand = payload.settings.footer.companyName.trim().isNotEmpty
        ? payload.settings.footer.companyName.trim()
        : payload.site.name;
    final visibleItems = payload.menuItems.where((i) => i.visible).toList();

    return Container(
      decoration: BoxDecoration(
        color: headerBg,
        border: Border(
          bottom: BorderSide(color: theme.text.withValues(alpha: 0.12)),
        ),
      ),
      padding: EdgeInsets.symmetric(
        horizontal: compact ? 16 : 28,
        vertical: 14,
      ),
      child: Row(
        children: [
          InkWell(
            onTap: () {
              final home = payload.pages.where((p) => p.isHome).firstOrNull;
              if (home != null) onSelectPage(home);
            },
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.waves_rounded, color: theme.primary, size: 24),
                const SizedBox(width: 8),
                Text(
                  brand,
                  style: TextStyle(
                    color: theme.text,
                    fontWeight: FontWeight.w800,
                    fontSize: 17,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 20),
          Expanded(
            child: compact
                ? Align(
                    alignment: Alignment.centerRight,
                    child: PopupMenuButton<NavMenuItemModel>(
                      icon: Icon(Icons.menu, color: theme.text),
                      onSelected: onSelectMenu,
                      itemBuilder: (_) => SiteNavigationMenuController.flatten(
                        visibleItems,
                      )
                          .where((n) => n.item.visible)
                          .map(
                            (n) => PopupMenuItem<NavMenuItemModel>(
                              value: n.item,
                              child: Padding(
                                padding: EdgeInsets.only(left: n.depth * 14.0),
                                child: Text(n.item.label),
                              ),
                            ),
                          )
                          .toList(),
                    ),
                  )
                : SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.end,
                      children: [
                        if (visibleItems.isNotEmpty)
                          for (final item in visibleItems)
                            _PublicDesktopMenuButton(
                              item: item,
                              theme: theme,
                              onSelect: onSelectMenu,
                            )
                        else
                          for (final p in payload.pages)
                            TextButton(
                              onPressed: () => onSelectPage(p),
                              child: Text(
                                p.title,
                                style: TextStyle(
                                  color: theme.text,
                                  fontWeight: p.id == payload.page.id
                                      ? FontWeight.w700
                                      : FontWeight.w500,
                                ),
                              ),
                            ),
                      ],
                    ),
                  ),
          ),
          const SizedBox(width: 8),
          IconButton(
            tooltip: 'Giỏ hàng',
            onPressed: onOpenCart,
            icon: Badge(
              isLabelVisible: cartCount > 0,
              label: Text('$cartCount'),
              child: Icon(Icons.shopping_bag_outlined, color: theme.text),
            ),
          ),
        ],
      ),
    );
  }
}

class _PublicDesktopMenuButton extends StatelessWidget {
  const _PublicDesktopMenuButton({
    required this.item,
    required this.theme,
    required this.onSelect,
  });

  final NavMenuItemModel item;
  final SiteThemeConfig theme;
  final ValueChanged<NavMenuItemModel> onSelect;

  @override
  Widget build(BuildContext context) {
    final children = item.children.where((c) => c.visible).toList();
    if (children.isEmpty) {
      return TextButton(
        onPressed: () => onSelect(item),
        child: Text(
          item.label,
          style: TextStyle(
            color: theme.text.withValues(alpha: 0.9),
            fontWeight: FontWeight.w600,
          ),
        ),
      );
    }

    return PopupMenuButton<NavMenuItemModel>(
      tooltip: item.label,
      onSelected: onSelect,
      itemBuilder: (_) => [
        PopupMenuItem<NavMenuItemModel>(
          value: item,
          child: Text(
            item.label,
            style: const TextStyle(fontWeight: FontWeight.w700),
          ),
        ),
        const PopupMenuDivider(height: 6),
        for (final child in children) ...[
          PopupMenuItem<NavMenuItemModel>(
            value: child,
            child: Text(child.label),
          ),
          for (final grand in child.children.where((g) => g.visible))
            PopupMenuItem<NavMenuItemModel>(
              value: grand,
              child: Padding(
                padding: const EdgeInsets.only(left: 16),
                child: Text(grand.label),
              ),
            ),
        ],
      ],
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              item.label,
              style: TextStyle(
                color: theme.text.withValues(alpha: 0.9),
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(width: 3),
            Icon(Icons.keyboard_arrow_down, size: 17, color: theme.text),
          ],
        ),
      ),
    );
  }
}

class _PublicSideNavigation extends StatelessWidget {
  const _PublicSideNavigation({
    required this.width,
    required this.isLeft,
    required this.items,
    required this.theme,
    required this.onSelect,
  });

  final double width;
  final bool isLeft;
  final List<NavMenuItemModel> items;
  final SiteThemeConfig theme;
  final ValueChanged<NavMenuItemModel> onSelect;

  @override
  Widget build(BuildContext context) {
    final flat = SiteNavigationMenuController.flatten(
      items,
    ).where((n) => n.item.visible).toList();
    return Container(
      width: width,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        border: Border(
          right: isLeft
              ? BorderSide(color: theme.text.withValues(alpha: 0.12))
              : BorderSide.none,
          left: !isLeft
              ? BorderSide(color: theme.text.withValues(alpha: 0.12))
              : BorderSide.none,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          for (final node in flat)
            InkWell(
              borderRadius: BorderRadius.circular(8),
              onTap: () => onSelect(node.item),
              child: Padding(
                padding: EdgeInsets.fromLTRB(
                  8.0 + node.depth * 14.0,
                  8,
                  8,
                  8,
                ),
                child: Text(
                  node.item.label,
                  style: TextStyle(
                    color: theme.text,
                    fontWeight: node.depth == 0
                        ? FontWeight.w600
                        : FontWeight.w400,
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _PublicWebsiteFooter extends StatelessWidget {
  const _PublicWebsiteFooter({
    required this.site,
    required this.footer,
    required this.theme,
  });

  final PublicSiteSummary site;
  final SiteFooterConfig footer;
  final SiteThemeConfig theme;

  @override
  Widget build(BuildContext context) {
    final bg = theme.isDark
        ? Color.alphaBlend(
            Colors.black.withValues(alpha: 0.3),
            theme.background,
          )
        : Color.alphaBlend(theme.primary.withValues(alpha: 0.07), Colors.white);
    final company = footer.companyName.trim().isNotEmpty
        ? footer.companyName
        : site.name;

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 28),
      decoration: BoxDecoration(
        color: bg,
        border: Border(top: BorderSide(color: theme.text.withValues(alpha: 0.12))),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: 36,
            runSpacing: 16,
            children: [
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 340),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      company,
                      style: TextStyle(
                        color: theme.text,
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                    if (footer.tagline.isNotEmpty) ...[
                      const SizedBox(height: 6),
                      Text(
                        footer.tagline,
                        style: TextStyle(
                          color: theme.text.withValues(alpha: 0.75),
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
                  if (footer.phone.isNotEmpty)
                    Text('Hotline: ${footer.phone}'),
                  if (footer.email.isNotEmpty) Text('Email: ${footer.email}'),
                  if (footer.address.isNotEmpty)
                    Text('Địa chỉ: ${footer.address}'),
                  if (footer.workingHours.isNotEmpty)
                    Text('Giờ mở cửa: ${footer.workingHours}'),
                ],
              ),
            ],
          ),
          const SizedBox(height: 16),
          Divider(color: theme.text.withValues(alpha: 0.12)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 16,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Text(
                footer.copyrightText.isNotEmpty
                    ? footer.copyrightText
                    : '© ${DateTime.now().year} $company.',
                style: TextStyle(
                  fontSize: 12,
                  color: theme.text.withValues(alpha: 0.65),
                ),
              ),
              TextButton.icon(
                onPressed: () {
                  final sitemapUrl = resolvePublicImageUrl(
                    '/api/v1/public/sites/${site.slug}/seo?format=sitemap',
                  );
                  final uri = Uri.tryParse(sitemapUrl);
                  if (uri != null) launchUrl(uri);
                },
                icon: Icon(Icons.rss_feed, size: 14, color: theme.primary),
                label: const Text(
                  'Sitemap XML',
                  style: TextStyle(fontSize: 12),
                ),
              ),
              TextButton.icon(
                onPressed: () {
                  final seoHtmlUrl = resolvePublicImageUrl(
                    '/api/v1/public/sites/${site.slug}/seo',
                  );
                  final uri = Uri.tryParse(seoHtmlUrl);
                  if (uri != null) launchUrl(uri);
                },
                icon: Icon(
                  Icons.travel_explore_outlined,
                  size: 14,
                  color: theme.primary,
                ),
                label: const Text(
                  'Bản HTML SEO',
                  style: TextStyle(fontSize: 12),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
