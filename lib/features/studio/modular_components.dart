import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../shared/widgets/app_components.dart';
import 'block_registry.dart';
import 'editor_provider.dart';

class ModularComponentLibrary extends ConsumerWidget {
  const ModularComponentLibrary({
    required this.pageId,
    required this.onAddComponent,
    super.key,
  });

  final String pageId;
  final ValueChanged<String> onAddComponent;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final page = ref.watch(pageEditorProvider(pageId));
    return page.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (error, stackTrace) => EmptyStateView(
        title: 'Không tải được component',
        description: error.toString(),
      ),
      data: (document) {
        final sections = document.sections;
        final selected = ref.watch(selectedSectionProvider(pageId));
        final active = sections.any((section) => section.id == selected)
            ? selected
            : sections.isEmpty
            ? null
            : sections.first.id;
        final components = BlockRegistry.all.take(26).toList(growable: false);
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'Modular · 26 components',
              style: Theme.of(context).textTheme.titleMedium,
            ),
            const SizedBox(height: 4),
            const Text(
              'Chọn slot rồi thêm component. Mỗi slot là một section độc lập.',
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: DropdownButtonFormField<String>(
                    value: active,
                    isExpanded: true,
                    decoration: const InputDecoration(
                      labelText: 'Slot / Section',
                      isDense: true,
                    ),
                    items: [
                      for (var index = 0; index < sections.length; index++)
                        DropdownMenuItem(
                          value: sections[index].id,
                          child: Text(
                            'Slot ${index + 1} · ${sections[index].children.length} khối',
                          ),
                        ),
                    ],
                    onChanged: (id) {
                      if (id != null) {
                        ref
                                .read(selectedSectionProvider(pageId).notifier)
                                .state =
                            id;
                      }
                    },
                  ),
                ),
                IconButton(
                  tooltip: 'Tạo slot mới',
                  onPressed: () => ref
                      .read(pageEditorProvider(pageId).notifier)
                      .addSection(),
                  icon: const Icon(Icons.add_box_outlined),
                ),
              ],
            ),
            const SizedBox(height: 10),
            if (sections.isEmpty)
              const EmptyStateView(
                title: 'Chưa có slot',
                description: 'Tạo slot để bắt đầu bố trí component.',
                icon: Icons.view_agenda_outlined,
              ),
            Expanded(
              child: ListView.builder(
                itemCount: components.length,
                itemBuilder: (context, index) {
                  final component = components[index];
                  return Card(
                    child: ListTile(
                      dense: true,
                      leading: Icon(component.icon),
                      title: Text(component.label),
                      subtitle: Text(component.category),
                      trailing: const Icon(Icons.add, size: 18),
                      onTap: active == null
                          ? null
                          : () => onAddComponent(component.type),
                    ),
                  );
                },
              ),
            ),
          ],
        );
      },
    );
  }
}
