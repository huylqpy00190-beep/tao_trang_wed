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

abstract final class NewsFooterBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'news_list': _definition(
      type: 'news_list',
      label: 'Danh sách bài viết',
      icon: Icons.article_outlined,
      mode: 'list',
    ),
    'news_detail': _definition(
      type: 'news_detail',
      label: 'Chi tiết tin tức',
      icon: Icons.description_outlined,
      mode: 'detail',
    ),
    'site_footer': _definition(
      type: 'site_footer',
      label: 'Footer doanh nghiệp',
      icon: Icons.vertical_align_bottom,
      mode: 'footer',
    ),
    'social_links': _definition(
      type: 'social_links',
      label: 'Social Links',
      icon: Icons.share_outlined,
      mode: 'social',
    ),
    'newsletter': _definition(
      type: 'newsletter',
      label: 'Đăng ký nhận tin',
      icon: Icons.mark_email_unread_outlined,
      mode: 'newsletter',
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
    category: '09 · Tin tức & Footer',
    icon: icon,
    defaultProps: {
      'title': label,
      'description': '',
      'postId': '',
      'limit': 6,
      'socialLinks': '',
      'buttonLabel': 'Đăng ký',
      'successMessage': 'Đã đăng ký nhận tin.',
    },
    defaultStyle: const BlockStyle(
      backgroundColor: '#0D2030',
      foregroundColor: '#EAF4F7',
      borderColor: '#244253',
      borderWidth: 1,
      borderRadius: 16,
      padding: BlockSpacing(top: 26, right: 24, bottom: 26, left: 24),
    ),
    defaultResponsive: const ResponsiveStyle(
      tablet: BlockStyle(
        padding: BlockSpacing(top: 20, right: 18, bottom: 20, left: 18),
      ),
      mobile: BlockStyle(
        padding: BlockSpacing(top: 16, right: 12, bottom: 16, left: 12),
      ),
    ),
    propertySchema: [
      BlockProperty(
        key: 'title',
        label: 'Tiêu đề',
        kind: PropertyKind.text,
        defaultValue: label,
      ),
      const BlockProperty(
        key: 'description',
        label: 'Mô tả',
        kind: PropertyKind.multiline,
      ),
      if (mode == 'list')
        const BlockProperty(
          key: 'limit',
          label: 'Số bài viết',
          kind: PropertyKind.number,
          min: 1,
          max: 30,
          defaultValue: 6,
        ),
      if (mode == 'detail')
        const BlockProperty(
          key: 'postId',
          label: 'ID hoặc slug bài viết',
          kind: PropertyKind.text,
        ),
      if (mode == 'social')
        const BlockProperty(
          key: 'socialLinks',
          label: 'Mạng xã hội | URL (mỗi dòng một mục)',
          kind: PropertyKind.multiline,
        ),
      if (mode == 'newsletter') ...[
        const BlockProperty(
          key: 'buttonLabel',
          label: 'Nhãn nút',
          kind: PropertyKind.text,
          defaultValue: 'Đăng ký',
        ),
        const BlockProperty(
          key: 'successMessage',
          label: 'Thông báo thành công',
          kind: PropertyKind.text,
        ),
      ],
      const BlockProperty(
        key: 'backgroundColor',
        label: 'Màu nền',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#0D2030',
      ),
      const BlockProperty(
        key: 'foregroundColor',
        label: 'Màu chữ',
        kind: PropertyKind.color,
        targetStyle: true,
        defaultValue: '#EAF4F7',
      ),
      const BlockProperty(
        key: 'borderRadius',
        label: 'Bo góc',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 48,
        defaultValue: 16,
      ),
      const BlockProperty(
        key: 'padding',
        label: 'Khoảng cách',
        kind: PropertyKind.number,
        targetStyle: true,
        min: 0,
        max: 80,
        defaultValue: 26,
      ),
    ],
    builder: (node, context) => NewsFooterBlock(node: node, mode: mode),
  );
}

typedef NewsListQuery = ({int limit});
typedef NewsDetailQuery = ({String postId});

final newsListProvider =
    FutureProvider.family<List<Map<String, dynamic>>, NewsListQuery>((
      ref,
      query,
    ) async {
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/posts',
            queryParameters: {'limit': query.limit},
          );
      final raw = response.data?['posts'];
      if (raw is! List) return const [];
      return raw
          .whereType<Map>()
          .map((value) => Map<String, dynamic>.from(value))
          .toList(growable: false);
    });

final newsDetailProvider =
    FutureProvider.family<Map<String, dynamic>?, NewsDetailQuery>((
      ref,
      query,
    ) async {
      if (query.postId.isEmpty) return null;
      final response = await ref
          .read(apiClientProvider)
          .dio
          .get<Map<String, dynamic>>(
            '/posts/${Uri.encodeComponent(query.postId)}',
          );
      final value = response.data?['post'];
      return value is Map ? Map<String, dynamic>.from(value) : null;
    });

class NewsFooterBlock extends StatelessWidget {
  const NewsFooterBlock({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  Widget build(BuildContext context) => ResponsiveBlock(
    node: node,
    builder: (context, node, width) {
      final child = switch (mode) {
        'list' => _NewsList(node: node, width: width),
        'detail' => _NewsDetail(node: node),
        'footer' => const _BusinessFooter(),
        'social' => _SocialLinks(node: node),
        'newsletter' => _NewsletterForm(node: node),
        _ => const SizedBox.shrink(),
      };
      return Container(
        width: double.infinity,
        padding: blockPadding(node, fallback: 24),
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
            if (mode != 'footer' &&
                (node.props['title']?.toString() ?? '').isNotEmpty)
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
            if (mode != 'footer' &&
                (node.props['title']?.toString() ?? '').isNotEmpty)
              const SizedBox(height: 16),
            child,
          ],
        ),
      );
    },
  );
}

class _NewsList extends ConsumerWidget {
  const _NewsList({required this.node, required this.width});

  final BlockNode node;
  final double width;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final query = (limit: ((node.props['limit'] as num?) ?? 6).round());
    final posts = ref.watch(newsListProvider(query));
    return posts.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => _NewsError(
        error: error,
        onRetry: () => ref.invalidate(newsListProvider(query)),
      ),
      data: (items) {
        if (items.isEmpty) {
          return const EmptyStateView(
            title: 'Chưa có bài viết',
            description: 'Bài viết đã xuất bản sẽ hiển thị tại đây.',
            icon: Icons.article_outlined,
          );
        }
        final columns = width < 560
            ? 1
            : width < 900
            ? 2
            : 3;
        return GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: items.length,
          gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: columns,
            crossAxisSpacing: 14,
            mainAxisSpacing: 14,
            childAspectRatio: columns == 1 ? 3.0 : 1.45,
          ),
          itemBuilder: (context, index) => _PostCard(post: items[index]),
        );
      },
    );
  }
}

class _PostCard extends StatelessWidget {
  const _PostCard({required this.post});

  final Map<String, dynamic> post;

  @override
  Widget build(BuildContext context) {
    final title = post['title']?.toString() ?? 'Bài viết';
    final excerpt =
        post['excerpt']?.toString() ?? post['summary']?.toString() ?? '';
    final date =
        post['publishedAt']?.toString() ??
        post['published_at']?.toString() ??
        '';
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              title,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: Theme.of(context).textTheme.titleMedium,
            ),
            if (excerpt.isNotEmpty) ...[
              const SizedBox(height: 8),
              Expanded(
                child: Text(
                  excerpt,
                  maxLines: 4,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
            ] else
              const Spacer(),
            if (date.isNotEmpty)
              Text(date, style: Theme.of(context).textTheme.bodySmall),
          ],
        ),
      ),
    );
  }
}

class _NewsDetail extends ConsumerWidget {
  const _NewsDetail({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final id = node.props['postId']?.toString() ?? '';
    if (id.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa chọn bài viết',
        description: 'Nhập ID hoặc slug bài viết trong Properties.',
        icon: Icons.description_outlined,
      );
    }
    final query = (postId: id);
    final post = ref.watch(newsDetailProvider(query));
    return post.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => _NewsError(
        error: error,
        onRetry: () => ref.invalidate(newsDetailProvider(query)),
      ),
      data: (value) {
        if (value == null) {
          return const EmptyStateView(title: 'Không tìm thấy bài viết');
        }
        final title = value['title']?.toString() ?? '';
        final content =
            value['content']?.toString() ?? value['body']?.toString() ?? '';
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: Theme.of(context).textTheme.headlineSmall),
            const SizedBox(height: 14),
            SelectableText(content),
          ],
        );
      },
    );
  }
}

class _BusinessFooter extends ConsumerWidget {
  const _BusinessFooter();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(businessProfileProvider);
    return profile.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => _NewsError(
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
        final name =
            value['display_name']?.toString() ??
            value['displayName']?.toString() ??
            '';
        final phone = value['phone']?.toString() ?? '';
        final email = value['email']?.toString() ?? '';
        final addressValue = value['address'];
        final address = addressValue is Map
            ? addressValue['formattedAddress']?.toString() ?? ''
            : '';
        return Wrap(
          spacing: 28,
          runSpacing: 14,
          alignment: WrapAlignment.spaceBetween,
          children: [
            if (name.isNotEmpty)
              Text(name, style: Theme.of(context).textTheme.titleLarge),
            if (phone.isNotEmpty) Text('Điện thoại: $phone'),
            if (email.isNotEmpty) Text('Email: $email'),
            if (address.isNotEmpty) Text(address),
          ],
        );
      },
    );
  }
}

class _SocialLinks extends StatelessWidget {
  const _SocialLinks({required this.node});

  final BlockNode node;

  @override
  Widget build(BuildContext context) {
    final entries = (node.props['socialLinks']?.toString() ?? '')
        .split('\n')
        .map((line) => line.split('|').map((part) => part.trim()).toList())
        .where((parts) => parts.length > 1 && parts[1].isNotEmpty)
        .toList(growable: false);
    if (entries.isEmpty) {
      return const EmptyStateView(
        title: 'Chưa cấu hình mạng xã hội',
        description: 'Thêm tên mạng xã hội và URL trong Properties.',
        icon: Icons.share_outlined,
      );
    }
    return Wrap(
      spacing: 8,
      runSpacing: 8,
      children: [
        for (final entry in entries)
          OutlinedButton.icon(
            onPressed: () async {
              final uri = Uri.tryParse(entry[1]);
              if (uri == null ||
                  !await launchUrl(uri, mode: LaunchMode.externalApplication)) {
                if (context.mounted) {
                  AppToast.show(
                    context,
                    'Không mở được liên kết.',
                    error: true,
                  );
                }
              }
            },
            icon: const Icon(Icons.open_in_new, size: 16),
            label: Text(entry[0]),
          ),
      ],
    );
  }
}

class _NewsletterForm extends ConsumerStatefulWidget {
  const _NewsletterForm({required this.node});

  final BlockNode node;

  @override
  ConsumerState<_NewsletterForm> createState() => _NewsletterFormState();
}

class _NewsletterFormState extends ConsumerState<_NewsletterForm> {
  final _formKey = GlobalKey<FormState>();
  final _email = TextEditingController();
  bool _submitting = false;
  bool _sent = false;
  String? _error;

  @override
  void dispose() {
    _email.dispose();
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
          .post('/newsletter/subscribe', data: {'email': _email.text.trim()});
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
        title: widget.node.props['successMessage']?.toString() ?? 'Đã đăng ký.',
        icon: Icons.mark_email_read_outlined,
      );
    }
    return Form(
      key: _formKey,
      child: Row(
        children: [
          Expanded(
            child: TextFormField(
              controller: _email,
              keyboardType: TextInputType.emailAddress,
              decoration: const InputDecoration(labelText: 'Email'),
              validator: (value) {
                final email = value?.trim() ?? '';
                return email.contains('@') ? null : 'Nhập email hợp lệ.';
              },
            ),
          ),
          const SizedBox(width: 10),
          FilledButton(
            onPressed: _submitting ? null : _submit,
            child: _submitting
                ? const SizedBox(
                    width: 18,
                    height: 18,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : Text(
                    widget.node.props['buttonLabel']?.toString() ?? 'Đăng ký',
                  ),
          ),
          if (_error != null)
            Expanded(
              child: Text(
                _error!,
                style: TextStyle(color: Theme.of(context).colorScheme.error),
              ),
            ),
        ],
      ),
    );
  }
}

class _NewsError extends StatelessWidget {
  const _NewsError({required this.error, required this.onRetry});

  final Object error;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      Text(
        'Không tải được dữ liệu: $error',
        style: TextStyle(color: Theme.of(context).colorScheme.error),
      ),
      TextButton.icon(
        onPressed: onRetry,
        icon: const Icon(Icons.refresh),
        label: const Text('Thử lại'),
      ),
    ],
  );
}
