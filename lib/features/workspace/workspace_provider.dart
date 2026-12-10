import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_provider.dart';

final workspacesProvider = FutureProvider<List<Map<String, dynamic>>>((
  ref,
) async {
  final response = await ref
      .read(apiClientProvider)
      .dio
      .get<Map<String, dynamic>>('/tenants');
  return (response.data?['workspaces'] as List<dynamic>? ?? const [])
      .map((item) => Map<String, dynamic>.from(item as Map))
      .toList();
});

final workspaceSwitcherProvider = Provider<WorkspaceSwitcher>(
  (ref) => WorkspaceSwitcher(ref),
);

class WorkspaceSwitcher {
  WorkspaceSwitcher(this.ref);

  final Ref ref;

  Future<void> switchTo(String tenantId) =>
      ref.read(authProvider.notifier).switchWorkspace(tenantId);
}
