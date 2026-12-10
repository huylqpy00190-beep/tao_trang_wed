import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/network/api_client.dart';
import '../../../shared/widgets/app_components.dart';
import '../../media/media_provider.dart';
import '../business_models.dart';
import '../business_providers.dart';

class _PackageDraftControllers {
  _PackageDraftControllers({
    this.id = '',
    String name = '',
    String price = '0',
    String period = '',
    String description = '',
    this.isPopular = false,
    String features = '',
  }) : nameCtrl = TextEditingController(text: name),
       priceCtrl = TextEditingController(text: price),
       periodCtrl = TextEditingController(text: period),
       descCtrl = TextEditingController(text: description),
       featuresCtrl = TextEditingController(text: features);

  final String id;
  final TextEditingController nameCtrl;
  final TextEditingController priceCtrl;
  final TextEditingController periodCtrl;
  final TextEditingController descCtrl;
  final TextEditingController featuresCtrl;
  bool isPopular;

  void dispose() {
    nameCtrl.dispose();
    priceCtrl.dispose();
    periodCtrl.dispose();
    descCtrl.dispose();
    featuresCtrl.dispose();
  }
}

class ProductFormDialog extends ConsumerStatefulWidget {
  const ProductFormDialog({
    required this.categories,
    this.initial,
    super.key,
  });

  final List<ShopCategory> categories;
  final ShopProduct? initial;

  @override
  ConsumerState<ProductFormDialog> createState() => _ProductFormDialogState();
}

class _ProductFormDialogState extends ConsumerState<ProductFormDialog> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _nameCtrl;
  late final TextEditingController _descCtrl;
  late final TextEditingController _priceCtrl;
  late final TextEditingController _inventoryCtrl;
  late final TextEditingController _imageIdCtrl;
  final List<_PackageDraftControllers> _packages = [];

  late String _categoryId;
  late String _status;
  late String _currency;
  late String _itemKind;
  late bool _isFeatured;
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    final p = widget.initial;
    _nameCtrl = TextEditingController(text: p?.name ?? '');
    _descCtrl = TextEditingController(text: p?.description ?? '');
    _priceCtrl = TextEditingController(
      text: p != null ? p.priceMinor.toString() : '0',
    );
    _inventoryCtrl = TextEditingController(
      text: p?.inventoryQuantity?.toString() ?? '',
    );
    _imageIdCtrl = TextEditingController(text: p?.imageId ?? '');
    _categoryId = p?.categoryId ?? '';
    if (_categoryId.isNotEmpty &&
        !widget.categories.any((c) => c.id == _categoryId)) {
      _categoryId = '';
    }
    _status = p?.status ?? 'active';
    _currency = p?.currency ?? 'VND';
    _itemKind = p?.itemKind ?? 'product';
    _isFeatured = p?.isFeatured ?? false;

    if (p != null) {
      for (final pkg in p.packages) {
        _packages.add(
          _PackageDraftControllers(
            id: pkg.id,
            name: pkg.name,
            price: pkg.priceMinor.toString(),
            period: pkg.period,
            description: pkg.description,
            isPopular: pkg.isPopular,
            features: pkg.features.join('\n'),
          ),
        );
      }
    }
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    _descCtrl.dispose();
    _priceCtrl.dispose();
    _inventoryCtrl.dispose();
    _imageIdCtrl.dispose();
    for (final pkg in _packages) {
      pkg.dispose();
    }
    super.dispose();
  }

  void _addPackage() {
    setState(() {
      _packages.add(
        _PackageDraftControllers(
          name: 'Gói tiêu chuẩn',
          price: _priceCtrl.text.trim().isEmpty ? '0' : _priceCtrl.text.trim(),
          period: '/tháng',
        ),
      );
    });
  }

  void _removePackage(int index) {
    setState(() {
      final removed = _packages.removeAt(index);
      removed.dispose();
    });
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _saving = true);
    try {
      final priceMinor = int.tryParse(_priceCtrl.text.trim()) ?? 0;
      final invText = _inventoryCtrl.text.trim();
      final inv = invText.isEmpty ? null : int.tryParse(invText);

      final packagesJson = _packages
          .where((p) => p.nameCtrl.text.trim().isNotEmpty)
          .map(
            (p) => <String, dynamic>{
              if (p.id.isNotEmpty) 'id': p.id,
              'name': p.nameCtrl.text.trim(),
              'priceMinor': int.tryParse(p.priceCtrl.text.trim()) ?? 0,
              'period': p.periodCtrl.text.trim(),
              'description': p.descCtrl.text.trim(),
              'isPopular': p.isPopular,
              'features': p.featuresCtrl.text
                  .split('\n')
                  .map((e) => e.trim())
                  .where((e) => e.isNotEmpty)
                  .toList(),
            },
          )
          .toList();

      final payload = <String, dynamic>{
        'name': _nameCtrl.text.trim(),
        'description': _descCtrl.text.trim(),
        'priceMinor': priceMinor,
        'currency': _currency,
        'status': _status,
        'inventoryQuantity': inv,
        'categoryId': _categoryId.isEmpty ? null : _categoryId,
        'imageId': _imageIdCtrl.text.trim().isEmpty
            ? null
            : _imageIdCtrl.text.trim(),
        'isFeatured': _isFeatured,
        'itemKind': _itemKind,
        'packages': packagesJson,
      };

      final actions = ref.read(businessActionsProvider);
      if (widget.initial == null) {
        await actions.createProduct(payload);
      } else {
        await actions.updateProduct(widget.initial!.id, payload);
      }
      if (mounted) Navigator.of(context).pop(true);
    } catch (error) {
      if (mounted) {
        AppToast.show(context, apiErrorMessage(error), error: true);
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final mediaAssets = ref.watch(mediaProvider).valueOrNull ?? const [];
    final imageAssets = mediaAssets.where((asset) {
      final mime =
          (asset['mime_type'] ?? asset['mimeType'])?.toString() ?? '';
      return mime.startsWith('image/') || mime.isEmpty;
    }).toList(growable: false);

    return AlertDialog(
      title: Text(
        widget.initial == null
            ? 'Thêm sản phẩm / Gói dịch vụ'
            : 'Chỉnh sửa sản phẩm / Gói',
      ),
      content: SizedBox(
        width: 680,
        child: Form(
          key: _formKey,
          child: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: AppTextField(
                        controller: _nameCtrl,
                        label: 'Tên sản phẩm / dịch vụ *',
                        validator: (v) =>
                            v == null || v.trim().isEmpty
                            ? 'Nhập tên sản phẩm'
                            : null,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        initialValue: _itemKind,
                        decoration: const InputDecoration(
                          labelText: 'Phân loại',
                        ),
                        items: const [
                          DropdownMenuItem(
                            value: 'product',
                            child: Text('Sản phẩm vật lý / Món'),
                          ),
                          DropdownMenuItem(
                            value: 'service_package',
                            child: Text('Gói dịch vụ'),
                          ),
                        ],
                        onChanged: (v) {
                          if (v != null) setState(() => _itemKind = v);
                        },
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: AppTextField(
                        controller: _priceCtrl,
                        label: 'Giá cơ bản *',
                        keyboardType: TextInputType.number,
                        validator: (v) {
                          final parsed = int.tryParse(v?.trim() ?? '');
                          if (parsed == null || parsed < 0) {
                            return 'Nhập số không âm';
                          }
                          return null;
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    SizedBox(
                      width: 110,
                      child: DropdownButtonFormField<String>(
                        initialValue: _currency,
                        decoration: const InputDecoration(labelText: 'Tiền tệ'),
                        items: const [
                          DropdownMenuItem(value: 'VND', child: Text('VND')),
                          DropdownMenuItem(value: 'USD', child: Text('USD')),
                        ],
                        onChanged: (v) {
                          if (v != null) setState(() => _currency = v);
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: AppTextField(
                        controller: _inventoryCtrl,
                        label: 'Tồn kho (trống = không giới hạn)',
                        keyboardType: TextInputType.number,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        initialValue: _categoryId,
                        decoration: const InputDecoration(
                          labelText: 'Danh mục',
                        ),
                        items: [
                          const DropdownMenuItem(
                            value: '',
                            child: Text('— Chưa phân danh mục —'),
                          ),
                          ...widget.categories.map(
                            (c) => DropdownMenuItem(
                              value: c.id,
                              child: Text(c.name),
                            ),
                          ),
                        ],
                        onChanged: (v) =>
                            setState(() => _categoryId = v ?? ''),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        initialValue: _status,
                        decoration: const InputDecoration(
                          labelText: 'Trạng thái bán',
                        ),
                        items: const [
                          DropdownMenuItem(
                            value: 'active',
                            child: Text('Đang mở bán'),
                          ),
                          DropdownMenuItem(
                            value: 'draft',
                            child: Text('Bản nháp'),
                          ),
                          DropdownMenuItem(
                            value: 'out_of_stock',
                            child: Text('Tạm hết hàng'),
                          ),
                        ],
                        onChanged: (v) {
                          if (v != null) setState(() => _status = v);
                        },
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: AppTextField(
                        controller: _imageIdCtrl,
                        label: 'ID Ảnh từ thư viện Media (tùy chọn)',
                      ),
                    ),
                    if (imageAssets.isNotEmpty) ...[
                      const SizedBox(width: 10),
                      PopupMenuButton<String>(
                        tooltip: 'Chọn nhanh ảnh đã tải lên',
                        icon: const Icon(Icons.photo_library_outlined),
                        onSelected: (id) {
                          setState(() => _imageIdCtrl.text = id);
                        },
                        itemBuilder: (_) => imageAssets
                            .take(20)
                            .map(
                              (asset) => PopupMenuItem<String>(
                                value: asset['id']?.toString() ?? '',
                                child: Text(
                                  (asset['original_filename'] ??
                                          asset['fileName'] ??
                                          asset['id'])
                                      .toString(),
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ),
                            )
                            .toList(growable: false),
                      ),
                    ],
                  ],
                ),
                const SizedBox(height: 12),
                AppTextField(
                  controller: _descCtrl,
                  label: 'Mô tả chi tiết',
                  maxLines: 2,
                ),
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  value: _isFeatured,
                  title: const Text('Đánh dấu là sản phẩm / gói nổi bật'),
                  subtitle: const Text(
                    'Hiển thị trong block Sản phẩm nổi bật trên Studio',
                  ),
                  onChanged: (v) => setState(() => _isFeatured = v),
                ),
                const Divider(height: 24),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      'Các gói tùy chọn / Bảng giá (${_packages.length})',
                      style: Theme.of(context).textTheme.titleSmall?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    TextButton.icon(
                      onPressed: _addPackage,
                      icon: const Icon(Icons.add),
                      label: const Text('Thêm gói dịch vụ'),
                    ),
                  ],
                ),
                for (var i = 0; i < _packages.length; i++)
                  _buildPackageCard(context, i, _packages[i]),
              ],
            ),
          ),
        ),
      ),
      actions: [
        TextButton(
          onPressed: _saving ? null : () => Navigator.of(context).pop(false),
          child: const Text('Hủy'),
        ),
        FilledButton.icon(
          onPressed: _saving ? null : _submit,
          icon: _saving
              ? const SizedBox.square(
                  dimension: 16,
                  child: CircularProgressIndicator(strokeWidth: 2),
                )
              : const Icon(Icons.save_outlined, size: 18),
          label: Text(widget.initial == null ? 'Tạo mới' : 'Lưu thay đổi'),
        ),
      ],
    );
  }

  Widget _buildPackageCard(
    BuildContext context,
    int index,
    _PackageDraftControllers pkg,
  ) => Card(
    margin: const EdgeInsets.only(top: 10),
    child: Padding(
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                flex: 2,
                child: AppTextField(
                  controller: pkg.nameCtrl,
                  label: 'Tên gói #${index + 1}',
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: AppTextField(
                  controller: pkg.priceCtrl,
                  label: 'Giá gói',
                  keyboardType: TextInputType.number,
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: AppTextField(
                  controller: pkg.periodCtrl,
                  label: 'Chu kỳ (VD: /tháng)',
                ),
              ),
              IconButton(
                tooltip: 'Xóa gói này',
                onPressed: () => _removePackage(index),
                icon: Icon(
                  Icons.delete_outline,
                  color: Theme.of(context).colorScheme.error,
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          AppTextField(
            controller: pkg.descCtrl,
            label: 'Mô tả ngắn gói',
          ),
          const SizedBox(height: 10),
          AppTextField(
            controller: pkg.featuresCtrl,
            label: 'Quyền lợi gói (mỗi dòng 1 quyền lợi)',
            maxLines: 3,
          ),
          CheckboxListTile(
            contentPadding: EdgeInsets.zero,
            dense: true,
            value: pkg.isPopular,
            title: const Text('Gói phổ biến / Đề xuất'),
            onChanged: (v) => setState(() => pkg.isPopular = v ?? false),
          ),
        ],
      ),
    ),
  );
}
