import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/page_model.dart';
import '../../features/business_profile/profile_provider.dart';
import '../../shared/widgets/app_components.dart';
import 'block_registry.dart';
import 'editor_provider.dart';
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
  String? _selectedPageId;
  StudioViewport _viewport = StudioViewport.desktop;
  bool _showIntro = false;
  bool _showPopup = false;

  @override
  void initState() {
    super.initState();
    _selectedPageId = widget.pageId;
  }

  AsyncValue<PageModel> _watchPage(String id) {
    if (id == widget.pageId) return ref.watch(pageEditorProvider(id));
    return ref.watch(previewPageProvider(id));
  }

  @override
  Widget build(BuildContext context) {
    final selectedId = _selectedPageId ?? widget.pageId;
    final pageValue = _watchPage(selectedId);
    final currentPage = ref
        .watch(pageEditorProvider(widget.pageId))
        .valueOrNull;
    final siteId = currentPage?.siteId;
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
          const SizedBox(width: 12),
          IconButton(
            tooltip: 'Intro & Logo FX',
            onPressed: () => setState(() => _showIntro = true),
            icon: const Icon(Icons.auto_awesome_outlined),
          ),
          IconButton(
            tooltip: 'Xem popup',
            onPressed: () => setState(() => _showPopup = true),
            icon: const Icon(Icons.notifications_active_outlined),
          ),
        ],
      ),
      body: pageValue.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, stackTrace) => EmptyStateView(
          title: 'Không tải được bản nháp',
          description: error.toString(),
          action: TextButton.icon(
            onPressed: () => ref.invalidate(previewPageProvider(selectedId)),
            icon: const Icon(Icons.refresh),
            label: const Text('Thử lại'),
          ),
        ),
        data: (page) {
          final extra = page.settings.extra ?? const <String, dynamic>{};
          final type = extra['pageType']?.toString() ?? 'blank';
          final popupText = extra['popupMessage']?.toString() ?? '';
          final transition = page.settings.transition;
          final duration = Duration(
            milliseconds: page.settings.transitionDurationMs.clamp(0, 5000),
          );
          return Stack(
            children: [
              Positioned.fill(
                child: Column(
                  children: [
                    if (pages != null)
                      pages.when(
                        loading: () => const LinearProgressIndicator(),
                        error: (error, stackTrace) => Padding(
                          padding: const EdgeInsets.all(8),
                          child: Text('Không tải được danh sách trang: $error'),
                        ),
                        data: (items) => SizedBox(
                          height: 46,
                          child: ListView(
                            scrollDirection: Axis.horizontal,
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
                                    onSelected: (_) => setState(() {
                                      _selectedPageId = item['id'].toString();
                                      _showIntro = false;
                                      _showPopup = false;
                                    }),
                                  ),
                                ),
                            ],
                          ),
                        ),
                      ),
                    Expanded(
                      child: Center(
                        child: SingleChildScrollView(
                          padding: const EdgeInsets.all(24),
                          child: AnimatedContainer(
                            duration: const Duration(milliseconds: 180),
                            width: _viewport.width,
                            constraints: const BoxConstraints(maxWidth: 1440),
                            decoration: BoxDecoration(
                              color: Colors.white,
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
                              crossAxisAlignment: CrossAxisAlignment.stretch,
                              children: [
                                _SharedSiteHeader(siteId: page.siteId),
                                AnimatedSwitcher(
                                  duration: duration,
                                  transitionBuilder: (child, animation) {
                                    if (transition == 'slide') {
                                      return SlideTransition(
                                        position: Tween<Offset>(
                                          begin: const Offset(.06, 0),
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
                                _SharedSiteFooter(siteId: page.siteId),
                              ],
                            ),
                          ),
                        ),
                      ),
                    ),
                    if (type == 'intro')
                      Padding(
                        padding: const EdgeInsets.only(bottom: 12),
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
              if (_showPopup ||
                  popupText.isNotEmpty && extra['showPopup'] == true)
                _PreviewPopup(
                  message: popupText,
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

class _SharedSiteHeader extends ConsumerWidget {
  const _SharedSiteHeader({required this.siteId});

  final String siteId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pages = ref.watch(sitePagesProvider(siteId));
    final profile = ref.watch(businessProfileProvider);
    final title = profile.valueOrNull?['display_name']?.toString() ?? 'Website';
    return Material(
      color: const Color(0xFF0D2030),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
        child: Row(
          children: [
            const Icon(Icons.waves_rounded, color: Color(0xFF43D9C3)),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                title,
                style: const TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
            if (pages.hasValue)
              for (final page in pages.value!.where(
                (item) => item['slug'] != '',
              ))
                TextButton(
                  onPressed: null,
                  child: Text(
                    page['title']?.toString() ?? '',
                    style: const TextStyle(color: Colors.white70),
                  ),
                ),
          ],
        ),
      ),
    );
  }
}

class _SharedSiteFooter extends ConsumerWidget {
  const _SharedSiteFooter({required this.siteId});

  final String siteId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(businessProfileProvider);
    return Container(
      width: double.infinity,
      color: const Color(0xFF091722),
      padding: const EdgeInsets.all(24),
      child: profile.when(
        loading: () => const LinearProgressIndicator(),
        error: (error, stackTrace) => Text(
          'Không tải được thông tin footer: $error',
          style: const TextStyle(color: Colors.white70),
        ),
        data: (value) {
          if (value == null)
            return const Text(
              'Chưa cấu hình footer trong hồ sơ doanh nghiệp.',
              style: TextStyle(color: Colors.white70),
            );
          final name = value['display_name']?.toString() ?? '';
          final phone = value['phone']?.toString() ?? '';
          final email = value['email']?.toString() ?? '';
          return Wrap(
            spacing: 24,
            runSpacing: 12,
            children: [
              Text(
                name,
                style: const TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w700,
                ),
              ),
              if (phone.isNotEmpty)
                Text(phone, style: const TextStyle(color: Colors.white70)),
              if (email.isNotEmpty)
                Text(email, style: const TextStyle(color: Colors.white70)),
            ],
          );
        },
      ),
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
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: const [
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

class _PreviewPopup extends StatelessWidget {
  const _PreviewPopup({required this.message, required this.onClose});

  final String message;
  final VoidCallback onClose;

  @override
  Widget build(BuildContext context) => Positioned.fill(
    child: Material(
      color: Colors.black54,
      child: Center(
        child: AlertDialog(
          title: const Text('Thông báo'),
          content: Text(
            message.isEmpty
                ? 'Popup đang được xem trước trong bản nháp.'
                : message,
          ),
          actions: [TextButton(onPressed: onClose, child: const Text('Đóng'))],
        ),
      ),
    ),
  );
}
