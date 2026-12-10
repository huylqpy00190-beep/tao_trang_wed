import 'dart:typed_data';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';

final mediaAssetBytesProvider = FutureProvider.family<Uint8List?, String>((
  ref,
  mediaId,
) async {
  if (mediaId.isEmpty) return null;
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<List<int>>(
        '/media/$mediaId/file',
        options: Options(responseType: ResponseType.bytes),
      );
  final bytes = response.data;
  return bytes == null ? null : Uint8List.fromList(bytes);
});

class MediaAssetImage extends ConsumerWidget {
  const MediaAssetImage({
    required this.mediaId,
    this.fit = BoxFit.cover,
    this.height,
    this.width,
    this.emptyIcon = Icons.image_outlined,
    super.key,
  });

  final String mediaId;
  final BoxFit fit;
  final double? height;
  final double? width;
  final IconData emptyIcon;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final asset = ref.watch(mediaAssetBytesProvider(mediaId));
    return asset.when(
      loading: () => SizedBox(
        height: height,
        width: width,
        child: const Center(child: CircularProgressIndicator()),
      ),
      error: (error, stackTrace) => SizedBox(
        height: height,
        width: width,
        child: Center(
          child: Icon(
            Icons.broken_image_outlined,
            color: Theme.of(context).colorScheme.error,
          ),
        ),
      ),
      data: (bytes) => bytes == null
          ? SizedBox(
              height: height,
              width: width,
              child: Center(child: Icon(emptyIcon)),
            )
          : Image.memory(
              bytes,
              fit: fit,
              height: height,
              width: width,
              errorBuilder: (context, error, stackTrace) => Center(
                child: Icon(
                  Icons.broken_image_outlined,
                  color: Theme.of(context).colorScheme.error,
                ),
              ),
            ),
    );
  }
}
