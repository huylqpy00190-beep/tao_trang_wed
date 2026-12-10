import 'package:dio/dio.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';

final mediaFoldersProvider = FutureProvider<List<Map<String, dynamic>>>((
  ref,
) async {
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>('/media/folders');
  return (response.data?['folders'] as List<dynamic>? ?? const [])
      .map((item) => Map<String, dynamic>.from(item as Map))
      .toList();
});

final mediaProvider =
    AsyncNotifierProvider<MediaController, List<Map<String, dynamic>>>(
      MediaController.new,
    );
final mediaUploadProgressProvider = StateProvider<double?>((ref) => null);

class MediaController extends AsyncNotifier<List<Map<String, dynamic>>> {
  @override
  Future<List<Map<String, dynamic>>> build() => load();

  Future<List<Map<String, dynamic>>> load({
    String? query,
    String? folderId,
  }) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .get<Map<String, dynamic>>(
          '/media',
          queryParameters: {
            if (query != null && query.isNotEmpty) 'q': query,
            if (folderId != null) 'folderId': folderId,
          },
        );
    return (response.data?['assets'] as List<dynamic>? ?? const [])
        .map((asset) => Map<String, dynamic>.from(asset as Map))
        .toList();
  }

  Future<void> search(String query, {String? folderId}) async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(
      () => load(query: query, folderId: folderId),
    );
  }

  Future<void> createFolder(String name) async {
    await ref
        .read(apiClientProvider)
        .dio
        .post('/media/folders', data: {'name': name});
    ref.invalidateSelf();
  }

  Future<void> upload(PlatformFile file, {String? folderId}) async {
    final bytes = file.bytes;
    if (bytes == null) throw StateError('File bytes could not be read.');
    ref.read(mediaUploadProgressProvider.notifier).state = 0;
    try {
      final form = FormData.fromMap({
        'file': MultipartFile.fromBytes(bytes, filename: file.name),
        if (folderId != null) 'folderId': folderId,
      });
      await ref
          .read(apiClientProvider)
          .dio
          .post(
            '/media',
            data: form,
            onSendProgress: (sent, total) {
              if (total > 0) {
                ref.read(mediaUploadProgressProvider.notifier).state =
                    sent / total;
              }
            },
          );
      ref.invalidateSelf();
    } finally {
      ref.read(mediaUploadProgressProvider.notifier).state = null;
    }
  }

  Future<void> delete(String id) async {
    await ref.read(apiClientProvider).dio.delete('/media/$id');
    state = AsyncData([
      ...?state.valueOrNull?.where((item) => item['id'].toString() != id),
    ]);
  }

  Future<List<int>> preview(String id) async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .get<List<int>>(
          '/media/$id/file',
          options: Options(responseType: ResponseType.bytes),
        );
    return response.data ?? const [];
  }
}
