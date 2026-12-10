import 'dart:typed_data';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:video_player/video_player.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/localization/generated/app_localizations.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';
import 'media_provider.dart';

class MediaScreen extends ConsumerStatefulWidget {
  const MediaScreen({super.key});

  @override
  ConsumerState<MediaScreen> createState() => _MediaScreenState();
}

class _MediaScreenState extends ConsumerState<MediaScreen> {
  final _search = TextEditingController();
  String? _folderId;

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  Future<void> _upload() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const [
        'png',
        'jpg',
        'jpeg',
        'webp',
        'gif',
        'mp4',
        'mov',
        'webm',
      ],
      withData: true,
    );
    if (!mounted || result == null || result.files.isEmpty) return;
    try {
      await ref
          .read(mediaProvider.notifier)
          .upload(result.files.single, folderId: _folderId);
      if (mounted) AppToast.show(context, 'Đã tải file lên Media Library.');
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }

  Future<void> _createFolder() async {
    final controller = TextEditingController();
    final name = await showDialog<String>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Tạo thư mục'),
        content: TextField(
          controller: controller,
          autofocus: true,
          maxLength: 120,
          decoration: const InputDecoration(labelText: 'Tên thư mục'),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Hủy'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, controller.text.trim()),
            child: const Text('Tạo'),
          ),
        ],
      ),
    );
    controller.dispose();
    if (name == null || name.isEmpty || !mounted) return;
    try {
      await ref.read(mediaProvider.notifier).createFolder(name);
      ref.invalidate(mediaFoldersProvider);
      if (mounted) AppToast.show(context, 'Đã tạo thư mục.');
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }

  Future<void> _delete(Map<String, dynamic> asset) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Xóa media?'),
        content: Text('File “${asset['name']}” sẽ bị xóa khỏi workspace.'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Hủy'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Xóa'),
          ),
        ],
      ),
    );
    if (confirmed != true || !mounted) return;
    try {
      await ref.read(mediaProvider.notifier).delete(asset['id'].toString());
      if (mounted) AppToast.show(context, 'Đã xóa media.');
    } catch (error) {
      if (mounted) AppToast.show(context, apiErrorMessage(error), error: true);
    }
  }

  Future<void> _preview(Map<String, dynamic> asset) async {
    final id = asset['id'].toString();
    final mime = asset['mime_type']?.toString() ?? '';
    if (mime.startsWith('video/')) {
      final token = await ref.read(tokenStoreProvider).accessToken;
      if (!mounted || token == null) return;
      final baseUrl = const String.fromEnvironment(
        'API_BASE_URL',
        defaultValue: 'http://localhost:8080/api/v1',
      );
      await showDialog<void>(
        context: context,
        builder: (context) => _VideoPreview(
          url: '$baseUrl/media/$id/file',
          token: token,
          title: asset['name']?.toString() ?? 'Video',
        ),
      );
      return;
    }
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(asset['name']?.toString() ?? 'Preview'),
        content: SizedBox(
          width: 760,
          child: FutureBuilder<List<int>>(
            future: ref.read(mediaProvider.notifier).preview(id),
            builder: (context, snapshot) {
              if (snapshot.hasError)
                return Text(apiErrorMessage(snapshot.error!));
              if (!snapshot.hasData)
                return const Center(child: CircularProgressIndicator());
              return InteractiveViewer(
                child: Image.memory(
                  Uint8List.fromList(snapshot.data!),
                  fit: BoxFit.contain,
                ),
              );
            },
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppLocalizations.of(context)!;
    final media = ref.watch(mediaProvider);
    final folders = ref.watch(mediaFoldersProvider);
    final progress = ref.watch(mediaUploadProgressProvider);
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
                      strings.mediaLibrary,
                      style: Theme.of(context).textTheme.headlineMedium,
                    ),
                    const SizedBox(height: 5),
                    const Text(
                      'Ảnh và video được lưu riêng trong workspace hiện tại.',
                    ),
                  ],
                ),
              ),
              AppButton(
                label: strings.createFolder,
                icon: Icons.create_new_folder_outlined,
                secondary: true,
                onPressed: _createFolder,
              ),
              const SizedBox(width: 10),
              AppButton(
                label: strings.upload,
                icon: Icons.upload_file,
                onPressed: _upload,
              ),
            ],
          ),
          if (progress != null) ...[
            const SizedBox(height: 16),
            LinearProgressIndicator(value: progress),
          ],
          const SizedBox(height: 18),
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _search,
                  onSubmitted: (query) => ref
                      .read(mediaProvider.notifier)
                      .search(query, folderId: _folderId),
                  decoration: InputDecoration(
                    labelText: strings.search,
                    prefixIcon: const Icon(Icons.search),
                    suffixIcon: IconButton(
                      onPressed: () {
                        _search.clear();
                        ref
                            .read(mediaProvider.notifier)
                            .search('', folderId: _folderId);
                      },
                      icon: const Icon(Icons.close),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 12),
              folders.when(
                loading: () => const SizedBox(
                  width: 180,
                  child: LinearProgressIndicator(),
                ),
                error: (error, _) => const Text('Folders unavailable'),
                data: (items) => SizedBox(
                  width: 200,
                  child: DropdownButtonFormField<String?>(
                    initialValue: _folderId,
                    decoration: const InputDecoration(labelText: 'Thư mục'),
                    items: [
                      const DropdownMenuItem<String?>(
                        value: null,
                        child: Text('Tất cả thư mục'),
                      ),
                      ...items.map(
                        (folder) => DropdownMenuItem<String?>(
                          value: folder['id'].toString(),
                          child: Text(
                            folder['name'].toString(),
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                      ),
                    ],
                    onChanged: (value) {
                      setState(() => _folderId = value);
                      ref
                          .read(mediaProvider.notifier)
                          .search(_search.text, folderId: value);
                    },
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Expanded(
            child: media.when(
              loading: () => const Center(child: CircularProgressIndicator()),
              error: (error, _) => EmptyStateView(
                title: 'Không tải được Media Library',
                description: apiErrorMessage(error),
                action: AppButton(
                  label: 'Thử lại',
                  onPressed: () => ref.invalidate(mediaProvider),
                ),
              ),
              data: (assets) => assets.isEmpty
                  ? EmptyStateView(
                      title: strings.empty,
                      description:
                          'Tải ảnh hoặc video lên để chọn vào website.',
                      icon: Icons.perm_media_outlined,
                      action: AppButton(
                        label: strings.upload,
                        onPressed: _upload,
                      ),
                    )
                  : LayoutBuilder(
                      builder: (context, constraints) {
                        final columns = (constraints.maxWidth / 240)
                            .floor()
                            .clamp(1, 6);
                        return GridView.builder(
                          itemCount: assets.length,
                          gridDelegate:
                              SliverGridDelegateWithFixedCrossAxisCount(
                                crossAxisCount: columns,
                                crossAxisSpacing: 14,
                                mainAxisSpacing: 14,
                                childAspectRatio: 1.18,
                              ),
                          itemBuilder: (context, index) => _MediaCard(
                            asset: assets[index],
                            onOpen: () => _preview(assets[index]),
                            onDelete: () => _delete(assets[index]),
                          ),
                        );
                      },
                    ),
            ),
          ),
        ],
      ),
    );
  }
}

class _MediaCard extends StatelessWidget {
  const _MediaCard({
    required this.asset,
    required this.onOpen,
    required this.onDelete,
  });

  final Map<String, dynamic> asset;
  final VoidCallback onOpen;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    final mime = asset['mime_type']?.toString() ?? '';
    final video = mime.startsWith('video/');
    final bytes = int.tryParse(asset['size_bytes']?.toString() ?? '') ?? 0;
    return Card(
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onOpen,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Expanded(
              child: Container(
                color: Theme.of(
                  context,
                ).colorScheme.primary.withValues(alpha: .08),
                child: Icon(
                  video ? Icons.play_circle_outline : Icons.image_outlined,
                  size: 46,
                  color: Theme.of(context).colorScheme.primary,
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 8, 4, 8),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          asset['name']?.toString() ?? 'Media',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: Theme.of(context).textTheme.titleSmall,
                        ),
                        Text(
                          '${_formatBytes(bytes)} • ${video ? 'Video' : 'Image'}',
                          style: Theme.of(context).textTheme.bodySmall,
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    onPressed: onDelete,
                    tooltip: 'Xóa',
                    icon: const Icon(Icons.delete_outline),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  String _formatBytes(int size) {
    if (size < 1024) return '$size B';
    if (size < 1024 * 1024) return '${(size / 1024).toStringAsFixed(1)} KB';
    return '${(size / (1024 * 1024)).toStringAsFixed(1)} MB';
  }
}

class _VideoPreview extends StatefulWidget {
  const _VideoPreview({
    required this.url,
    required this.token,
    required this.title,
  });
  final String url;
  final String token;
  final String title;

  @override
  State<_VideoPreview> createState() => _VideoPreviewState();
}

class _VideoPreviewState extends State<_VideoPreview> {
  late final VideoPlayerController _controller;
  late final Future<void> _initialized;

  @override
  void initState() {
    super.initState();
    _controller = VideoPlayerController.networkUrl(
      Uri.parse(widget.url),
      httpHeaders: {'Authorization': 'Bearer ${widget.token}'},
    );
    _initialized = _controller.initialize();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: Text(widget.title),
    content: SizedBox(
      width: 720,
      child: FutureBuilder<void>(
        future: _initialized,
        builder: (context, snapshot) {
          if (snapshot.hasError)
            return Text('Không thể mở video: ${snapshot.error}');
          if (snapshot.connectionState != ConnectionState.done) {
            return const Center(child: CircularProgressIndicator());
          }
          return AspectRatio(
            aspectRatio: _controller.value.aspectRatio,
            child: VideoPlayer(_controller),
          );
        },
      ),
    ),
    actions: [
      IconButton(
        onPressed: () => setState(() {
          _controller.value.isPlaying
              ? _controller.pause()
              : _controller.play();
        }),
        icon: Icon(
          _controller.value.isPlaying ? Icons.pause : Icons.play_arrow,
        ),
      ),
      TextButton(
        onPressed: () => Navigator.pop(context),
        child: const Text('Đóng'),
      ),
    ],
  );
}
