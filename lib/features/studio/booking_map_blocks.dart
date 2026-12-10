import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import '../../features/business_profile/profile_provider.dart';
import '../../shared/widgets/app_components.dart';
import 'block_types.dart';
import 'responsive_block.dart';

abstract final class BookingMapBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'booking_form': _definition(
      type: 'booking_form',
      label: 'Form đặt lịch',
      icon: Icons.event_available_outlined,
      mode: 'booking',
    ),
    'google_map': _definition(
      type: 'google_map',
      label: 'Bản đồ Google Maps',
      icon: Icons.map_outlined,
      mode: 'map',
    ),
    'contact_card': _definition(
      type: 'contact_card',
      label: 'Thông tin liên hệ',
      icon: Icons.contact_phone_outlined,
      mode: 'contact',
    ),
    'business_hours': _definition(
      type: 'business_hours',
      label: 'Giờ hoạt động',
      icon: Icons.schedule_outlined,
      mode: 'hours',
    ),
    'contact_form': _definition(
      type: 'contact_form',
      label: 'Form liên hệ',
      icon: Icons.mark_email_unread_outlined,
      mode: 'contact_form',
    ),
  };

  static BlockDefinition _definition({
    required String type,
    required String label,
    required IconData icon,
    required String mode,
  }) => BlockDefinition(
    type: type,
    label: label,
    category: '08 · Đặt lịch & Map',
    icon: icon,
    defaultProps: {
      'title': label,
      'description': '',
      'mapQuery': '',
      'mapZoom': 14,
      'buttonLabel': mode == 'booking' ? 'Gửi yêu cầu đặt lịch' : 'Gửi liên hệ',
      'successMessage': 'Đã gửi yêu cầu.',
    },
    defaultStyle: const BlockStyle(
      backgroundColor: '#0D2030',
      foregroundColor: '#EAF4F7',
      borderColor: '#244253',
      borderWidth: 1,
      borderRadius: 16,
      padding: BlockSpacing(top: 24, right: 22, bottom: 24, left: 22),
    ),
    defaultResponsive: const ResponsiveStyle(
      mobile: BlockStyle(
        padding: BlockSpacing(top: 16, right: 12, bottom: 16, left: 12),
      ),
    ),
    propertySchema: const [
      BlockProperty(key: 'title', label: 'Tiêu đề', kind: PropertyKind.text),
      BlockProperty(
        key: 'description',
        label: 'Mô tả',
        kind: PropertyKind.multiline,
      ),
      BlockProperty(
        key: 'mapQuery',
        label: 'Địa chỉ tìm trên Google Maps',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'mapZoom',
        label: 'Mức zoom bản đồ',
        kind: PropertyKind.number,
        min: 8,
        max: 20,
        defaultValue: 14,
      ),
      BlockProperty(
        key: 'buttonLabel',
        label: 'Nhãn nút gửi',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'successMessage',
        label: 'Thông báo gửi thành công',
        kind: PropertyKind.text,
      ),
      BlockProperty(
        key: 'backgroundColor',
        label: 'Màu nền',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#0D2030',
      ),
      BlockProperty(
        key: 'foregroundColor',
        label: 'Màu chữ',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#EAF4F7',
      ),
      BlockProperty(
        key: 'borderRadius',
        label: 'Bo góc',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 48,
        defaultValue: 16,
      ),
      BlockProperty(
        key: 'padding',
        label: 'Khoảng cách',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 80,
        defaultValue: 24,
      ),
    ],
    builder: (node, context) => BookingMapBlock(node: node, mode: mode),
  );
}

class BookingMapBlock extends ConsumerWidget {
  const BookingMapBlock({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context, WidgetRef ref) => ResponsiveBlock(
    node: node,
    builder: (context, node, width) {
      final content = switch (mode) {
        'booking' => _BookingForm(node: node),
        'map' => _GoogleMapCard(node: node),
        'contact' => _ProfileContactCard(node: node),
        'hours' => const _OpeningHoursCard(),
        'contact_form' => _ContactForm(node: node),
        _ => const SizedBox.shrink(),
      };
      return Container(
        width: double.infinity,
        padding: blockPadding(node, fallback: 22),
        decoration: BoxDecoration(
          color: blockColor(
            node.style.backgroundColor,
            const Color(0xFF0D2030),
          ),
          borderRadius: BorderRadius.circular(node.style.borderRadius ?? 16),
          border: Border.all(
            color: blockColor(
              node.style.borderColor,
              Theme.of(context).dividerColor,
            ),
            width: node.style.borderWidth ?? 1,
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if ((node.props['title']?.toString() ?? '').isNotEmpty)
              Text(
                node.props['title'].toString(),
                style: TextStyle(
                  color: blockColor(
                    node.style.foregroundColor,
                    Theme.of(context).colorScheme.onSurface,
                  ),
                  fontSize: node.style.fontSize ?? 24,
                  fontWeight: FontWeight.w700,
                ),
              ),
            if ((node.props['description']?.toString() ?? '').isNotEmpty) ...[
              const SizedBox(height: 6),
              Text(node.props['description'].toString()),
            ],
            if ((node.props['title']?.toString() ?? '').isNotEmpty)
              const SizedBox(height: 14),
            content,
          ],
        ),
      );
    },
  );
}

class _ProfileContactCard extends ConsumerWidget {
  const _ProfileContactCard();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(businessProfileProvider);
    return profile.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => _ProfileError(
        error: error,
        onRetry: () => ref.invalidate(businessProfileProvider),
      ),
      data: (value) {
        if (value == null) {
          return const EmptyStateView(
            title: 'Chưa có hồ sơ doanh nghiệp',
            icon: Icons.store_outlined,
          );
        }
        final name = _profileValue(value, 'display_name');
        final phone = _profileValue(value, 'phone');
        final email = _profileValue(value, 'email');
        final address = value['address'];
        final formattedAddress = address is Map
            ? address['formattedAddress']?.toString() ?? ''
            : '';
        return Column(
          children: [
            if (name.isNotEmpty)
              ListTile(
                leading: const Icon(Icons.storefront_outlined),
                title: Text(name),
              ),
            if (phone.isNotEmpty)
              ListTile(
                leading: const Icon(Icons.phone_outlined),
                title: Text(phone),
              ),
            if (email.isNotEmpty)
              ListTile(
                leading: const Icon(Icons.email_outlined),
                title: Text(email),
              ),
            if (formattedAddress.isNotEmpty)
              ListTile(
                leading: const Icon(Icons.location_on_outlined),
                title: Text(formattedAddress),
              ),
            if (name.isEmpty &&
                phone.isEmpty &&
                email.isEmpty &&
                formattedAddress.isEmpty)
              const EmptyStateView(
                title: 'Chưa nhập thông tin liên hệ',
                description: 'Cập nhật hồ sơ doanh nghiệp để hiển thị tại đây.',
              ),
          ],
        );
      },
    );
  }
}

class _OpeningHoursCard extends ConsumerWidget {
  const _OpeningHoursCard();

  static const _weekdays = [
    'Chủ nhật',
    'Thứ hai',
    'Thứ ba',
    'Thứ tư',
    'Thứ năm',
    'Thứ sáu',
    'Thứ bảy',
  ];

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(businessProfileProvider);
    return profile.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => _ProfileError(
        error: error,
        onRetry: () => ref.invalidate(businessProfileProvider),
      ),
      data: (value) {
        final hours = value?['openingHours'];
        if (hours is! List || hours.isEmpty) {
          return const EmptyStateView(
            title: 'Chưa cấu hình giờ hoạt động',
            description: 'Cập nhật giờ mở cửa trong hồ sơ doanh nghiệp.',
            icon: Icons.schedule_outlined,
          );
        }
        final byDay = <int, Map<String, dynamic>>{};
        for (final item in hours.whereType<Map>()) {
          final day = item['weekday'];
          if (day is int) byDay[day] = Map<String, dynamic>.from(item);
        }
        return Column(
          children: [
            for (var day = 0; day < 7; day++)
              ListTile(
                dense: true,
                contentPadding: EdgeInsets.zero,
                title: Text(_weekdays[day]),
                trailing: Text(_formatHours(byDay[day])),
              ),
          ],
        );
      },
    );
  }
}

class _GoogleMapCard extends ConsumerWidget {
  const _GoogleMapCard({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(businessProfileProvider);
    return profile.when(
      loading: () => const SizedBox(
        height: 160,
        child: Center(child: CircularProgressIndicator()),
      ),
      error: (error, stackTrace) => _ProfileError(
        error: error,
        onRetry: () => ref.invalidate(businessProfileProvider),
      ),
      data: (value) {
        final addressValue = value?['address'];
        final savedAddress = addressValue is Map
            ? addressValue['formattedAddress']?.toString() ?? ''
            : '';
        final query = node.props['mapQuery']?.toString().trim() ?? '';
        final location = query.isNotEmpty ? query : savedAddress;
        if (location.isEmpty) {
          return const EmptyStateView(
            title: 'Chưa có địa chỉ bản đồ',
            description:
                'Nhập địa chỉ trong Properties hoặc hồ sơ doanh nghiệp.',
            icon: Icons.location_off_outlined,
          );
        }
        final uri = Uri.https('www.google.com', '/maps/search/', {
          'api': '1',
          'query': location,
        });
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Container(
              height: 190,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(12),
                gradient: const LinearGradient(
                  colors: [Color(0xFF153C4E), Color(0xFF0B2433)],
                ),
              ),
              child: const Center(
                child: Icon(
                  Icons.map_outlined,
                  size: 48,
                  color: Color(0xFF43D9C3),
                ),
              ),
            ),
            const SizedBox(height: 8),
            Text(location),
            const SizedBox(height: 8),
            OutlinedButton.icon(
              onPressed: () async {
                final opened = await launchUrl(
                  uri,
                  mode: LaunchMode.externalApplication,
                );
                if (!opened && context.mounted) {
                  AppToast.show(
                    context,
                    'Không mở được Google Maps.',
                    error: true,
                  );
                }
              },
              icon: const Icon(Icons.open_in_new),
              label: const Text('Mở trong Google Maps'),
            ),
          ],
        );
      },
    );
  }
}

class _BookingForm extends ConsumerStatefulWidget {
  const _BookingForm({required this.node});

  final BlockNode node;

  @override
  ConsumerState<_BookingForm> createState() => _BookingFormState();
}

class _BookingFormState extends ConsumerState<_BookingForm> {
  final _formKey = GlobalKey<FormState>();
  final _name = TextEditingController();
  final _email = TextEditingController();
  final _phone = TextEditingController();
  final _service = TextEditingController();
  final _note = TextEditingController();
  DateTime? _appointment;
  bool _submitting = false;
  String? _error;
  bool _sent = false;

  @override
  void dispose() {
    _name.dispose();
    _email.dispose();
    _phone.dispose();
    _service.dispose();
    _note.dispose();
    super.dispose();
  }

  Future<void> _chooseDateTime() async {
    final now = DateTime.now();
    final date = await showDatePicker(
      context: context,
      firstDate: now,
      lastDate: DateTime(now.year + 2),
      initialDate: _appointment ?? now,
    );
    if (!mounted || date == null) return;
    final time = await showTimePicker(
      context: context,
      initialTime: TimeOfDay.fromDateTime(_appointment ?? now),
    );
    if (!mounted || time == null) return;
    setState(() {
      _appointment = DateTime(
        date.year,
        date.month,
        date.day,
        time.hour,
        time.minute,
      );
    });
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    if (_appointment == null) {
      setState(() => _error = 'Chọn ngày và giờ đặt lịch.');
      return;
    }
    setState(() {
      _submitting = true;
      _error = null;
      _sent = false;
    });
    try {
      await ref
          .read(apiClientProvider)
          .dio
          .post(
            '/bookings',
            data: {
              'serviceName': _service.text.trim(),
              'startsAt': _appointment!.toUtc().toIso8601String(),
              'customer': {
                'fullName': _name.text.trim(),
                'email': _email.text.trim(),
                'phone': _phone.text.trim(),
              },
              'notes': _note.text.trim(),
            },
          );
      if (mounted) setState(() => _sent = true);
    } catch (error) {
      if (mounted) setState(() => _error = error.toString());
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_sent) {
      return EmptyStateView(
        title:
            widget.node.props['successMessage']?.toString() ??
            'Đã gửi yêu cầu.',
        icon: Icons.check_circle_outline,
      );
    }
    return Form(
      key: _formKey,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _RequiredTextField(controller: _name, label: 'Họ tên'),
          _RequiredTextField(controller: _email, label: 'Email', email: true),
          TextField(
            controller: _phone,
            keyboardType: TextInputType.phone,
            decoration: const InputDecoration(labelText: 'Số điện thoại'),
          ),
          TextField(
            controller: _service,
            decoration: const InputDecoration(labelText: 'Dịch vụ cần đặt'),
          ),
          TextField(
            controller: _note,
            maxLines: 3,
            decoration: const InputDecoration(labelText: 'Ghi chú'),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: _submitting ? null : _chooseDateTime,
            icon: const Icon(Icons.calendar_month_outlined),
            label: Text(
              _appointment == null
                  ? 'Chọn ngày và giờ'
                  : MaterialLocalizations.of(
                          context,
                        ).formatFullDate(_appointment!) +
                        ' · ' +
                        TimeOfDay.fromDateTime(_appointment!).format(context),
            ),
          ),
          if (_error != null)
            Text(
              _error!,
              style: TextStyle(color: Theme.of(context).colorScheme.error),
            ),
          const SizedBox(height: 8),
          FilledButton(
            onPressed: _submitting ? null : _submit,
            child: _submitting
                ? const SizedBox(
                    width: 18,
                    height: 18,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : Text(
                    widget.node.props['buttonLabel']?.toString() ??
                        'Gửi yêu cầu',
                  ),
          ),
        ],
      ),
    );
  }
}

class _ContactForm extends ConsumerStatefulWidget {
  const _ContactForm({required this.node});

  final BlockNode node;

  @override
  ConsumerState<_ContactForm> createState() => _ContactFormState();
}

class _ContactFormState extends ConsumerState<_ContactForm> {
  final _formKey = GlobalKey<FormState>();
  final _name = TextEditingController();
  final _email = TextEditingController();
  final _message = TextEditingController();
  bool _submitting = false;
  bool _sent = false;
  String? _error;

  @override
  void dispose() {
    _name.dispose();
    _email.dispose();
    _message.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() {
      _submitting = true;
      _error = null;
    });
    try {
      await ref
          .read(apiClientProvider)
          .dio
          .post(
            '/contact-messages',
            data: {
              'fullName': _name.text.trim(),
              'email': _email.text.trim(),
              'message': _message.text.trim(),
            },
          );
      if (mounted) setState(() => _sent = true);
    } catch (error) {
      if (mounted) setState(() => _error = error.toString());
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_sent) {
      return EmptyStateView(
        title:
            widget.node.props['successMessage']?.toString() ??
            'Đã gửi liên hệ.',
        icon: Icons.mark_email_read_outlined,
      );
    }
    return Form(
      key: _formKey,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _RequiredTextField(controller: _name, label: 'Họ tên'),
          _RequiredTextField(controller: _email, label: 'Email', email: true),
          TextFormField(
            controller: _message,
            maxLines: 4,
            decoration: const InputDecoration(labelText: 'Nội dung'),
            validator: (value) =>
                value == null || value.trim().isEmpty ? 'Nhập nội dung.' : null,
          ),
          if (_error != null)
            Text(
              _error!,
              style: TextStyle(color: Theme.of(context).colorScheme.error),
            ),
          const SizedBox(height: 8),
          FilledButton(
            onPressed: _submitting ? null : _submit,
            child: _submitting
                ? const SizedBox(
                    width: 18,
                    height: 18,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : Text(
                    widget.node.props['buttonLabel']?.toString() ??
                        'Gửi liên hệ',
                  ),
          ),
        ],
      ),
    );
  }
}

class _RequiredTextField extends StatelessWidget {
  const _RequiredTextField({
    required this.controller,
    required this.label,
    this.email = false,
  });

  final TextEditingController controller;
  final String label;
  final bool email;

  @override
  Widget build(BuildContext context) => TextFormField(
    controller: controller,
    keyboardType: email ? TextInputType.emailAddress : TextInputType.name,
    decoration: InputDecoration(labelText: label),
    validator: (value) {
      if (value == null || value.trim().isEmpty) return 'Nhập $label.';
      if (email && !value.contains('@')) return 'Email không hợp lệ.';
      return null;
    },
  );
}

class _ProfileError extends StatelessWidget {
  const _ProfileError({required this.error, required this.onRetry});

  final Object error;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      Text('Không tải được hồ sơ: $error'),
      TextButton.icon(
        onPressed: onRetry,
        icon: const Icon(Icons.refresh),
        label: const Text('Thử lại'),
      ),
    ],
  );
}

String _profileValue(Map<String, dynamic> value, String key) =>
    value[key]?.toString() ?? '';

String _formatHours(Map<String, dynamic>? value) {
  if (value == null || value['is_closed'] == true) return 'Đóng cửa';
  final opens = value['opens_at']?.toString();
  final closes = value['closes_at']?.toString();
  if (opens == null || closes == null) return 'Chưa cấu hình';
  return '${opens.substring(0, 5)} – ${closes.substring(0, 5)}';
}
