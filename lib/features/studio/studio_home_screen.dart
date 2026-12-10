import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import '../publish/domain_settings_dialog.dart';
import '../publish/publish_preflight_dialog.dart';
import 'studio_data_provider.dart';

class StudioHomeScreen extends ConsumerWidget {
  const StudioHomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final sites = ref.watch(sitesProvider);
    return Scaffold(
      appBar: AppBar(
        title: const Text('Webbuilder Studio'),
        leading: IconButton(
          onPressed: () => context.go('/app/business'),
          icon: const Icon(Icons.arrow_back),
        ),
        actions: [
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: AppButton(
              label: 'Kho mẫu',
              icon: Icons.style_outlined,
              secondary: true,
              onPressed: () => context.go('/app/studio/templates'),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 12),
            child: AppButton(
              label: 'Tạo website trống',
              icon: Icons.add,
              onPressed: () => _createSite(context, ref),
            ),
          ),
        ],
      ),
      body: sites.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, _) => EmptyStateView(
          title: 'Không tải được website',
          description: apiErrorMessage(error),
          action: AppButton(
            label: 'Thử lại',
            onPressed: () => ref.invalidate(sitesProvider),
          ),
        ),
        data: (items) => items.isEmpty
            ? EmptyStateView(
                title: 'Chưa có website',
                description:
                    'Khởi tạo nhanh từ Kho mẫu đa ngành nghề hoặc tạo website trống.',
                icon: Icons.web_asset_outlined,
                action: Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  children: [
                    AppButton(
                      label: 'Chọn từ Kho mẫu',
                      icon: Icons.style_outlined,
                      onPressed: () => context.go('/app/studio/templates'),
                    ),
                    AppButton(
                      label: 'Tạo website trống',
                      icon: Icons.add,
                      secondary: true,
                      onPressed: () => _createSite(context, ref),
                    ),
                  ],
                ),
              )
            : ListView.separated(
                padding: const EdgeInsets.all(24),
                itemCount: items.length,
                separatorBuilder: (_, __) => const SizedBox(height: 20),
                itemBuilder: (context, index) => _SiteCard(site: items[index]),
              ),
      ),
    );
  }

  Future<void> _createSite(BuildContext context, WidgetRef ref) async {
    final result = await showDialog<(String, String)>(
      context: context,
      builder: (_) => const _CreateBlankSiteDialog(),
    );
    if (result == null || !context.mounted) return;
    try {
      final pageId = await ref
          .read(studioDataControllerProvider)
          .createSite(result.$1, result.$2);
      if (context.mounted) context.go('/app/studio/page/$pageId');
    } catch (error) {
      if (context.mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    }
  }
}

class _CreateBlankSiteDialog extends StatefulWidget {
  const _CreateBlankSiteDialog();

  @override
  State<_CreateBlankSiteDialog> createState() => _CreateBlankSiteDialogState();
}

class _CreateBlankSiteDialogState extends State<_CreateBlankSiteDialog> {
  final _name = TextEditingController();
  final _slug = TextEditingController();

  @override
  void dispose() {
    _name.dispose();
    _slug.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Tạo website trống'),
    content: SizedBox(
      width: 420,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          TextField(
            controller: _name,
            decoration: const InputDecoration(labelText: 'Tên website'),
          ),
          const SizedBox(height: 14),
          TextField(
            controller: _slug,
            decoration: const InputDecoration(labelText: 'Đường dẫn (slug)'),
          ),
        ],
      ),
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.pop(context),
        child: const Text('Hủy'),
      ),
      FilledButton(
        onPressed: () {
          final n = _name.text.trim();
          final s = _slug.text.trim();
          if (n.isEmpty || s.isEmpty) return;
          Navigator.pop(context, (n, s));
        },
        child: const Text('Tạo'),
      ),
    ],
  );
}

class _SiteCard extends ConsumerWidget {
  const _SiteCard({required this.site});
  final Map<String, dynamic> site;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final id = site['id'].toString();
    final slug = site['slug']?.toString() ?? '';
    final status = site['status']?.toString() ?? 'draft';
    final isPublished = status == 'published';
    final primaryDomain = site['primaryDomain']?.toString();
    final subdomainHost = site['subdomainHost']?.toString() ?? '/$slug';
    final lastPublishedRaw = site['lastPublishedAt']?.toString();
    final lastPublished = lastPublishedRaw == null
        ? null
        : DateTime.tryParse(lastPublishedRaw);
    final fmt = DateFormat('dd/MM/yyyy HH:mm');
    final pages = ref.watch(sitePagesProvider(id));

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Wrap(
              spacing: 12,
              runSpacing: 10,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Icon(
                  isPublished ? Icons.public : Icons.language_outlined,
                  color: isPublished ? const Color(0xFF16A34A) : null,
                ),
                SizedBox(
                  width: 280,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        site['name']?.toString() ?? 'Website',
                        style: Theme.of(context).textTheme.titleLarge,
                      ),
                      Text(
                        primaryDomain != null && primaryDomain.isNotEmpty
                            ? '$primaryDomain · $subdomainHost'
                            : subdomainHost,
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                      if (lastPublished != null)
                        Text(
                          'Publish: ${fmt.format(lastPublished.toLocal())}',
                          style: Theme.of(context).textTheme.labelSmall
                              ?.copyWith(color: const Color(0xFF0D9488)),
                        ),
                    ],
                  ),
                ),
                StatusPill(
                  label: isPublished ? 'Published · Online' : 'Draft · Bản nháp',
                  color: isPublished
                      ? const Color(0xFF16A34A)
                      : const Color(0xFFD97706),
                ),
                OutlinedButton.icon(
                  onPressed: () => context.go('/app/studio/site/$id/settings'),
                  icon: const Icon(Icons.palette_outlined, size: 17),
                  label: const Text('Theme & Cài đặt'),
                ),
                OutlinedButton.icon(
                  onPressed: () =>
                      context.go('/app/studio/site/$id/settings?tab=1'),
                  icon: const Icon(Icons.account_tree_outlined, size: 17),
                  label: const Text('Menu đa cấp'),
                ),
                OutlinedButton.icon(
                  onPressed: () => showDialog<void>(
                    context: context,
                    builder: (_) => DomainSettingsDialog(siteId: id),
                  ),
                  icon: const Icon(Icons.dns_outlined, size: 17),
                  label: const Text('Tên miền & SSL'),
                ),
                FilledButton.icon(
                  style: FilledButton.styleFrom(
                    backgroundColor: const Color(0xFF0D9488),
                    foregroundColor: Colors.white,
                  ),
                  onPressed: () => showDialog<void>(
                    context: context,
                    builder: (_) => PublishPreflightDialog(siteId: id),
                  ),
                  icon: const Icon(Icons.rocket_launch, size: 17),
                  label: const Text('Publish'),
                ),
                if (isPublished && slug.isNotEmpty)
                  FilledButton.tonalIcon(
                    onPressed: () => context.go('/s/$slug'),
                    icon: const Icon(Icons.open_in_new, size: 17),
                    label: const Text('Xem trang Public'),
                  ),
              ],
            ),
            const Divider(height: 30),
            pages.when(
              loading: () => const LinearProgressIndicator(),
              error: (error, _) => Text(apiErrorMessage(error)),
              data: (items) => items.isEmpty
                  ? const Text('Website chưa có trang.')
                  : Wrap(
                      spacing: 10,
                      runSpacing: 10,
                      children: items
                          .map(
                            (page) => ActionChip(
                              avatar: Icon(
                                page['is_home'] == true
                                    ? Icons.home_outlined
                                    : Icons.description_outlined,
                                size: 18,
                              ),
                              label: Text(
                                page['title']?.toString() ??
                                    page['slug'].toString(),
                              ),
                              onPressed: () =>
                                  context.go('/app/studio/page/${page['id']}'),
                            ),
                          )
                          .toList(),
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
