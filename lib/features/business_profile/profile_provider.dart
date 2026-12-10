import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';

final businessProfileProvider =
    AsyncNotifierProvider<BusinessProfileController, Map<String, dynamic>?>(
      BusinessProfileController.new,
    );

class BusinessProfileController extends AsyncNotifier<Map<String, dynamic>?> {
  @override
  Future<Map<String, dynamic>?> build() => load();

  Future<Map<String, dynamic>?> load() async {
    final response = await ref
        .read(apiClientProvider)
        .dio
        .get<Map<String, dynamic>>('/business-profile');
    final payload = response.data;
    if (payload == null) return null;
    final profile = payload['profile'];
    if (profile is! Map) return null;
    return {
      ...Map<String, dynamic>.from(profile),
      'openingHours': (payload['openingHours'] as List<dynamic>? ?? const [])
          .map((item) => Map<String, dynamic>.from(item as Map))
          .toList(),
    };
  }

  Future<void> save(Map<String, dynamic> values) async {
    state = const AsyncLoading();
    final result = await AsyncValue.guard(() async {
      await ref
          .read(apiClientProvider)
          .dio
          .put('/business-profile', data: values);
      return load();
    });
    state = result;
    if (result.hasError) throw result.error!;
  }
}
