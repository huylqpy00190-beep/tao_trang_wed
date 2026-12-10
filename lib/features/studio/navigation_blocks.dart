import 'package:flutter/material.dart';

import '../../core/models/block_node.dart';
import '../../core/models/block_style.dart';
import 'block_types.dart';
import 'responsive_block.dart';

abstract final class NavigationBlockDefinitions {
  static final Map<String, BlockDefinition> all = {
    'nav_classic': _definition(
      type: 'nav_classic',
      label: 'Điều hướng Classic',
      icon: Icons.menu_outlined,
      mode: 'classic',
      tierCount: 1,
    ),
    'nav_two_tier': _definition(
      type: 'nav_two_tier',
      label: 'Điều hướng 2 tầng',
      icon: Icons.view_agenda_outlined,
      mode: 'two_tier',
      tierCount: 2,
    ),
    'nav_vertical': _definition(
      type: 'nav_vertical',
      label: 'Điều hướng dọc',
      icon: Icons.view_sidebar_outlined,
      mode: 'vertical',
      tierCount: 1,
    ),
    'nav_logo': _definition(
      type: 'nav_logo',
      label: 'Điều hướng có Logo',
      icon: Icons.branding_watermark_outlined,
      mode: 'logo',
      tierCount: 1,
    ),
    'nav_mega_menu': _definition(
      type: 'nav_mega_menu',
      label: 'Điều hướng Mega Menu',
      icon: Icons.grid_view_outlined,
      mode: 'mega',
      tierCount: 1,
    ),
    'nav_search': _definition(
      type: 'nav_search',
      label: 'Điều hướng có tìm kiếm',
      icon: Icons.search,
      mode: 'search',
      tierCount: 1,
    ),
  };

  static BlockDefinition _definition({
    required String type,
    required String label,
    required IconData icon,
    required String mode,
    required int tierCount,
  }) =>
      BlockDefinition(
        type: type,
        label: label,
        category: '01 · Điều hướng',
        icon: icon,
        defaultProps: {
          'brand': 'Studio Sandbox',
          'menuLabels': 'Trang chủ,Giới thiệu,Sản phẩm,Dịch vụ,Liên hệ',
          'utilityLabels': 'Hotline,Đăng nhập',
          'mobileBehavior': 'menu',
          'searchEnabled': mode == 'search',
        },
        defaultStyle: const BlockStyle(
          backgroundColor: '#0D2030',
          foregroundColor: '#EAF4F7',
          borderColor: '#244253',
          borderWidth: 1,
          padding: BlockSpacing(top: 14, right: 24, bottom: 14, left: 24),
        ),
        defaultResponsive: const ResponsiveStyle(
          mobile: BlockStyle(
            padding: BlockSpacing(top: 12, right: 12, bottom: 12, left: 12),
          ),
        ),
        propertySchema: [
          const BlockProperty(
            key: 'brand',
            label: 'Tên thương hiệu',
            kind: PropertyKind.text,
            defaultValue: 'Studio Sandbox',
          ),
          const BlockProperty(
            key: 'menuLabels',
            label: 'Nhãn menu (phân cách bằng dấu phẩy)',
            kind: PropertyKind.multiline,
            defaultValue: 'Trang chủ,Giới thiệu,Sản phẩm,Dịch vụ,Liên hệ',
          ),
          if (tierCount == 2)
            const BlockProperty(
              key: 'utilityLabels',
              label: 'Nhãn thanh trên',
              kind: PropertyKind.text,
              defaultValue: 'Hotline,Đăng nhập',
            ),
          const BlockProperty(
            key: 'mobileBehavior',
            label: 'Bố cục trên mobile',
            kind: PropertyKind.choice,
            choices: ['menu', 'stack', 'scroll'],
            defaultValue: 'menu',
          ),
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
            key: 'padding',
            label: 'Khoảng cách',
            kind: PropertyKind.number,
            targetStyle: true,
            min: 0,
            max: 56,
            defaultValue: 14,
          ),
        ],
        builder: (node, context) => NavigationPreset(node: node, mode: mode),
      );
}

class NavigationPreset extends StatefulWidget {
  const NavigationPreset({required this.node, required this.mode, super.key});

  final BlockNode node;
  final String mode;

  @override
  State<NavigationPreset> createState() => _NavigationPresetState();
}

class _NavigationPresetState extends State<NavigationPreset> {
  bool _mobileMenuOpen = false;
  bool _searchOpen = false;

  @override
  Widget build(BuildContext context) => ResponsiveBlock(
        node: widget.node,
        builder: (context, node, width) {
          final labels = (node.props['menuLabels']?.toString() ?? '')
              .split(',')
              .map((label) => label.trim())
              .where((label) => label.isNotEmpty)
              .toList(growable: false);
          final isMobile = width < 620;
          final vertical = widget.mode == 'vertical';
          final background = blockColor(
            node.style.backgroundColor,
            const Color(0xFF0D2030),
          );
          final foreground = blockColor(
            node.style.foregroundColor,
            const Color(0xFFEAF4F7),
          );
          final links = _buildLinks(labels, foreground);
          final brand = node.props['brand']?.toString() ?? '';

          return Container(
            width: double.infinity,
            color: background,
            padding: blockPadding(node, fallback: 14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                if (widget.mode == 'two_tier')
                  Align(
                    alignment: Alignment.centerRight,
                    child: Text(
                      node.props['utilityLabels']?.toString() ?? '',
                      style: TextStyle(color: foreground.withValues(alpha: .75)),
                    ),
                  ),
                if (widget.mode == 'two_tier') const Divider(height: 16),
                Row(
                  children: [
                    if (widget.mode == 'logo' || widget.mode == 'mega')
                      Padding(
                        padding: const EdgeInsets.only(right: 18),
                        child: Icon(Icons.waves_rounded, color: foreground),
                      ),
                    if (widget.mode == 'logo' || widget.mode == 'mega')
                      Flexible(
                        child: Text(
                          brand,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            color: foreground,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                    if (widget.mode == 'classic' && !isMobile)
                      Text(
                        brand,
                        style: TextStyle(
                          color: foreground,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    if (!vertical && !isMobile) const Spacer(),
                    if (_searchOpen && widget.mode == 'search')
                      const Expanded(
                        child: TextField(
                          decoration: InputDecoration(
                            isDense: true,
                            hintText: 'Tìm kiếm',
                            prefixIcon: Icon(Icons.search),
                          ),
                        ),
                      ),
                    if (isMobile && widget.mode != 'vertical')
                      IconButton(
                        tooltip: _mobileMenuOpen ? 'Đóng menu' : 'Mở menu',
                        onPressed: () =>
                            setState(() => _mobileMenuOpen = !_mobileMenuOpen),
                        icon: Icon(
                          _mobileMenuOpen ? Icons.close : Icons.menu,
                          color: foreground,
                        ),
                      ),
                    if (widget.mode == 'search')
                      IconButton(
                        tooltip: 'Tìm kiếm',
                        onPressed: () => setState(() => _searchOpen = !_searchOpen),
                        icon: Icon(Icons.search, color: foreground),
                      ),
                    if (widget.mode == 'classic' && isMobile)
                      Text(
                        brand,
                        style: TextStyle(
                          color: foreground,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                  ],
                ),
                if (!isMobile || _mobileMenuOpen || vertical)
                  Padding(
                    padding: EdgeInsets.only(top: widget.mode == 'two_tier' ? 10 : 0),
                    child: widget.mode == 'mega'
                        ? _MegaLinks(labels: labels, color: foreground)
                        : vertical || (isMobile && node.props['mobileBehavior'] == 'stack')
                            ? Column(
                                crossAxisAlignment: CrossAxisAlignment.stretch,
                                children: links,
                              )
                            : SingleChildScrollView(
                                scrollDirection: Axis.horizontal,
                                child: Row(children: links),
                              ),
                  ),
              ],
            ),
          );
        },
      );

  List<Widget> _buildLinks(List<String> labels, Color color) => labels
      .map(
        (label) => Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
          child: TextButton(
            onPressed: () {},
            child: Text(label, style: TextStyle(color: color)),
          ),
        ),
      )
      .toList(growable: false);
}

class _MegaLinks extends StatelessWidget {
  const _MegaLinks({required this.labels, required this.color});

  final List<String> labels;
  final Color color;

  @override
  Widget build(BuildContext context) => Wrap(
        spacing: 8,
        runSpacing: 8,
        children: labels
            .map(
              (label) => ActionChip(
                avatar: Icon(Icons.arrow_outward, size: 15, color: color),
                label: Text(label),
                onPressed: () {},
              ),
            )
            .toList(growable: false),
      );
}
