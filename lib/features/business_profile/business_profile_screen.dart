import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/localization/generated/app_localizations.dart';
import '../../core/auth/auth_provider.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'profile_provider.dart';

class BusinessProfileScreen extends ConsumerStatefulWidget {
  const BusinessProfileScreen({super.key});

  @override
  ConsumerState<BusinessProfileScreen> createState() =>
      _BusinessProfileScreenState();
}

class _BusinessProfileScreenState extends ConsumerState<BusinessProfileScreen> {
  final _formKey = GlobalKey<FormState>();
  final _displayName = TextEditingController();
  final _legalName = TextEditingController();
  final _phone = TextEditingController();
  final _email = TextEditingController();
  final _address = TextEditingController();
  final _logoUrl = TextEditingController();
  final _brandColor = TextEditingController(text: '#43D9C3');
  final _services = TextEditingController();
  final _days = List.generate(7, _DayHours.new);
  String _industry = 'business';
  bool _initialized = false;
  String? _activeTenant;

  static const _industryOptions = {
    'restaurant': 'Nhà hàng',
    'beauty_salon': 'Beauty Salon',
    'market': 'Market / Bán lẻ',
    'pos_tech': 'POS & TECH',
    'business': 'Business',
    'design_coding': 'Design & Coding',
  };

  @override
  void dispose() {
    _displayName.dispose();
    _legalName.dispose();
    _phone.dispose();
    _email.dispose();
    _address.dispose();
    _logoUrl.dispose();
    _brandColor.dispose();
    _services.dispose();
    for (final day in _days) {
      day.dispose();
    }
    super.dispose();
  }

  void _populate(Map<String, dynamic>? profile) {
    if (_initialized || profile == null) return;
    _initialized = true;
    _displayName.text = profile['display_name']?.toString() ?? '';
    _legalName.text = profile['legal_name']?.toString() ?? '';
    _phone.text = profile['phone']?.toString() ?? '';
    _email.text = profile['email']?.toString() ?? '';
    final address = profile['address'];
    if (address is Map)
      _address.text = address['formattedAddress']?.toString() ?? '';
    final brand = profile['brand'];
    if (brand is Map) {
      _logoUrl.text = brand['logoUrl']?.toString() ?? '';
      _brandColor.text = brand['primaryColor']?.toString() ?? '#43D9C3';
    }
    final legal = profile['services_legal'];
    if (legal is Map) _services.text = legal['description']?.toString() ?? '';
    final industry = profile['industry']?.toString();
    if (_industryOptions.containsKey(industry)) _industry = industry!;
    final hours = profile['openingHours'];
    if (hours is List) {
      for (final item in hours) {
        if (item is! Map) continue;
        final index = item['weekday'];
        if (index is! int || index < 0 || index > 6) continue;
        _days[index]
          ..closed = item['is_closed'] == true
          ..opens.text = item['opens_at']?.toString().substring(0, 5) ?? '09:00'
          ..closes.text =
              item['closes_at']?.toString().substring(0, 5) ?? '18:00';
      }
    }
  }

  Future<void> _importFromMaps() async {
    final result = await showDialog<Map<String, dynamic>>(
      context: context,
      builder: (context) => const _GoogleMapsDialog(),
    );
    if (!mounted || result == null) return;
    setState(() {
      _displayName.text = result['name']?.toString() ?? _displayName.text;
      _address.text = result['formatted_address']?.toString() ?? _address.text;
      _phone.text = result['formatted_phone_number']?.toString() ?? _phone.text;
    });
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    final hours = _days
        .map(
          (day) => {
            'weekday': day.weekday,
            'opensAt': day.closed ? null : day.opens.text,
            'closesAt': day.closed ? null : day.closes.text,
            'isClosed': day.closed,
          },
        )
        .toList();
    try {
      await ref.read(businessProfileProvider.notifier).save({
        'displayName': _displayName.text.trim(),
        'legalName': _legalName.text.trim(),
        'industry': _industry,
        'phone': _phone.text.trim(),
        'email': _email.text.trim(),
        'address': {'formattedAddress': _address.text.trim()},
        'timezone': 'Asia/Ho_Chi_Minh',
        'brand': {
          'logoUrl': _logoUrl.text.trim(),
          'primaryColor': _brandColor.text.trim(),
        },
        'servicesLegal': {'description': _services.text.trim()},
        'openingHours': hours,
      });
      if (mounted) AppToast.show(context, 'Đã lưu hồ sơ doanh nghiệp.');
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppLocalizations.of(context)!;
    final tenantId = ref.watch(authProvider).valueOrNull?.tenantId;
    if (tenantId != _activeTenant) {
      _activeTenant = tenantId;
      _initialized = false;
    }
    final profile = ref.watch(businessProfileProvider);
    return profile.when(
      loading: () => const Padding(
        padding: EdgeInsets.all(24),
        child: Column(
          children: [
            SkeletonLoader(height: 44),
            SizedBox(height: 20),
            SkeletonLoader(height: 260),
          ],
        ),
      ),
      error: (error, _) => EmptyStateView(
        title: 'Không tải được hồ sơ',
        description: apiErrorMessage(error),
        action: AppButton(
          label: 'Thử lại',
          onPressed: () => ref.invalidate(businessProfileProvider),
        ),
      ),
      data: (value) {
        _populate(value);
        return Padding(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          strings.businessProfile,
                          style: Theme.of(context).textTheme.headlineMedium,
                        ),
                        const SizedBox(height: 5),
                        const Text(
                          'Thông tin điều khiển nội dung website và menu theo ngành.',
                        ),
                      ],
                    ),
                  ),
                  AppButton(
                    label: strings.save,
                    icon: Icons.save_outlined,
                    busy: profile.isLoading,
                    onPressed: _save,
                  ),
                ],
              ),
              const SizedBox(height: 20),
              Expanded(
                child: Form(
                  key: _formKey,
                  child: AppTabs(
                    tabs: const [
                      Tab(text: 'Doanh nghiệp'),
                      Tab(text: 'Giờ mở cửa'),
                      Tab(text: 'Dịch vụ & Pháp lý'),
                      Tab(text: 'Logo & Thương hiệu'),
                      Tab(text: 'Ngành & Giải pháp'),
                    ],
                    children: [
                      _BusinessTab(
                        displayName: _displayName,
                        legalName: _legalName,
                        phone: _phone,
                        email: _email,
                        address: _address,
                        onMapImport: _importFromMaps,
                      ),
                      _OpeningHoursTab(days: _days),
                      _ServicesTab(controller: _services),
                      _BrandTab(logoUrl: _logoUrl, color: _brandColor),
                      _IndustryTab(
                        value: _industry,
                        options: _industryOptions,
                        onChanged: (value) =>
                            setState(() => _industry = value ?? _industry),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}

class _BusinessTab extends StatelessWidget {
  const _BusinessTab({
    required this.displayName,
    required this.legalName,
    required this.phone,
    required this.email,
    required this.address,
    required this.onMapImport,
  });

  final TextEditingController displayName;
  final TextEditingController legalName;
  final TextEditingController phone;
  final TextEditingController email;
  final TextEditingController address;
  final VoidCallback onMapImport;

  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.only(top: 6, right: 4),
    children: [
      _SectionCard(
        title: 'Thông tin doanh nghiệp',
        child: LayoutBuilder(
          builder: (context, constraints) {
            final wide = constraints.maxWidth > 700;
            final fields = <Widget>[
              AppButton(
                label: 'Nhập từ Google Maps',
                icon: Icons.map_outlined,
                secondary: true,
                onPressed: onMapImport,
              ),
              AppTextField(
                controller: displayName,
                label: 'Tên hiển thị',
                validator: _required,
              ),
              AppTextField(controller: legalName, label: 'Tên pháp lý'),
              AppTextField(
                controller: phone,
                label: 'Điện thoại',
                keyboardType: TextInputType.phone,
              ),
              AppTextField(
                controller: email,
                label: 'Email',
                keyboardType: TextInputType.emailAddress,
              ),
              AppTextField(controller: address, label: 'Địa chỉ', maxLines: 2),
            ];
            return Wrap(
              spacing: 16,
              runSpacing: 16,
              children: fields
                  .map(
                    (field) => SizedBox(
                      width: wide
                          ? (constraints.maxWidth - 16) / 2
                          : constraints.maxWidth,
                      child: field,
                    ),
                  )
                  .toList(),
            );
          },
        ),
      ),
    ],
  );
}

class _GoogleMapsDialog extends ConsumerStatefulWidget {
  const _GoogleMapsDialog();

  @override
  ConsumerState<_GoogleMapsDialog> createState() => _GoogleMapsDialogState();
}

class _GoogleMapsDialogState extends ConsumerState<_GoogleMapsDialog> {
  final _query = TextEditingController();
  List<Map<String, dynamic>> _results = [];
  bool _loading = false;
  String? _error;

  @override
  void dispose() {
    _query.dispose();
    super.dispose();
  }

  Future<void> _search() async {
    if (_query.text.trim().isEmpty) return;
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .post<Map<String, dynamic>>(
            '/business-profile/google-maps',
            data: {'query': _query.text.trim()},
          );
      final values = response.data?['results'] as List<dynamic>? ?? const [];
      setState(
        () => _results = values
            .map((value) => Map<String, dynamic>.from(value as Map))
            .toList(),
      );
    } catch (error) {
      setState(() => _error = apiErrorMessage(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Nhập thông tin từ Google Maps'),
    content: SizedBox(
      width: 480,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _query,
                  onSubmitted: (_) => _search(),
                  decoration: const InputDecoration(
                    labelText: 'Tên hoặc địa chỉ doanh nghiệp',
                  ),
                ),
              ),
              const SizedBox(width: 8),
              IconButton(
                onPressed: _loading ? null : _search,
                icon: const Icon(Icons.search),
              ),
            ],
          ),
          if (_loading) const LinearProgressIndicator(),
          if (_error != null)
            Padding(
              padding: const EdgeInsets.only(top: 12),
              child: Text(
                _error!,
                style: TextStyle(color: Theme.of(context).colorScheme.error),
              ),
            ),
          if (!_loading && _results.isEmpty && _error == null)
            const Padding(
              padding: EdgeInsets.only(top: 16),
              child: Text('Nhập từ khóa để tìm doanh nghiệp.'),
            ),
          if (_results.isNotEmpty)
            Flexible(
              child: ListView.builder(
                shrinkWrap: true,
                itemCount: _results.length,
                itemBuilder: (context, index) {
                  final result = _results[index];
                  return ListTile(
                    leading: const Icon(Icons.place_outlined),
                    title: Text(result['name']?.toString() ?? 'Địa điểm'),
                    subtitle: Text(
                      result['formatted_address']?.toString() ?? '',
                    ),
                    onTap: () => Navigator.of(context).pop(result),
                  );
                },
              ),
            ),
        ],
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

class _OpeningHoursTab extends StatefulWidget {
  const _OpeningHoursTab({required this.days});
  final List<_DayHours> days;

  @override
  State<_OpeningHoursTab> createState() => _OpeningHoursTabState();
}

class _OpeningHoursTabState extends State<_OpeningHoursTab> {
  static const _names = [
    'Chủ nhật',
    'Thứ hai',
    'Thứ ba',
    'Thứ tư',
    'Thứ năm',
    'Thứ sáu',
    'Thứ bảy',
  ];

  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.only(top: 6, right: 4),
    children: [
      _SectionCard(
        title: 'Giờ hoạt động',
        child: Column(
          children: widget.days
              .map(
                (day) => Padding(
                  padding: const EdgeInsets.symmetric(vertical: 5),
                  child: Wrap(
                    crossAxisAlignment: WrapCrossAlignment.center,
                    spacing: 10,
                    runSpacing: 8,
                    children: [
                      SizedBox(width: 115, child: Text(_names[day.weekday])),
                      SizedBox(
                        width: 116,
                        child: TextField(
                          controller: day.opens,
                          enabled: !day.closed,
                          decoration: const InputDecoration(
                            labelText: 'Mở cửa',
                            hintText: '09:00',
                          ),
                        ),
                      ),
                      SizedBox(
                        width: 116,
                        child: TextField(
                          controller: day.closes,
                          enabled: !day.closed,
                          decoration: const InputDecoration(
                            labelText: 'Đóng cửa',
                            hintText: '18:00',
                          ),
                        ),
                      ),
                      Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Text('Đóng cửa'),
                          Switch(
                            value: day.closed,
                            onChanged: (value) =>
                                setState(() => day.closed = value),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              )
              .toList(),
        ),
      ),
    ],
  );
}

class _ServicesTab extends StatelessWidget {
  const _ServicesTab({required this.controller});
  final TextEditingController controller;

  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.only(top: 6, right: 4),
    children: [
      _SectionCard(
        title: 'Dịch vụ, chính sách & pháp lý',
        child: AppTextField(
          controller: controller,
          label: 'Mô tả dịch vụ và thông tin pháp lý',
          maxLines: 9,
          hint: 'Giới thiệu dịch vụ, mã số doanh nghiệp, điều khoản…',
        ),
      ),
    ],
  );
}

class _BrandTab extends StatelessWidget {
  const _BrandTab({required this.logoUrl, required this.color});
  final TextEditingController logoUrl;
  final TextEditingController color;

  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.only(top: 6, right: 4),
    children: [
      _SectionCard(
        title: 'Nhận diện thương hiệu',
        child: Column(
          children: [
            AppTextField(controller: logoUrl, label: 'URL logo'),
            const SizedBox(height: 16),
            AppTextField(controller: color, label: 'Màu thương hiệu (HEX)'),
            const SizedBox(height: 12),
            const Align(
              alignment: Alignment.centerLeft,
              child: Text('Logo có thể chọn từ Media Library sau khi tải lên.'),
            ),
          ],
        ),
      ),
    ],
  );
}

class _IndustryTab extends StatelessWidget {
  const _IndustryTab({
    required this.value,
    required this.options,
    required this.onChanged,
  });
  final String value;
  final Map<String, String> options;
  final ValueChanged<String?> onChanged;

  @override
  Widget build(BuildContext context) => ListView(
    padding: const EdgeInsets.only(top: 6, right: 4),
    children: [
      _SectionCard(
        title: 'Ngành nghề & giải pháp',
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            AppDropdown<String>(
              value: value,
              label: 'Ngành nghề',
              options: options.entries
                  .map(
                    (entry) => DropdownMenuItem(
                      value: entry.key,
                      child: Text(entry.value),
                    ),
                  )
                  .toList(),
              onChanged: onChanged,
            ),
            const SizedBox(height: 16),
            const Text(
              'Lưu hồ sơ sẽ cập nhật nhãn giải pháp trong sidebar ngay lập tức.',
            ),
            const SizedBox(height: 6),
            Text(
              'Mẫu được tối ưu cho ${options[value]}.',
              style: Theme.of(context).textTheme.bodySmall,
            ),
          ],
        ),
      ),
    ],
  );
}

class _SectionCard extends StatelessWidget {
  const _SectionCard({required this.title, required this.child});
  final String title;
  final Widget child;

  @override
  Widget build(BuildContext context) => Card(
    child: Padding(
      padding: const EdgeInsets.all(22),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: 20),
          child,
        ],
      ),
    ),
  );
}

class _DayHours {
  _DayHours(this.weekday);
  final int weekday;
  bool closed = true;
  final opens = TextEditingController(text: '09:00');
  final closes = TextEditingController(text: '18:00');

  void dispose() {
    opens.dispose();
    closes.dispose();
  }
}

String? _required(String? value) =>
    value == null || value.trim().isEmpty ? 'Bắt buộc nhập trường này.' : null;
