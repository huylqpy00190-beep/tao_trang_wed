import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/page_model.dart';
import '../../core/models/site_settings_model.dart';
import '../../shared/widgets/app_components.dart';
import '../business_modules/business_providers.dart';
import '../publish/publish_preflight_dialog.dart';
import 'block_registry.dart';
import 'editor_provider.dart';
import 'site_chrome_widgets.dart';
import 'site_settings_provider.dart';
import 'studio_canvas.dart';
import 'studio_data_provider.dart';

final previewPageProvider = FutureProvider.family<PageModel, String>((
  ref,
  pageId,
) async {
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>('/pages/$pageId');
  final raw = response.data?['page'];
  if (raw is! Map) throw const FormatException('API không trả về page JSON.');
  return PageModel.fromJson(Map<String, dynamic>.from(raw));
});

class StudioPreviewScreen extends ConsumerStatefulWidget {
  const StudioPreviewScreen({required this.pageId, super.key});

  final String pageId;

  @override
  ConsumerState<StudioPreviewScreen> createState() =>
      _StudioPreviewScreenState();
}

class _StudioPreviewScreenState extends ConsumerState<StudioPreviewScreen> {
  final ScrollController _scrollController = ScrollController();
  Timer? _popupTimer;

  String? _selectedPageId;
  String? _evaluatedPopupKey;
  StudioViewport _viewport = StudioViewport.desktop;
  bool _showIntro = false;
  bool _showPopup = false;
  bool _shownOnceInSession = false;
  bool _scrollTriggeredForPage = false;

  @override
  void initState() {
    super.initState();
    _selectedPageId = widget.pageId;
    _scrollController.addListener(_handleScroll);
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
    if (_scrollTriggeredForPage || !_scrollController.hasClients) return;
    final currentId = _selectedPageId ?? widget.pageId;
    final page = _watchOrReadPage(currentId);
    if (page == null) return;
    final settings = ref.read(siteSettingsProvider(page.siteId)).valueOrNull;
    final popup = settings?.popup;
    if (popup == null ||
        !popup.enabled ||
        popup.triggerCondition != 'on_scroll') {
      return;
    }
    if (popup.targetPages == 'home_only' && !page.isHome) return;

    final maxExtent = _scrollController.position.maxScrollExtent;
    if (maxExtent <= 0) return;
    final ratio = _scrollController.offset / maxExtent;
    if (ratio >= 0.30) {
      _scrollTriggeredForPage = true;
      setState(() => _showPopup = true);
    }
  }

  PageModel? _watchOrReadPage(String id) {
    if (id == widget.pageId) {
      return ref.read(pageEditorProvider(id)).valueOrNull;
    }
    return ref.read(previewPageProvider(id)).valueOrNull;
  }

  AsyncValue<PageModel> _watchPage(String id) {
    if (id == widget.pageId) return ref.watch(pageEditorProvider(id));
    return ref.watch(previewPageProvider(id));
  }

  void _switchToPage(String targetPageId) {
    if (targetPageId == _selectedPageId) return;
    _popupTimer?.cancel();
    setState(() {
      _selectedPageId = targetPageId;
      _evaluatedPopupKey = null;
      _scrollTriggeredForPage = false;
      _showIntro = false;
      _showPopup = false;
    });
    if (_scrollController.hasClients) {
      _scrollController.jumpTo(0);
    }
  }

  void _schedulePopupEvaluation(PageModel page, SiteSettingsModel settings) {
    final popup = settings.popup;
    final evalKey =
        '${page.id}:${popup.enabled}:${popup.triggerCondition}:${popup.delaySeconds}:${popup.targetPages}';
    if (_evaluatedPopupKey == evalKey) return;
    _evaluatedPopupKey = evalKey;
    _popupTimer?.cancel();

    final extra = page.settings.extra ?? const <String, dynamic>{};
    final legacyPagePopup =
        (extra['popupMessage']?.toString().isNotEmpty ?? false) &&
        extra['showPopup'] == true;

    if (!popup.enabled) {
      if (legacyPagePopup) {
        WidgetsBinding.instance.addPostFrameCallback((_) {
          if (mounted) setState(() => _showPopup = true);
        });
      }
      return;
    }

    if (popup.targetPages == 'home_only' && !page.isHome) return;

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

  @override
  Widget build(BuildContext context) {
    final selectedId = _selectedPageId ?? widget.pageId;
    final pageValue = _watchPage(selectedId);
    final currentPage = ref
        .watch(pageEditorProvider(widget.pageId))
        .valueOrNull;
    final siteId = currentPage?.siteId ?? pageValue.valueOrNull?.siteId;
    final pages = siteId == null ? null : ref.watch(sitePagesProvider(siteId));

    return Scaffold(
      backgroundColor: const Color(0xFF0A1118),
      appBar: AppBar(
        title: const Text('Xem trước toàn trang · Bản nháp'),
        leading: IconButton(
          tooltip: 'Quay lại Studio',
          onPressed: () => context.go('/app/studio/page/${widget.pageId}'),
          icon: const Icon(Icons.arrow_back),
        ),
        actions: [
          if (siteId != null)
            TextButton.icon(
              onPressed: () => context.go(
                '/app/studio/site/$siteId/settings?returnPageId=${widget.pageId}',
              ),
              icon: const Icon(Icons.palette_outlined, size: 18),
              label: const Text('Theme & Cài đặt'),
            ),
          const SizedBox(width: 8),
          DropdownButtonHideUnderline(
            child: DropdownButton<StudioViewport>(
              value: _viewport,
              onChanged: (value) {
                if (value != null) setState(() => _viewport = value);
              },
              items: StudioViewport.values
                  .map(
                    (item) => DropdownMenuItem(
                      value: item,
                      child: Row(
                        children: [
                          Icon(item.icon, size: 18),
                          const SizedBox(width: 7),
                          Text(item.label),
                        ],
                      ),
                    ),
                  )
                  .toList(),
            ),
          ),
          const SizedBox(width: 8),
          IconButton(
            tooltip: 'Intro & Logo FX',
            onPressed: () => setState(() => _showIntro = true),
            icon: const Icon(Icons.auto_awesome_outlined),
          ),
          IconButton(
            tooltip: 'Mở thử Popup ngay',
            onPressed: () => setState(() => _showPopup = true),
            icon: const Icon(Icons.notifications_active_outlined),
          ),
          if (siteId != null)
            Padding(
              padding: const EdgeInsets.only(right: 12, left: 6),
              child: FilledButton.icon(
                style: FilledButton.styleFrom(
                  backgroundColor: const Color(0xFF0D9488),
                  foregroundColor: Colors.white,
                ),
                onPressed: () => showDialog<void>(
                  context: context,
                  builder: (_) => PublishPreflightDialog(
                    siteId: siteId,
                    activeEditorPageId: widget.pageId,
                  ),
                ),
                icon: const Icon(Icons.rocket_launch, size: 17),
                label: const Text('Publish'),
              ),
            ),
        ],
      ),
      body: pageValue.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, _) => EmptyStateView(
          title: 'Không tải được bản nháp',
          description: error.toString(),
          action: TextButton.icon(
            onPressed: () => ref.invalidate(previewPageProvider(selectedId)),
            icon: const Icon(Icons.refresh),
            label: const Text('Thử lại'),
          ),
        ),
        data: (page) {
          final siteSettings =
              ref.watch(siteSettingsProvider(page.siteId)).valueOrNull ??
              const SiteSettingsModel();
          _schedulePopupEvaluation(page, siteSettings);

          final siteTheme = siteSettings.theme;
          final siteThemeData = siteTheme.toThemeData();
          final isMobile = _viewport == StudioViewport.mobile;
          final leftMenuWidth = siteSettings.layout.leftMenuWidth.clamp(
            180.0,
            _viewport.width * 0.28,
          );
          final rightMenuWidth = siteSettings.layout.rightMenuWidth.clamp(
            180.0,
            _viewport.width * 0.28,
          );

          final extra = page.settings.extra ?? const <String, dynamic>{};
          final type = extra['pageType']?.toString() ?? 'blank';
          final legacyPopupText = extra['popupMessage']?.toString() ?? '';
          final transition = page.settings.transition;
          final duration = Duration(
            milliseconds: page.settings.transitionDurationMs.clamp(0, 5000),
          );

          final effectivePopup = siteSettings.popup.enabled
              ? siteSettings.popup
              : SitePopupConfig(
                  enabled: true,
                  title: 'Thông báo',
                  message: legacyPopupText,
                  ctaLabel: 'Đóng',
                );

          if (ref.read(selectedBusinessSiteIdProvider) != page.siteId) {
            WidgetsBinding.instance.addPostFrameCallback((_) {
              if (!mounted) return;
              if (ref.read(selectedBusinessSiteIdProvider) != page.siteId) {
                ref.read(selectedBusinessSiteIdProvider.notifier).state =
                    page.siteId;
              }
            });
          }

          return Stack(
            children: [
              Positioned.fill(
                child: Column(
                  children: [
                    if (pages != null)
                      pages.when(
                        loading: () => const LinearProgressIndicator(),
                        error: (error, _) => Padding(
                          padding: const EdgeInsets.all(8),
                          child: Text('Không tải được danh sách trang: $error'),
                        ),
                        data: (items) => SizedBox(
                          height: 46,
                          child: ListView(
                            scrollDirection: Axis.horizontal,
                            padding: const EdgeInsets.symmetric(horizontal: 14),
                            children: [
                              for (final item in items)
                                Padding(
                                  padding: const EdgeInsets.symmetric(
                                    horizontal: 5,
                                  ),
                                  child: ChoiceChip(
                                    label: Text(
                                      item['title']?.toString() ?? '',
                                    ),
                                    selected: item['id'] == selectedId,
                                    onSelected: (_) =>
                                        _switchToPage(item['id'].toString()),
                                  ),
                                ),
                            ],
                          ),
                        ),
                      ),
                    Expanded(
                      child: Center(
                        child: SingleChildScrollView(
                          controller: _scrollController,
                          padding: const EdgeInsets.all(24),
                          child: Theme(
                            data: siteThemeData,
                            child: DefaultTextStyle.merge(
                              style: TextStyle(color: siteTheme.text),
                              child: AnimatedContainer(
                                duration: const Duration(milliseconds: 180),
                                width: _viewport.width,
                                constraints: const BoxConstraints(
                                  maxWidth: 1440,
                                ),
                                decoration: BoxDecoration(
                                  color: siteTheme.background,
                                  borderRadius: BorderRadius.circular(12),
                                  boxShadow: const [
                                    BoxShadow(
                                      color: Color(0x66000000),
                                      blurRadius: 35,
                                      offset: Offset(0, 14),
                                    ),
                                  ],
                                ),
                                clipBehavior: Clip.antiAlias,
                                child: Column(
                                  crossAxisAlignment:
                                      CrossAxisAlignment.stretch,
                                  children: [
                                    SiteChromeHeader(
                                      siteId: page.siteId,
                                      compact: isMobile,
                                      onSelectPage: _switchToPage,
                                    ),
                                    IntrinsicHeight(
                                      child: Row(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.stretch,
                                        children: [
                                          if (siteSettings
                                                  .layout
                                                  .leftMenuEnabled &&
                                              !isMobile)
                                            SiteSideMenuPanel(
                                              siteId: page.siteId,
                                              width: leftMenuWidth,
                                              isLeft: true,
                                              onSelectPage: _switchToPage,
                                            ),
                                          Expanded(
                                            child: AnimatedSwitcher(
                                              duration: duration,
                                              transitionBuilder:
                                                  (child, animation) {
                                                    if (transition == 'slide') {
                                                      return SlideTransition(
                                                        position: Tween<Offset>(
                                                          begin: const Offset(
                                                            .06,
                                                            0,
                                                          ),
                                                          end: Offset.zero,
                                                        ).animate(animation),
                                                        child: FadeTransition(
                                                          opacity: animation,
                                                          child: child,
                                                        ),
                                                      );
                                                    }
                                                    return FadeTransition(
                                                      opacity: animation,
                                                      child: child,
                                                    );
                                                  },
                                              child: _RenderedPage(
                                                key: ValueKey(page.id),
                                                page: page,
                                              ),
                                            ),
                                          ),
                                          if (siteSettings
                                                  .layout
                                                  .rightMenuEnabled &&
                                              !isMobile)
                                            SiteSideMenuPanel(
                                              siteId: page.siteId,
                                              width: rightMenuWidth,
                                              isLeft: false,
                                              onSelectPage: _switchToPage,
                                            ),
                                        ],
                                      ),
                                    ),
                                    SiteChromeFooter(siteId: page.siteId),
                                  ],
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    if (type == 'intro')
                      const Padding(
                        padding: EdgeInsets.only(bottom: 12),
                        child: Text(
                          'Đây là trang Intro · hiệu ứng Logo FX có thể xem bằng nút ✨.',
                        ),
                      ),
                  ],
                ),
              ),
              if (_showIntro)
                _IntroFxOverlay(
                  onFinished: () => setState(() => _showIntro = false),
                ),
              if (_showPopup)
                SitePopupModal(
                  popup: effectivePopup,
                  theme: siteTheme,
                  onClose: () => setState(() => _showPopup = false),
                ),
            ],
          );
        },
      ),
    );
  }
}

class _RenderedPage extends StatelessWidget {
  const _RenderedPage({required this.page, super.key});

  final PageModel page;

  @override
  Widget build(BuildContext context) {
    final visibleSections = page.sections
        .where((section) => section.visible)
        .toList();
    if (visibleSections.isEmpty ||
        visibleSections.every((section) => section.children.isEmpty)) {
      return const SizedBox(
        height: 420,
        child: EmptyStateView(
          title: 'Trang nháp đang trống',
          description: 'Thêm khối trong Studio để xem nội dung tại đây.',
          icon: Icons.web_asset_outlined,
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
                        child:
                            BlockRegistry.get(
                              node.type,
                            )?.builder(node, context) ??
                            const SizedBox.shrink(),
                      ),
                    ),
              ],
            ),
          ),
      ],
    );
  }
}

class _IntroFxOverlay extends StatefulWidget {
  const _IntroFxOverlay({required this.onFinished});

  final VoidCallback onFinished;

  @override
  State<_IntroFxOverlay> createState() => _IntroFxOverlayState();
}

class _IntroFxOverlayState extends State<_IntroFxOverlay>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _scale;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    )..forward();
    _scale = CurvedAnimation(parent: _controller, curve: Curves.elasticOut);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Positioned.fill(
    child: Material(
      color: const Color(0xEE07131D),
      child: InkWell(
        onTap: widget.onFinished,
        child: Center(
          child: ScaleTransition(
            scale: _scale,
            child: const Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.waves_rounded, size: 76, color: Color(0xFF43D9C3)),
                SizedBox(height: 12),
                Text(
                  'Studio Sandbox',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 28,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                SizedBox(height: 8),
                Text(
                  'Chạm để tiếp tục',
                  style: TextStyle(color: Colors.white70),
                ),
              ],
            ),
          ),
        ),
      ),
    ),
  );
}
