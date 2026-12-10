import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/models/block_node.dart';
import '../../features/media/media_provider.dart';
import '../../shared/widgets/app_components.dart';
import 'block_registry.dart';
import 'editor_provider.dart';

class PropertyPanel extends ConsumerWidget {
  const PropertyPanel({
    required this.pageId,
    required this.search,
    required this.onSearchChanged,
    super.key,
  });

  final String pageId;
  final String search;
  final ValueChanged<String> onSearchChanged;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final selected = ref.watch(selectedBlockProvider(pageId));
    if (selected == null) {
      return const EmptyStateView(
        title: 'Chọn phần tử',
        description:
            'Chọn một khối trên Canvas để chỉnh nội dung, kiểu chữ, màu và khoảng cách.',
        icon: Icons.ads_click_outlined,
      );
    }
    final node = ref.watch(blockProvider((pageId: pageId, blockId: selected)));
    if (node == null) {
      return const EmptyStateView(title: 'Phần tử không còn tồn tại');
    }
    final definition = BlockRegistry.get(node.type);
    if (definition == null) {
      return EmptyStateView(title: 'Chưa hỗ trợ loại khối ${node.type}');
    }
    final query = search.trim().toLowerCase();
    final properties = definition.propertySchema
        .where(
          (property) =>
              query.isEmpty ||
              property.label.toLowerCase().contains(query) ||
              property.key.toLowerCase().contains(query),
        )
        .toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text('Chọn phần tử', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 4),
        Text(definition.label, style: Theme.of(context).textTheme.bodySmall),
        const SizedBox(height: 14),
        TextField(
          onChanged: onSearchChanged,
          decoration: const InputDecoration(
            isDense: true,
            hintText: 'Tìm màu, chữ, ảnh, bo góc…',
            prefixIcon: Icon(Icons.search, size: 18),
          ),
        ),
        const SizedBox(height: 14),
        Expanded(
          child: properties.isEmpty
              ? const EmptyStateView(title: 'Không tìm thấy thuộc tính')
              : ListView.separated(
                  itemCount: properties.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 14),
                  itemBuilder: (context, index) => _PropertyField(
                    key: ValueKey('${selected}_${properties[index].key}'),
                    pageId: pageId,
                    blockId: selected,
                    property: properties[index],
                    value: _readValue(node, properties[index]),
                  ),
                ),
        ),
      ],
    );
  }

  Object? _readValue(BlockNode node, BlockProperty property) {
    if (!property.targetStyle) {
      return node.props[property.key] ?? property.defaultValue;
    }
    return switch (property.key) {
      'backgroundColor' => node.style.backgroundColor ?? property.defaultValue,
      'foregroundColor' => node.style.foregroundColor ?? property.defaultValue,
      'borderColor' => node.style.borderColor ?? property.defaultValue,
      'borderRadius' => node.style.borderRadius ?? property.defaultValue,
      'borderWidth' => node.style.borderWidth ?? property.defaultValue,
      'fontSize' => node.style.fontSize ?? property.defaultValue,
      'lineHeight' => node.style.lineHeight ?? property.defaultValue,
      'letterSpacing' => node.style.letterSpacing ?? property.defaultValue,
      'fontFamily' => node.style.fontFamily ?? property.defaultValue,
      'padding' => node.style.padding?.top ?? property.defaultValue,
      'margin' => node.style.margin?.top ?? property.defaultValue,
      _ => node.style.extra?[property.key] ?? property.defaultValue,
    };
  }
}

class _PropertyField extends ConsumerWidget {
  const _PropertyField({
    required this.pageId,
    required this.blockId,
    required this.property,
    required this.value,
    super.key,
  });

  final String pageId;
  final String blockId;
  final BlockProperty property;
  final Object? value;

  void _update(WidgetRef ref, Object? value) {
    final editor = ref.read(pageEditorProvider(pageId).notifier);
    if (property.targetStyle) {
      editor.updateStyle(blockId, property.key, value);
    } else {
      editor.updateProps(blockId, property.key, value);
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Text(property.label, style: Theme.of(context).textTheme.labelMedium),
      const SizedBox(height: 7),
      switch (property.kind) {
        PropertyKind.text => _PropertyText(
          value: value?.toString() ?? '',
          onChanged: (text) => _update(ref, text),
        ),
        PropertyKind.multiline => _PropertyText(
          value: value?.toString() ?? '',
          maxLines: 4,
          onChanged: (text) => _update(ref, text),
        ),
        PropertyKind.number => Row(
          children: [
            Expanded(
              child: Slider(
                value: ((value as num?)?.toDouble() ?? property.min ?? 0).clamp(
                  property.min ?? 0,
                  property.max ?? 100,
                ),
                min: property.min ?? 0,
                max: property.max ?? 100,
                onChanged: (amount) => _update(ref, amount),
              ),
            ),
            SizedBox(
              width: 48,
              child: Text(
                (value as num?)?.toStringAsFixed(0) ?? '0',
                textAlign: TextAlign.end,
              ),
            ),
          ],
        ),
        PropertyKind.choice => DropdownButtonFormField<String>(
          value: property.choices.contains(value?.toString())
              ? value.toString()
              : property.choices.firstOrNull,
          items: property.choices
              .map(
                (choice) =>
                    DropdownMenuItem(value: choice, child: Text(choice)),
              )
              .toList(growable: false),
          onChanged: (choice) {
            if (choice != null) _update(ref, choice);
          },
          decoration: const InputDecoration(isDense: true),
        ),
        PropertyKind.toggle => SwitchListTile.adaptive(
          contentPadding: EdgeInsets.zero,
          value: value == true,
          onChanged: (enabled) => _update(ref, enabled),
          title: Text(property.label),
        ),
        PropertyKind.color => _ColorProperty(
          value: value?.toString() ?? '#FFFFFF',
          onChanged: (color) => _update(ref, color),
        ),
        PropertyKind.image => _ImageProperty(
          value: value?.toString() ?? '',
          onChanged: (id) => _update(ref, id),
        ),
        PropertyKind.imageList => _ImageListProperty(
          value: value?.toString() ?? '',
          onChanged: (ids) => _update(ref, ids),
        ),
      },
    ],
  );
}

class _PropertyText extends StatefulWidget {
  const _PropertyText({
    required this.value,
    required this.onChanged,
    this.maxLines = 1,
  });

  final String value;
  final int maxLines;
  final ValueChanged<String> onChanged;

  @override
  State<_PropertyText> createState() => _PropertyTextState();
}

class _PropertyTextState extends State<_PropertyText> {
  late final TextEditingController _controller;
  late final FocusNode _focusNode;

  @override
  void initState() {
    super.initState();
    _controller = TextEditingController(text: widget.value);
    _focusNode = FocusNode();
  }

  @override
  void didUpdateWidget(covariant _PropertyText oldWidget) {
    super.didUpdateWidget(oldWidget);
    // Sync controller when external value changes (e.g. Undo/Redo or JSON import),
    // while avoiding cursor jumps during normal user typing where _controller.text == widget.value.
    if (widget.value != _controller.text &&
        (!_focusNode.hasFocus || oldWidget.value != widget.value)) {
      final prevOffset = _controller.selection.isValid
          ? _controller.selection.baseOffset
          : widget.value.length;
      final clampedOffset = prevOffset.clamp(0, widget.value.length);
      _controller.value = TextEditingValue(
        text: widget.value,
        selection: TextSelection.collapsed(offset: clampedOffset),
      );
    }
  }

  @override
  void dispose() {
    _focusNode.dispose();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => TextField(
    controller: _controller,
    focusNode: _focusNode,
    maxLines: widget.maxLines,
    onChanged: widget.onChanged,
    decoration: const InputDecoration(isDense: true),
  );
}

class _ColorProperty extends StatelessWidget {
  const _ColorProperty({required this.value, required this.onChanged});
  final String value;
  final ValueChanged<String> onChanged;

  static const _colors = [
    '#FFFFFF',
    '#EAF4F7',
    '#C0D0D8',
    '#111827',
    '#103044',
    '#0D2030',
    '#43D9C3',
    '#FFB86B',
    '#F08A8A',
    '#748FFC',
    '#8CE0A8',
    '#D8A7FF',
  ];

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Wrap(
        spacing: 7,
        runSpacing: 7,
        children: _colors
            .map(
              (color) => InkWell(
                onTap: () => onChanged(color),
                borderRadius: BorderRadius.circular(20),
                child: Container(
                  width: 26,
                  height: 26,
                  decoration: BoxDecoration(
                    color: _parseColor(color),
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: value.toUpperCase() == color
                          ? Theme.of(context).colorScheme.primary
                          : Theme.of(context).dividerColor,
                      width: value.toUpperCase() == color ? 3 : 1,
                    ),
                  ),
                ),
              ),
            )
            .toList(),
      ),
      const SizedBox(height: 8),
      _PropertyText(value: value, onChanged: onChanged),
    ],
  );
}

class _ImageProperty extends ConsumerWidget {
  const _ImageProperty({required this.value, required this.onChanged});
  final String value;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final assets = ref.watch(mediaProvider);
    final label = assets.when(
      loading: () => 'Đang tải Media Library…',
      error: (error, stackTrace) => 'Tải Media Library thất bại · Thử lại',
      data: (items) => items.isEmpty
          ? 'Chưa có ảnh · Mở Media Library'
          : value.isEmpty
          ? 'Chọn từ Media Library'
          : 'Đổi ảnh nền',
    );
    return OutlinedButton.icon(
      onPressed: assets.isLoading
          ? null
          : () async {
              try {
                final items = await ref.read(mediaProvider.future);
                if (!context.mounted) return;
                final selected = await showDialog<String>(
                  context: context,
                  builder: (context) => _ImagePickerDialog(assets: items),
                );
                if (selected != null) onChanged(selected);
              } catch (error) {
                if (context.mounted) {
                  AppToast.show(
                    context,
                    'Không tải được Media Library: $error',
                    error: true,
                  );
                }
              }
            },
      icon: const Icon(Icons.image_search_outlined),
      label: Text(label),
    );
  }
}

class _ImageListProperty extends ConsumerWidget {
  const _ImageListProperty({required this.value, required this.onChanged});

  final String value;
  final ValueChanged<String> onChanged;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final assets = ref.watch(mediaProvider);
    return OutlinedButton.icon(
      onPressed: assets.isLoading
          ? null
          : () async {
              try {
                final images = await ref.read(mediaProvider.future);
                if (!context.mounted) return;
                final selected = await showDialog<List<String>>(
                  context: context,
                  builder: (context) => _MultiImagePickerDialog(
                    assets: images,
                    initialSelection: value
                        .split(',')
                        .map((id) => id.trim())
                        .where((id) => id.isNotEmpty)
                        .toSet(),
                  ),
                );
                if (selected != null) onChanged(selected.join(','));
              } catch (error) {
                if (context.mounted) {
                  AppToast.show(
                    context,
                    'Không tải được Media Library: $error',
                    error: true,
                  );
                }
              }
            },
      icon: const Icon(Icons.photo_library_outlined),
      label: Text(
        assets.when(
          loading: () => 'Đang tải Media Library…',
          error: (error, stackTrace) => 'Media Library lỗi · Thử lại',
          data: (items) => value.isEmpty
              ? 'Chọn nhiều ảnh từ Media Library'
              : '${value.split(',').where((id) => id.trim().isNotEmpty).length} ảnh đã chọn',
        ),
      ),
    );
  }
}

class _MultiImagePickerDialog extends StatefulWidget {
  const _MultiImagePickerDialog({
    required this.assets,
    required this.initialSelection,
  });

  final List<Map<String, dynamic>> assets;
  final Set<String> initialSelection;

  @override
  State<_MultiImagePickerDialog> createState() =>
      _MultiImagePickerDialogState();
}

class _MultiImagePickerDialogState extends State<_MultiImagePickerDialog> {
  late final Set<String> _selected = {...widget.initialSelection};

  @override
  Widget build(BuildContext context) {
    final images = widget.assets
        .where(
          (asset) =>
              asset['mime_type']?.toString().startsWith('image/') == true,
        )
        .toList(growable: false);
    return AlertDialog(
      title: const Text('Chọn nhiều ảnh từ Media Library'),
      content: SizedBox(
        width: 540,
        height: 440,
        child: images.isEmpty
            ? const EmptyStateView(
                title: 'Chưa có ảnh',
                description: 'Tải ảnh lên Media Library trước khi chọn.',
                icon: Icons.image_not_supported_outlined,
              )
            : ListView.builder(
                itemCount: images.length,
                itemBuilder: (context, index) {
                  final image = images[index];
                  final id = image['id']?.toString() ?? '';
                  if (id.isEmpty) return const SizedBox.shrink();
                  return CheckboxListTile(
                    value: _selected.contains(id),
                    onChanged: (checked) => setState(() {
                      if (checked == true) {
                        _selected.add(id);
                      } else {
                        _selected.remove(id);
                      }
                    }),
                    secondary: const Icon(Icons.image_outlined),
                    title: Text(image['name']?.toString() ?? id),
                    subtitle: Text(id),
                  );
                },
              ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Hủy'),
        ),
        FilledButton(
          onPressed: () => Navigator.pop(context, _selected.toList()),
          child: Text('Dùng ${_selected.length} ảnh'),
        ),
      ],
    );
  }
}

class _ImagePickerDialog extends StatelessWidget {
  const _ImagePickerDialog({required this.assets});
  final List<Map<String, dynamic>> assets;

  @override
  Widget build(BuildContext context) {
    final images = assets
        .where(
          (asset) =>
              asset['mime_type']?.toString().startsWith('image/') == true,
        )
        .toList();
    return AlertDialog(
      title: const Text('Chọn ảnh từ Media Library'),
      content: SizedBox(
        width: 560,
        height: 420,
        child: images.isEmpty
            ? const EmptyStateView(
                title: 'Chưa có ảnh',
                description: 'Tải ảnh lên Media Library trước khi chọn.',
                icon: Icons.image_not_supported_outlined,
              )
            : GridView.builder(
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 3,
                  crossAxisSpacing: 10,
                  mainAxisSpacing: 10,
                  childAspectRatio: 1.5,
                ),
                itemCount: images.length,
                itemBuilder: (context, index) {
                  final image = images[index];
                  final id = image['id'].toString();
                  return Card(
                    child: InkWell(
                      onTap: () => Navigator.pop(context, id),
                      child: Center(
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.image_outlined),
                            const SizedBox(height: 6),
                            Padding(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 8,
                              ),
                              child: Text(
                                image['name']?.toString() ?? 'Image',
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                          ],
                        ),
                      ),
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

Color _parseColor(String value) {
  final input = value.replaceFirst('#', '');
  final hex = int.tryParse(input, radix: 16);
  if (hex == null) return Colors.white;
  return Color(input.length == 6 ? 0xFF000000 | hex : hex);
}
