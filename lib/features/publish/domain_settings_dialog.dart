import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'publish_models.dart';
import 'publish_providers.dart';

class DomainSettingsDialog extends ConsumerStatefulWidget {
  const DomainSettingsDialog({required this.siteId, super.key});

  final String siteId;

  @override
  ConsumerState<DomainSettingsDialog> createState() =>
      _DomainSettingsDialogState();
}

class _DomainSettingsDialogState extends ConsumerState<DomainSettingsDialog> {
  final _subdomainCtrl = TextEditingController();
  final _customHostCtrl = TextEditingController();
  String? _hydratedSlug;
  bool _makePrimaryOnAdd = true;
  bool _savingSubdomain = false;
  bool _addingDomain = false;
  String? _busyDomainId;

  @override
  void dispose() {
    _subdomainCtrl.dispose();
    _customHostCtrl.dispose();
    super.dispose();
  }

  void _syncSubdomain(String slug) {
    if (_hydratedSlug == slug) return;
    _hydratedSlug = slug;
    _subdomainCtrl.text = slug;
  }

  Future<void> _saveSubdomain() async {
    final slug = _subdomainCtrl.text.trim().toLowerCase();
    if (slug.isEmpty) {
      AppToast.show(context, 'Vui lòng nhập định danh Subdomain.', error: true);
      return;
    }
    setState(() => _savingSubdomain = true);
    try {
      final updated = await ref
          .read(publishActionsProvider)
          .updateSubdomainSlug(siteId: widget.siteId, subdomainSlug: slug);
      _hydratedSlug = updated.subdomainSlug;
      if (mounted) {
        AppToast.show(
          context,
          'Đã cập nhật Subdomain thành ${updated.subdomainHost}',
        );
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _savingSubdomain = false);
    }
  }

  Future<void> _addCustomDomain() async {
    final host = _customHostCtrl.text.trim().toLowerCase();
    if (host.isEmpty) {
      AppToast.show(
        context,
        'Vui lòng nhập tên miền riêng (VD: shop.thuonghieu.vn).',
        error: true,
      );
      return;
    }
    setState(() => _addingDomain = true);
    try {
      await ref.read(publishActionsProvider).addCustomDomain(
        siteId: widget.siteId,
        hostname: host,
        isPrimary: _makePrimaryOnAdd,
      );
      _customHostCtrl.clear();
      if (mounted) {
        AppToast.show(
          context,
          'Đã thêm tên miền "$host". Hãy trỏ bản ghi DNS bên dưới và bấm Kiểm tra DNS.',
        );
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _addingDomain = false);
    }
  }

  Future<void> _verifyDomain(
    CustomDomainModel domain, {
    bool forceSandbox = false,
  }) async {
    setState(() => _busyDomainId = domain.id);
    try {
      final res = await ref.read(publishActionsProvider).verifyDomainDns(
        siteId: widget.siteId,
        domainId: domain.id,
        forceVerify: forceSandbox,
      );
      if (!mounted) return;
      final ok = res['verified'] == true;
      final msg = res['message']?.toString() ?? 'Đã kiểm tra DNS.';
      AppToast.show(context, msg, error: !ok);
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _busyDomainId = null);
    }
  }

  Future<void> _setPrimary(CustomDomainModel domain) async {
    setState(() => _busyDomainId = domain.id);
    try {
      await ref.read(publishActionsProvider).setPrimaryDomain(
        siteId: widget.siteId,
        domainId: domain.id,
      );
      if (mounted) {
        AppToast.show(
          context,
          'Đã đặt "${domain.hostname}" làm tên miền chính.',
        );
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _busyDomainId = null);
    }
  }

  Future<void> _deleteDomain(CustomDomainModel domain) async {
    setState(() => _busyDomainId = domain.id);
    try {
      await ref.read(publishActionsProvider).deleteDomain(
        siteId: widget.siteId,
        domainId: domain.id,
      );
      if (mounted) {
        AppToast.show(context, 'Đã gỡ tên miền "${domain.hostname}".');
      }
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _busyDomainId = null);
    }
  }

  @override
  Widget build(BuildContext context) {
    final configAsync = ref.watch(siteDomainsProvider(widget.siteId));

    return AlertDialog(
      title: Row(
        children: [
          const Icon(Icons.public, color: Color(0xFF2563EB)),
          const SizedBox(width: 10),
          const Expanded(
            child: Text('Tên miền Công khai, DNS & Chứng chỉ SSL'),
          ),
          IconButton(
            tooltip: 'Tải lại',
            onPressed: () =>
                ref.invalidate(siteDomainsProvider(widget.siteId)),
            icon: const Icon(Icons.refresh),
          ),
        ],
      ),
      content: SizedBox(
        width: 720,
        height: 560,
        child: configAsync.when(
          loading: () => const Center(child: CircularProgressIndicator()),
          error: (error, _) => EmptyStateView(
            title: 'Không tải được cấu hình tên miền',
            description: apiErrorMessage(error),
            action: AppButton(
              label: 'Thử lại',
              onPressed: () =>
                  ref.invalidate(siteDomainsProvider(widget.siteId)),
            ),
          ),
          data: (config) {
            _syncSubdomain(config.subdomainSlug);
            final isPublished = config.siteStatus == 'published';

            return SingleChildScrollView(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  _SubdomainCard(
                    config: config,
                    controller: _subdomainCtrl,
                    saving: _savingSubdomain,
                    isPublished: isPublished,
                    onSave: _saveSubdomain,
                    onOpenPublic: () {
                      Navigator.pop(context);
                      context.go(config.publicPath);
                    },
                  ),
                  const SizedBox(height: 18),
                  _AddCustomDomainBox(
                    hostController: _customHostCtrl,
                    makePrimary: _makePrimaryOnAdd,
                    adding: _addingDomain,
                    onTogglePrimary: (val) =>
                        setState(() => _makePrimaryOnAdd = val),
                    onAdd: _addCustomDomain,
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'Danh sách Custom Domain (${config.domains.length})',
                    style: Theme.of(context).textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 8),
                  if (config.domains.isEmpty)
                    Container(
                      padding: const EdgeInsets.all(20),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(
                          color: Theme.of(context).dividerColor,
                        ),
                      ),
                      child: const Text(
                        'Chưa có tên miền riêng nào. Website đang sử dụng Subdomain miễn phí bên trên.',
                      ),
                    )
                  else
                    for (final domain in config.domains) ...[
                      _CustomDomainCard(
                        domain: domain,
                        busy: _busyDomainId == domain.id,
                        onVerifyDns: () => _verifyDomain(domain),
                        onSandboxVerify: () =>
                            _verifyDomain(domain, forceSandbox: true),
                        onSetPrimary: () => _setPrimary(domain),
                        onDelete: () => _deleteDomain(domain),
                      ),
                      const SizedBox(height: 10),
                    ],
                ],
              ),
            );
          },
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

class _SubdomainCard extends StatelessWidget {
  const _SubdomainCard({
    required this.config,
    required this.controller,
    required this.saving,
    required this.isPublished,
    required this.onSave,
    required this.onOpenPublic,
  });

  final SiteDomainsConfigModel config;
  final TextEditingController controller;
  final bool saving;
  final bool isPublished;
  final VoidCallback onSave;
  final VoidCallback onOpenPublic;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: scheme.surfaceContainerHighest.withValues(alpha: 0.38),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: Theme.of(context).dividerColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Wrap(
            spacing: 8,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              const Icon(Icons.subtitles_outlined, size: 19),
              const Text(
                'Subdomain Hệ thống ({slug}.domain)',
                style: TextStyle(fontWeight: FontWeight.w700),
              ),
              const StatusPill(
                label: 'SSL HTTPS Active',
                color: Color(0xFF16A34A),
              ),
              StatusPill(
                label: isPublished ? 'Đã Xuất bản' : 'Chưa Publish',
                color: isPublished
                    ? const Color(0xFF0D9488)
                    : const Color(0xFFD97706),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: controller,
                  decoration: InputDecoration(
                    isDense: true,
                    labelText: 'Subdomain',
                    prefixText: 'https://',
                    suffixText: '.${config.baseDomain}',
                  ),
                ),
              ),
              const SizedBox(width: 10),
              FilledButton(
                onPressed: saving ? null : onSave,
                child: saving
                    ? const SizedBox(
                        width: 16,
                        height: 16,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : const Text('Cập nhật'),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 10,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Text(
                'URL nội bộ / Public Renderer: ${config.publicPath}',
                style: Theme.of(context).textTheme.bodySmall,
              ),
              TextButton.icon(
                onPressed: () {
                  Clipboard.setData(ClipboardData(text: config.subdomainUrl));
                  AppToast.show(context, 'Đã sao chép ${config.subdomainUrl}');
                },
                icon: const Icon(Icons.copy, size: 15),
                label: const Text('Copy URL'),
              ),
              if (isPublished)
                OutlinedButton.icon(
                  onPressed: onOpenPublic,
                  icon: const Icon(Icons.open_in_new, size: 15),
                  label: const Text('Mở Public Renderer'),
                ),
            ],
          ),
        ],
      ),
    );
  }
}

class _AddCustomDomainBox extends StatelessWidget {
  const _AddCustomDomainBox({
    required this.hostController,
    required this.makePrimary,
    required this.adding,
    required this.onTogglePrimary,
    required this.onAdd,
  });

  final TextEditingController hostController;
  final bool makePrimary;
  final bool adding;
  final ValueChanged<bool> onTogglePrimary;
  final VoidCallback onAdd;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(14),
    decoration: BoxDecoration(
      borderRadius: BorderRadius.circular(12),
      border: Border.all(color: Theme.of(context).dividerColor),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const Text(
          'Kết nối Tên miền riêng (Custom Domain)',
          style: TextStyle(fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: TextField(
                controller: hostController,
                decoration: const InputDecoration(
                  isDense: true,
                  labelText: 'Tên miền của bạn',
                  hintText: 'shop.thuonghieu.vn hoặc thuonghieu.com',
                ),
              ),
            ),
            const SizedBox(width: 10),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Checkbox(
                  value: makePrimary,
                  onChanged: (val) => onTogglePrimary(val ?? false),
                ),
                const Text('Tên miền chính'),
              ],
            ),
            const SizedBox(width: 10),
            FilledButton.icon(
              onPressed: adding ? null : onAdd,
              icon: const Icon(Icons.add_link, size: 18),
              label: const Text('Thêm Domain'),
            ),
          ],
        ),
      ],
    ),
  );
}

class _CustomDomainCard extends StatelessWidget {
  const _CustomDomainCard({
    required this.domain,
    required this.busy,
    required this.onVerifyDns,
    required this.onSandboxVerify,
    required this.onSetPrimary,
    required this.onDelete,
  });

  final CustomDomainModel domain;
  final bool busy;
  final VoidCallback onVerifyDns;
  final VoidCallback onSandboxVerify;
  final VoidCallback onSetPrimary;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    final (dnsLabel, dnsColor) = switch (domain.verificationStatus) {
      'verified' => ('DNS Verified', const Color(0xFF16A34A)),
      'failed' => ('DNS Lỗi / Chưa trỏ', const Color(0xFFDC2626)),
      _ => ('DNS Đang chờ', const Color(0xFFD97706)),
    };

    final (sslLabel, sslColor) = switch (domain.sslStatus) {
      'active' => ('SSL HTTPS Active', const Color(0xFF16A34A)),
      'error' => ('SSL Chờ DNS', const Color(0xFFDC2626)),
      'disabled' => ('SSL Tạm tắt', const Color(0xFF64748B)),
      _ => ('SSL Đang cấp phát', const Color(0xFF0284C7)),
    };

    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: domain.isPrimary
              ? const Color(0xFF2563EB).withValues(alpha: 0.5)
              : Theme.of(context).dividerColor,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Wrap(
            spacing: 8,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              const Icon(Icons.language, size: 18),
              Text(
                domain.hostname,
                style: const TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w700,
                ),
              ),
              if (domain.isPrimary)
                const StatusPill(
                  label: 'Tên miền chính',
                  color: Color(0xFF2563EB),
                ),
              StatusPill(label: dnsLabel, color: dnsColor),
              StatusPill(label: sslLabel, color: sslColor),
            ],
          ),
          const SizedBox(height: 10),
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: Theme.of(
                context,
              ).colorScheme.surfaceContainerHighest.withValues(alpha: 0.35),
              borderRadius: BorderRadius.circular(8),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Cấu hình bản ghi DNS tại nhà cung cấp tên miền:',
                  style: Theme.of(context).textTheme.labelSmall?.copyWith(
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 6),
                for (final rec in domain.dnsRecords)
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 2),
                    child: Row(
                      children: [
                        SizedBox(
                          width: 58,
                          child: Text(
                            rec.type,
                            style: const TextStyle(
                              fontWeight: FontWeight.w700,
                              fontSize: 12,
                            ),
                          ),
                        ),
                        SizedBox(
                          width: 120,
                          child: SelectableText(
                            rec.name,
                            style: const TextStyle(fontSize: 12),
                          ),
                        ),
                        Expanded(
                          child: SelectableText(
                            rec.value,
                            style: const TextStyle(
                              fontSize: 12,
                              fontFamily: 'monospace',
                            ),
                          ),
                        ),
                        IconButton(
                          tooltip: 'Copy giá trị',
                          visualDensity: VisualDensity.compact,
                          onPressed: () {
                            Clipboard.setData(ClipboardData(text: rec.value));
                            AppToast.show(
                              context,
                              'Đã sao chép bản ghi ${rec.type}',
                            );
                          },
                          icon: const Icon(Icons.copy, size: 15),
                        ),
                      ],
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            alignment: WrapAlignment.end,
            children: [
              OutlinedButton.icon(
                onPressed: busy ? null : onVerifyDns,
                icon: const Icon(Icons.dns_outlined, size: 16),
                label: const Text('Kiểm tra DNS thật'),
              ),
              if (domain.verificationStatus != 'verified')
                TextButton.icon(
                  onPressed: busy ? null : onSandboxVerify,
                  icon: const Icon(Icons.verified_user_outlined, size: 16),
                  label: const Text('Xác thực Sandbox & cấp SSL'),
                ),
              if (!domain.isPrimary)
                TextButton(
                  onPressed: busy ? null : onSetPrimary,
                  child: const Text('Đặt làm chính'),
                ),
              IconButton(
                tooltip: 'Xóa tên miền',
                onPressed: busy ? null : onDelete,
                icon: Icon(
                  Icons.delete_outline,
                  color: Theme.of(context).colorScheme.error,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
