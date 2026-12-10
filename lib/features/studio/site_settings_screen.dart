import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/models/site_settings_model.dart';
import '../../core/network/api_client.dart';
import '../../features/business_profile/profile_provider.dart';
import '../../shared/widgets/app_components.dart';
import 'navigation_menu_tree_editor.dart';
import 'site_chrome_widgets.dart';
import 'site_settings_provider.dart';

class SiteSettingsScreen extends ConsumerStatefulWidget {
  const SiteSettingsScreen({
    required this.siteId,
    this.returnPageId,
    this.initialTab = 0,
    super.key,
  });

  final String siteId;
  final String? returnPageId;
  final int initialTab;

  @override
  ConsumerState<SiteSettingsScreen> createState() => _SiteSettingsScreenState();
}

class _SiteSettingsScreenState extends ConsumerState<SiteSettingsScreen> {
  SiteSettingsModel? _draft;
  bool _hydrated = false;
  bool _saving = false;
  bool _previewingPopup = false;

  void _hydrateOnce(SiteSettingsModel initial) {
    if (_hydrated) return;
    _draft = initial;
    _hydrated = true;
  }

  void _updateDraft(SiteSettingsModel next) {
    setState(() => _draft = next);
    ref.read(siteSettingsProvider(widget.siteId).notifier).previewDraft(next);
  }

  Future<void> _saveAll() async {
    final current = _draft;
    if (current == null) return;
    setState(() => _saving = true);
    try {
      await ref
          .read(siteSettingsProvider(widget.siteId).notifier)
          .save(current);
      if (mounted) {
        AppToast.show(
          context,
          'Đã lưu cài đặt Website & Theme và đồng bộ lên Canvas & Preview.',
        );
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  void _goBack() {
    final pageId = widget.returnPageId;
    if (pageId != null && pageId.isNotEmpty) {
      context.go('/app/studio/page/$pageId');
    } else {
      context.go('/app/studio');
    }
  }

  @override
  Widget build(BuildContext context) {
    final settingsAsync = ref.watch(siteSettingsProvider(widget.siteId));

    return Scaffold(
      appBar: AppBar(
        title: const Text('Cài đặt Website, Theme & Menu điều hướng'),
        leading: IconButton(
          tooltip: 'Quay lại',
          onPressed: _goBack,
          icon: const Icon(Icons.arrow_back),
        ),
        actions: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
            child: AppButton(
              label: 'Lưu cài đặt Website',
              icon: Icons.save_outlined,
              busy: _saving,
              onPressed: _draft == null ? null : _saveAll,
            ),
          ),
        ],
      ),
      body: settingsAsync.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, _) => EmptyStateView(
          title: 'Không tải được cài đặt Website',
          description: apiErrorMessage(error),
          icon: Icons.error_outline,
          action: AppButton(
            label: 'Thử lại',
            icon: Icons.refresh,
            onPressed: () =>
                ref.invalidate(siteSettingsProvider(widget.siteId)),
          ),
        ),
        data: (loaded) {
          _hydrateOnce(loaded);
          final draft = _draft ?? loaded;
          return Stack(
            children: [
              DefaultTabController(
                length: 4,
                initialIndex: widget.initialTab.clamp(0, 3),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    const Padding(
                      padding: EdgeInsets.symmetric(horizontal: 20),
                      child: TabBar(
                        isScrollable: true,
                        tabAlignment: TabAlignment.start,
                        tabs: [
                          Tab(
                            icon: Icon(Icons.palette_outlined),
                            text: 'Theme & Bố cục Menu',
                          ),
                          Tab(
                            icon: Icon(Icons.account_tree_outlined),
                            text: 'Menu điều hướng đa cấp',
                          ),
                          Tab(
                            icon: Icon(Icons.campaign_outlined),
                            text: 'Cấu hình Popup',
                          ),
                          Tab(
                            icon: Icon(Icons.contact_mail_outlined),
                            text: 'Liên hệ Footer',
                          ),
                        ],
                      ),
                    ),
                    const Divider(height: 1),
                    Expanded(
                      child: TabBarView(
                        children: [
                          _ThemeAndLayoutTab(
                            theme: draft.theme,
                            layout: draft.layout,
                            onThemeChanged: (nextTheme) =>
                                _updateDraft(draft.copyWith(theme: nextTheme)),
                            onLayoutChanged: (nextLayout) => _updateDraft(
                              draft.copyWith(layout: nextLayout),
                            ),
                          ),
                          Padding(
                            padding: const EdgeInsets.all(24),
                            child: NavigationMenuTreeEditor(
                              siteId: widget.siteId,
                            ),
                          ),
                          _PopupSettingsTab(
                            popup: draft.popup,
                            onChanged: (nextPopup) =>
                                _updateDraft(draft.copyWith(popup: nextPopup)),
                            onPreviewPopup: () =>
                                setState(() => _previewingPopup = true),
                          ),
                          _FooterContactTab(
                            footer: draft.footer,
                            onChanged: (nextFooter) => _updateDraft(
                              draft.copyWith(footer: nextFooter),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              if (_previewingPopup)
                SitePopupModal(
                  popup: draft.popup,
                  theme: draft.theme,
                  onClose: () => setState(() => _previewingPopup = false),
                ),
            ],
          );
        },
      ),
    );
  }
}

class _ThemeAndLayoutTab extends StatelessWidget {
  const _ThemeAndLayoutTab({
    required this.theme,
    required this.layout,
    required this.onThemeChanged,
    required this.onLayoutChanged,
  });

  final SiteThemeConfig theme;
  final SiteLayoutConfig layout;
  final ValueChanged<SiteThemeConfig> onThemeChanged;
  final ValueChanged<SiteLayoutConfig> onLayoutChanged;

  static const List<String> _swatches = [
    '#087E79',
    '#43D9C3',
    '#2563EB',
    '#9D4EDD',
    '#B85D19',
    '#15803D',
    '#E05260',
    '#F59E0B',
    '#07131F',
    '#0D2030',
    '#F4F8FA',
    '#FFFFFF',
    '#172B3A',
    '#EAF4F7',
  ];

  void _switchMode(String nextMode) {
    final isDark = nextMode == 'dark';
    final preset = SiteThemeConfig.defaults(dark: isDark);
    onThemeChanged(
      theme.copyWith(
        mode: nextMode,
        backgroundColor: preset.backgroundColor,
        textColor: preset.textColor,
      ),
    );
  }

  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.all(24),
    children: [
      Wrap(
        spacing: 24,
        runSpacing: 24,
        children: [
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 620),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(20),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Chế độ Sáng / Tối & Bảng màu toàn cục',
                      style: Theme.of(context).textTheme.titleMedium,
                    ),
                    const SizedBox(height: 14),
                    SegmentedButton<String>(
                      segments: const [
                        ButtonSegment(
                          value: 'light',
                          label: Text('Light Mode (Tông sáng)'),
                          icon: Icon(Icons.light_mode_outlined),
                        ),
                        ButtonSegment(
                          value: 'dark',
                          label: Text('Dark Mode (Tông tối)'),
                          icon: Icon(Icons.dark_mode_outlined),
                        ),
                      ],
                      selected: {theme.mode},
                      onSelectionChanged: (set) {
                        if (set.isNotEmpty) _switchMode(set.first);
                      },
                    ),
                    const SizedBox(height: 20),
                    _HexColorField(
                      label: 'Màu chủ đạo (Primary)',
                      hexValue: theme.primaryColor,
                      swatches: _swatches,
                      onChanged: (hex) =>
                          onThemeChanged(theme.copyWith(primaryColor: hex)),
                    ),
                    const SizedBox(height: 14),
                    _HexColorField(
                      label: 'Màu nhấn phụ (Secondary)',
                      hexValue: theme.secondaryColor,
                      swatches: _swatches,
                      onChanged: (hex) =>
                          onThemeChanged(theme.copyWith(secondaryColor: hex)),
                    ),
                    const SizedBox(height: 14),
                    _HexColorField(
                      label: 'Màu nền trang (Background)',
                      hexValue: theme.backgroundColor,
                      swatches: _swatches,
                      onChanged: (hex) =>
                          onThemeChanged(theme.copyWith(backgroundColor: hex)),
                    ),
                    const SizedBox(height: 14),
                    _HexColorField(
                      label: 'Màu văn bản chính (Text)',
                      hexValue: theme.textColor,
                      swatches: _swatches,
                      onChanged: (hex) =>
                          onThemeChanged(theme.copyWith(textColor: hex)),
                    ),
                  ],
                ),
              ),
            ),
          ),
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 460),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                _LivePalettePreviewCard(theme: theme),
                const SizedBox(height: 20),
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(20),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Độ rộng Menu Trái & Phải',
                          style: Theme.of(context).textTheme.titleMedium,
                        ),
                        const SizedBox(height: 6),
                        Text(
                          'Điều chỉnh độ rộng panel trái/phải trong Studio và menu dọc trên Canvas & Preview.',
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                        const SizedBox(height: 16),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            const Text('Độ rộng Menu trái'),
                            Text(
                              '${layout.leftMenuWidth.round()} px',
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ],
                        ),
                        Slider(
                          value: layout.leftMenuWidth.clamp(180, 520),
                          min: 180,
                          max: 520,
                          divisions: 34,
                          onChanged: (val) => onLayoutChanged(
                            layout.copyWith(leftMenuWidth: val),
                          ),
                        ),
                        SwitchListTile(
                          contentPadding: EdgeInsets.zero,
                          title: const Text(
                            'Hiển thị Menu dọc bên trái trên Website',
                          ),
                          value: layout.leftMenuEnabled,
                          onChanged: (val) => onLayoutChanged(
                            layout.copyWith(leftMenuEnabled: val),
                          ),
                        ),
                        const Divider(height: 20),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            const Text('Độ rộng Menu phải'),
                            Text(
                              '${layout.rightMenuWidth.round()} px',
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ],
                        ),
                        Slider(
                          value: layout.rightMenuWidth.clamp(220, 520),
                          min: 220,
                          max: 520,
                          divisions: 30,
                          onChanged: (val) => onLayoutChanged(
                            layout.copyWith(rightMenuWidth: val),
                          ),
                        ),
                        SwitchListTile(
                          contentPadding: EdgeInsets.zero,
                          title: const Text(
                            'Hiển thị Menu dọc bên phải trên Website',
                          ),
                          value: layout.rightMenuEnabled,
                          onChanged: (val) => onLayoutChanged(
                            layout.copyWith(rightMenuEnabled: val),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    ],
  );
}

class _HexColorField extends StatefulWidget {
  const _HexColorField({
    required this.label,
    required this.hexValue,
    required this.swatches,
    required this.onChanged,
  });

  final String label;
  final String hexValue;
  final List<String> swatches;
  final ValueChanged<String> onChanged;

  @override
  State<_HexColorField> createState() => _HexColorFieldState();
}

class _HexColorFieldState extends State<_HexColorField> {
  late final TextEditingController _controller;

  @override
  void initState() {
    super.initState();
    _controller = TextEditingController(text: widget.hexValue);
  }

  @override
  void didUpdateWidget(covariant _HexColorField oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.hexValue != widget.hexValue &&
        _controller.text.toUpperCase() != widget.hexValue.toUpperCase()) {
      _controller.text = widget.hexValue;
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final parsed = parseSiteHexColor(widget.hexValue, Colors.teal);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Container(
              width: 34,
              height: 34,
              decoration: BoxDecoration(
                color: parsed,
                borderRadius: BorderRadius.circular(9),
                border: Border.all(color: Theme.of(context).dividerColor),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: TextField(
                controller: _controller,
                decoration: InputDecoration(
                  isDense: true,
                  labelText: widget.label,
                  hintText: '#RRGGBB',
                ),
                onChanged: (val) {
                  final clean = val.trim().toUpperCase();
                  final formatted = clean.startsWith('#') ? clean : '#$clean';
                  if (RegExp(r'^#([0-9A-F]{6}|[0-9A-F]{8})$').hasMatch(
                    formatted,
                  )) {
                    widget.onChanged(formatted);
                  }
                },
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            for (final swatch in widget.swatches)
              InkWell(
                borderRadius: BorderRadius.circular(14),
                onTap: () {
                  _controller.text = swatch;
                  widget.onChanged(swatch);
                },
                child: Container(
                  width: 22,
                  height: 22,
                  decoration: BoxDecoration(
                    color: parseSiteHexColor(swatch, Colors.grey),
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: widget.hexValue.toUpperCase() == swatch
                          ? Theme.of(context).colorScheme.primary
                          : Colors.black26,
                      width: widget.hexValue.toUpperCase() == swatch ? 2.5 : 1,
                    ),
                  ),
                ),
              ),
          ],
        ),
      ],
    );
  }
}

class _LivePalettePreviewCard extends StatelessWidget {
  const _LivePalettePreviewCard({required this.theme});
  final SiteThemeConfig theme;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(22),
    decoration: BoxDecoration(
      color: theme.background,
      borderRadius: BorderRadius.circular(18),
      border: Border.all(color: theme.primary.withValues(alpha: 0.4)),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Icon(Icons.waves_rounded, color: theme.primary),
            const SizedBox(width: 8),
            Text(
              'Xem trước Bảng màu Website',
              style: TextStyle(
                color: theme.text,
                fontWeight: FontWeight.w700,
                fontSize: 16,
              ),
            ),
          ],
        ),
        const SizedBox(height: 10),
        Text(
          'Mọi thay đổi màu Primary, Secondary, Background, Text được đồng bộ trực tiếp lên Canvas và màn hình Xem trước.',
          style: TextStyle(
            color: theme.text.withValues(alpha: 0.8),
            fontSize: 13,
            height: 1.45,
          ),
        ),
        const SizedBox(height: 16),
        Wrap(
          spacing: 10,
          children: [
            FilledButton(
              style: FilledButton.styleFrom(
                backgroundColor: theme.primary,
                foregroundColor: Colors.white,
              ),
              onPressed: () {},
              child: const Text('Nút Primary'),
            ),
            OutlinedButton(
              style: OutlinedButton.styleFrom(
                foregroundColor: theme.secondary,
                side: BorderSide(color: theme.secondary),
              ),
              onPressed: () {},
              child: const Text('Nhấn Secondary'),
            ),
          ],
        ),
      ],
    ),
  );
}

class _PopupSettingsTab extends StatefulWidget {
  const _PopupSettingsTab({
    required this.popup,
    required this.onChanged,
    required this.onPreviewPopup,
  });

  final SitePopupConfig popup;
  final ValueChanged<SitePopupConfig> onChanged;
  final VoidCallback onPreviewPopup;

  @override
  State<_PopupSettingsTab> createState() => _PopupSettingsTabState();
}

class _PopupSettingsTabState extends State<_PopupSettingsTab> {
  late final TextEditingController _titleController;
  late final TextEditingController _messageController;
  late final TextEditingController _ctaLabelController;
  late final TextEditingController _ctaUrlController;

  @override
  void initState() {
    super.initState();
    _titleController = TextEditingController(text: widget.popup.title);
    _messageController = TextEditingController(text: widget.popup.message);
    _ctaLabelController = TextEditingController(text: widget.popup.ctaLabel);
    _ctaUrlController = TextEditingController(text: widget.popup.ctaUrl);
  }

  @override
  void dispose() {
    _titleController.dispose();
    _messageController.dispose();
    _ctaLabelController.dispose();
    _ctaUrlController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final popup = widget.popup;
    return ListView(
      padding: const EdgeInsets.all(24),
      children: [
        Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 720),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(22),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: SwitchListTile(
                            contentPadding: EdgeInsets.zero,
                            title: const Text('Kích hoạt Popup thông báo / ưu đãi'),
                            subtitle: Text(popup.triggerLabel),
                            value: popup.enabled,
                            onChanged: (val) => widget.onChanged(
                              popup.copyWith(enabled: val),
                            ),
                          ),
                        ),
                        AppButton(
                          label: 'Xem thử Popup',
                          icon: Icons.visibility_outlined,
                          secondary: true,
                          onPressed: widget.onPreviewPopup,
                        ),
                      ],
                    ),
                    const Divider(height: 26),
                    AppTextField(
                      controller: _titleController,
                      label: 'Tiêu đề Popup',
                      onChanged: (val) =>
                          widget.onChanged(popup.copyWith(title: val)),
                    ),
                    const SizedBox(height: 14),
                    AppTextField(
                      controller: _messageController,
                      label: 'Nội dung thông điệp',
                      maxLines: 3,
                      onChanged: (val) =>
                          widget.onChanged(popup.copyWith(message: val)),
                    ),
                    const SizedBox(height: 14),
                    Row(
                      children: [
                        Expanded(
                          child: AppTextField(
                            controller: _ctaLabelController,
                            label: 'Nhãn nút hành động (CTA)',
                            onChanged: (val) =>
                                widget.onChanged(popup.copyWith(ctaLabel: val)),
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: AppTextField(
                            controller: _ctaUrlController,
                            label: 'Đường dẫn khi nhấn nút',
                            hint: '#lien-he hoặc https://...',
                            onChanged: (val) =>
                                widget.onChanged(popup.copyWith(ctaUrl: val)),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 18),
                    Row(
                      children: [
                        Expanded(
                          child: AppDropdown<String>(
                            value: popup.triggerCondition,
                            label: 'Điều kiện hiển thị Popup',
                            options: const [
                              DropdownMenuItem(
                                value: 'immediate',
                                child: Text('Hiển thị ngay khi mở trang'),
                              ),
                              DropdownMenuItem(
                                value: 'after_delay',
                                child: Text('Sau thời gian chờ (giây)'),
                              ),
                              DropdownMenuItem(
                                value: 'on_scroll',
                                child: Text('Khi người dùng cuộn trang ≥ 30%'),
                              ),
                              DropdownMenuItem(
                                value: 'once_per_session',
                                child: Text('Chỉ 1 lần duy nhất mỗi phiên'),
                              ),
                            ],
                            onChanged: (val) {
                              if (val != null) {
                                widget.onChanged(
                                  popup.copyWith(triggerCondition: val),
                                );
                              }
                            },
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: AppDropdown<String>(
                            value: popup.targetPages,
                            label: 'Phạm vi trang áp dụng',
                            options: const [
                              DropdownMenuItem(
                                value: 'all',
                                child: Text('Tất cả các trang'),
                              ),
                              DropdownMenuItem(
                                value: 'home_only',
                                child: Text('Chỉ hiển thị ở Trang chủ'),
                              ),
                            ],
                            onChanged: (val) {
                              if (val != null) {
                                widget.onChanged(
                                  popup.copyWith(targetPages: val),
                                );
                              }
                            },
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 18),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text('Thời gian trễ trước khi mở Popup'),
                        Text(
                          '${popup.delaySeconds} giây',
                          style: const TextStyle(fontWeight: FontWeight.w700),
                        ),
                      ],
                    ),
                    Slider(
                      value: popup.delaySeconds.toDouble().clamp(0, 60),
                      min: 0,
                      max: 60,
                      divisions: 60,
                      onChanged: (val) => widget.onChanged(
                        popup.copyWith(delaySeconds: val.round()),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _FooterContactTab extends ConsumerStatefulWidget {
  const _FooterContactTab({required this.footer, required this.onChanged});

  final SiteFooterConfig footer;
  final ValueChanged<SiteFooterConfig> onChanged;

  @override
  ConsumerState<_FooterContactTab> createState() => _FooterContactTabState();
}

class _FooterContactTabState extends ConsumerState<_FooterContactTab> {
  late final TextEditingController _companyController;
  late final TextEditingController _taglineController;
  late final TextEditingController _phoneController;
  late final TextEditingController _emailController;
  late final TextEditingController _addressController;
  late final TextEditingController _hoursController;
  late final TextEditingController _facebookController;
  late final TextEditingController _zaloController;
  late final TextEditingController _copyrightController;

  @override
  void initState() {
    super.initState();
    final f = widget.footer;
    _companyController = TextEditingController(text: f.companyName);
    _taglineController = TextEditingController(text: f.tagline);
    _phoneController = TextEditingController(text: f.phone);
    _emailController = TextEditingController(text: f.email);
    _addressController = TextEditingController(text: f.address);
    _hoursController = TextEditingController(text: f.workingHours);
    _facebookController = TextEditingController(text: f.facebookUrl);
    _zaloController = TextEditingController(text: f.zaloUrl);
    _copyrightController = TextEditingController(text: f.copyrightText);
  }

  @override
  void dispose() {
    _companyController.dispose();
    _taglineController.dispose();
    _phoneController.dispose();
    _emailController.dispose();
    _addressController.dispose();
    _hoursController.dispose();
    _facebookController.dispose();
    _zaloController.dispose();
    _copyrightController.dispose();
    super.dispose();
  }

  void _syncFromBusinessProfile() {
    final profile = ref.read(businessProfileProvider).valueOrNull;
    if (profile == null) {
      AppToast.show(
        context,
        'Chưa tải được dữ liệu từ Hồ sơ doanh nghiệp.',
        error: true,
      );
      return;
    }
    final name = profile['display_name']?.toString() ?? widget.footer.companyName;
    final phone = profile['phone']?.toString() ?? widget.footer.phone;
    final email = profile['email']?.toString() ?? widget.footer.email;
    var address = widget.footer.address;
    if (profile['address'] is Map) {
      final addrMap = Map<String, dynamic>.from(profile['address'] as Map);
      final formatted = [
        addrMap['street'],
        addrMap['district'],
        addrMap['city'],
      ].where((e) => e != null && e.toString().trim().isNotEmpty).join(', ');
      if (formatted.isNotEmpty) address = formatted;
    }

    _companyController.text = name;
    _phoneController.text = phone;
    _emailController.text = email;
    _addressController.text = address;
    _copyrightController.text = '© 2026 $name. All rights reserved.';

    widget.onChanged(
      widget.footer.copyWith(
        companyName: name,
        phone: phone,
        email: email,
        address: address,
        copyrightText: _copyrightController.text,
      ),
    );
    AppToast.show(context, 'Đã điền thông tin từ Hồ sơ doanh nghiệp.');
  }

  @override
  Widget build(BuildContext context) {
    final footer = widget.footer;
    return ListView(
      padding: const EdgeInsets.all(24),
      children: [
        Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 760),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(22),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Wrap(
                      alignment: WrapAlignment.spaceBetween,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      spacing: 12,
                      runSpacing: 10,
                      children: [
                        Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Switch(
                              value: footer.enabled,
                              onChanged: (val) => widget.onChanged(
                                footer.copyWith(enabled: val),
                              ),
                            ),
                            const SizedBox(width: 8),
                            Text(
                              'Hiển thị Footer liên hệ toàn trang',
                              style: Theme.of(context).textTheme.titleSmall,
                            ),
                          ],
                        ),
                        AppButton(
                          label: 'Lấy từ Hồ sơ doanh nghiệp',
                          icon: Icons.sync,
                          secondary: true,
                          onPressed: _syncFromBusinessProfile,
                        ),
                      ],
                    ),
                    const Divider(height: 26),
                    Row(
                      children: [
                        Expanded(
                          child: AppTextField(
                            controller: _companyController,
                            label: 'Tên thương hiệu / Doanh nghiệp',
                            onChanged: (val) => widget.onChanged(
                              footer.copyWith(companyName: val),
                            ),
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: AppTextField(
                            controller: _hoursController,
                            label: 'Giờ mở cửa / Làm việc',
                            onChanged: (val) => widget.onChanged(
                              footer.copyWith(workingHours: val),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 14),
                    AppTextField(
                      controller: _taglineController,
                      label: 'Mô tả ngắn / Slogan dưới chân trang',
                      maxLines: 2,
                      onChanged: (val) =>
                          widget.onChanged(footer.copyWith(tagline: val)),
                    ),
                    const SizedBox(height: 14),
                    Row(
                      children: [
                        Expanded(
                          child: AppTextField(
                            controller: _phoneController,
                            label: 'Số điện thoại / Hotline',
                            keyboardType: TextInputType.phone,
                            onChanged: (val) =>
                                widget.onChanged(footer.copyWith(phone: val)),
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: AppTextField(
                            controller: _emailController,
                            label: 'Email liên hệ',
                            keyboardType: TextInputType.emailAddress,
                            onChanged: (val) =>
                                widget.onChanged(footer.copyWith(email: val)),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 14),
                    AppTextField(
                      controller: _addressController,
                      label: 'Địa chỉ liên hệ',
                      onChanged: (val) =>
                          widget.onChanged(footer.copyWith(address: val)),
                    ),
                    const SizedBox(height: 14),
                    Row(
                      children: [
                        Expanded(
                          child: AppTextField(
                            controller: _facebookController,
                            label: 'Liên kết Facebook',
                            hint: 'https://facebook.com/...',
                            onChanged: (val) => widget.onChanged(
                              footer.copyWith(facebookUrl: val),
                            ),
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: AppTextField(
                            controller: _zaloController,
                            label: 'Liên kết Zalo',
                            hint: 'https://zalo.me/...',
                            onChanged: (val) =>
                                widget.onChanged(footer.copyWith(zaloUrl: val)),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 14),
                    AppTextField(
                      controller: _copyrightController,
                      label: 'Dòng bản quyền (Copyright)',
                      onChanged: (val) => widget.onChanged(
                        footer.copyWith(copyrightText: val),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}
