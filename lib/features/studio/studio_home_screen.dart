import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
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
            padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 12),
            child: AppButton(
              label: 'Tạo website',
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
                    'Tạo website từ workspace thật để bắt đầu dựng trang.',
                icon: Icons.web_asset_outlined,
                action: AppButton(
                  label: 'Tạo website',
                  icon: Icons.add,
                  onPressed: () => _createSite(context, ref),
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
    final name = TextEditingController();
    final slug = TextEditingController();
    final result = await showDialog<(String, String)>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Tạo website'),
        content: SizedBox(
          width: 420,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: name,
                decoration: const InputDecoration(labelText: 'Tên website'),
              ),
              const SizedBox(height: 14),
              TextField(
                controller: slug,
                decoration: const InputDecoration(
                  labelText: 'Đường dẫn (slug)',
                ),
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
            onPressed: () =>
                Navigator.pop(context, (name.text.trim(), slug.text.trim())),
            child: const Text('Tạo'),
          ),
        ],
      ),
    );
    final siteName = name.text.trim();
    final siteSlug = slug.text.trim();
    name.dispose();
    slug.dispose();
    if (result == null ||
        siteName.isEmpty ||
        siteSlug.isEmpty ||
        !context.mounted)
      return;
    try {
      final pageId = await ref
          .read(studioDataControllerProvider)
          .createSite(siteName, siteSlug);
      if (context.mounted) context.go('/app/studio/page/$pageId');
    } catch (error) {
      if (context.mounted)
        AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }
}

class _SiteCard extends ConsumerWidget {
  const _SiteCard({required this.site});
  final Map<String, dynamic> site;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final id = site['id'].toString();
    final pages = ref.watch(sitePagesProvider(id));
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              children: [
                const Icon(Icons.language_outlined),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        site['name']?.toString() ?? 'Website',
                        style: Theme.of(context).textTheme.titleLarge,
                      ),
                      Text(
                        '/${site['slug']}',
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                    ],
                  ),
                ),
                const Chip(label: Text('Draft')),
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
                              avatar: const Icon(
                                Icons.description_outlined,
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
