import 'dart:convert';

import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

abstract final class TemplateSeeds {
  static bool _seededInProcess = false;
  static const _uuid = Uuid();

  static const Set<String> allowedIndustries = {
    'restaurant',
    'beauty_salon',
    'market',
    'pos_tech',
    'business',
    'design_coding',
  };

  static const Set<String> allowedAppearances = {'light', 'dark'};

  static Future<void> ensureSeeded(Connection db) async {
    if (_seededInProcess) return;
    final presets = _systemTemplates();
    for (final preset in presets) {
      await db.execute(
        Sql.named('''
          INSERT INTO templates(tenant_id, name, slug, industry, appearance, document, is_system, status)
          VALUES (NULL, @name, @slug, @industry, @appearance, @document::jsonb, true, 'active')
          ON CONFLICT (tenant_id, slug) DO NOTHING
        '''),
        parameters: {
          'name': preset.name,
          'slug': preset.slug,
          'industry': preset.industry,
          'appearance': preset.appearance,
          'document': jsonEncode(preset.document),
        },
      );
    }
    _seededInProcess = true;
  }

  static Map<String, dynamic> clonePageDocumentWithFreshIds({
    required Map<String, dynamic> templateDoc,
    required String pageId,
    required String tenantId,
    required String siteId,
    required String title,
    required String slug,
    required bool isHome,
  }) {
    final rawSections = templateDoc['sections'] is List
        ? templateDoc['sections'] as List<dynamic>
        : (templateDoc['page'] is Map &&
                  (templateDoc['page'] as Map)['sections'] is List
              ? (templateDoc['page'] as Map)['sections'] as List<dynamic>
              : const <dynamic>[]);

    final clonedSections = rawSections
        .whereType<Map<dynamic, dynamic>>()
        .map((section) => _cloneSection(Map<String, dynamic>.from(section)))
        .toList();

    final seo = templateDoc['seo'] is Map
        ? Map<String, dynamic>.from(templateDoc['seo'] as Map)
        : <String, dynamic>{};
    final pageSettings = templateDoc['pageSettings'] is Map
        ? Map<String, dynamic>.from(templateDoc['pageSettings'] as Map)
        : <String, dynamic>{
            'transition': 'fade',
            'transitionDurationMs': 300,
            'showInNavigation': true,
            'extra': <String, dynamic>{
              'pageType': isHome ? 'home' : 'blank',
              'studioMode': 'classic',
            },
          };

    return <String, dynamic>{
      'id': pageId,
      'tenantId': tenantId,
      'siteId': siteId,
      'title': title,
      'slug': slug,
      'status': 'draft',
      'isHome': isHome,
      'sortOrder': 0,
      'schemaVersion': 1,
      'sections': clonedSections,
      'seo': seo,
      'settings': pageSettings,
    };
  }

  static Map<String, dynamic> extractSiteSettings(
    Map<String, dynamic> templateDoc, {
    required String appearance,
    required String siteName,
  }) {
    final isDark = appearance == 'dark';
    final defaults = defaultSiteSettings(
      dark: isDark,
      companyName: siteName,
    );
    final custom = templateDoc['siteSettings'];
    if (custom is! Map) return defaults;
    final customMap = Map<String, dynamic>.from(custom);
    return <String, dynamic>{
      'theme': <String, dynamic>{
        ...(defaults['theme'] as Map<String, dynamic>),
        if (customMap['theme'] is Map)
          ...Map<String, dynamic>.from(customMap['theme'] as Map),
      },
      'layout': <String, dynamic>{
        ...(defaults['layout'] as Map<String, dynamic>),
        if (customMap['layout'] is Map)
          ...Map<String, dynamic>.from(customMap['layout'] as Map),
      },
      'popup': <String, dynamic>{
        ...(defaults['popup'] as Map<String, dynamic>),
        if (customMap['popup'] is Map)
          ...Map<String, dynamic>.from(customMap['popup'] as Map),
      },
      'footer': <String, dynamic>{
        ...(defaults['footer'] as Map<String, dynamic>),
        if (customMap['footer'] is Map)
          ...Map<String, dynamic>.from(customMap['footer'] as Map),
        'companyName': siteName,
      },
    };
  }

  static List<Map<String, dynamic>> extractNavigationItems(
    Map<String, dynamic> templateDoc, {
    required String homePageId,
  }) {
    final raw = templateDoc['navigationItems'];
    if (raw is List && raw.isNotEmpty) {
      return raw
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (item) => _cloneNavItem(
              Map<String, dynamic>.from(item),
              homePageId: homePageId,
            ),
          )
          .toList();
    }
    return defaultNavigationItems(homePageId: homePageId);
  }

  static Map<String, dynamic> defaultSiteSettings({
    bool dark = false,
    String companyName = 'Studio Sandbox',
  }) =>
      <String, dynamic>{
        'theme': <String, dynamic>{
          'mode': dark ? 'dark' : 'light',
          'primaryColor': dark ? '#43D9C3' : '#087E79',
          'secondaryColor': dark ? '#A3F2D8' : '#2D8F9B',
          'backgroundColor': dark ? '#07131F' : '#F4F8FA',
          'textColor': dark ? '#EAF4F7' : '#172B3A',
        },
        'layout': <String, dynamic>{
          'leftMenuWidth': 300.0,
          'rightMenuWidth': 310.0,
          'leftMenuEnabled': false,
          'rightMenuEnabled': false,
        },
        'popup': <String, dynamic>{
          'enabled': false,
          'title': 'Ưu đãi thành viên mới',
          'message': 'Đăng ký ngay hôm nay để nhận ưu đãi 15% cho đơn đầu tiên.',
          'ctaLabel': 'Nhận ưu đãi',
          'ctaUrl': '#lien-he',
          'delaySeconds': 3,
          'triggerCondition': 'after_delay',
          'targetPages': 'all',
        },
        'footer': <String, dynamic>{
          'enabled': true,
          'companyName': companyName,
          'tagline': 'Giải pháp website chuyên nghiệp đa ngành nghề.',
          'phone': '0901 234 567',
          'email': 'contact@studio-sandbox.vn',
          'address': '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
          'workingHours': '08:00 - 21:00 (Thứ 2 - Chủ nhật)',
          'facebookUrl': 'https://facebook.com',
          'zaloUrl': 'https://zalo.me',
          'copyrightText': '© 2026 $companyName. All rights reserved.',
        },
      };

  static List<Map<String, dynamic>> defaultNavigationItems({
    String? homePageId,
  }) =>
      <Map<String, dynamic>>[
        <String, dynamic>{
          'id': _uuid.v4(),
          'label': 'Trang chủ',
          'url': '/',
          'pageId': homePageId,
          'openInNewTab': false,
          'visible': true,
          'children': <Map<String, dynamic>>[],
        },
        <String, dynamic>{
          'id': _uuid.v4(),
          'label': 'Giới thiệu',
          'url': '/gioi-thieu',
          'pageId': null,
          'openInNewTab': false,
          'visible': true,
          'children': <Map<String, dynamic>>[],
        },
        <String, dynamic>{
          'id': _uuid.v4(),
          'label': 'Dịch vụ & Sản phẩm',
          'url': '/dich-vu',
          'pageId': null,
          'openInNewTab': false,
          'visible': true,
          'children': <Map<String, dynamic>>[
            <String, dynamic>{
              'id': _uuid.v4(),
              'label': 'Gói tiêu chuẩn',
              'url': '/dich-vu/tieu-chuan',
              'pageId': null,
              'openInNewTab': false,
              'visible': true,
              'children': <Map<String, dynamic>>[],
            },
            <String, dynamic>{
              'id': _uuid.v4(),
              'label': 'Gói cao cấp',
              'url': '/dich-vu/cao-cap',
              'pageId': null,
              'openInNewTab': false,
              'visible': true,
              'children': <Map<String, dynamic>>[],
            },
          ],
        },
        <String, dynamic>{
          'id': _uuid.v4(),
          'label': 'Liên hệ',
          'url': '#lien-he',
          'pageId': null,
          'openInNewTab': false,
          'visible': true,
          'children': <Map<String, dynamic>>[],
        },
      ];

  static Map<String, dynamic> _cloneSection(Map<String, dynamic> section) {
    final children = (section['children'] as List<dynamic>? ?? const [])
        .whereType<Map<dynamic, dynamic>>()
        .map((child) => _cloneBlock(Map<String, dynamic>.from(child)))
        .toList();
    return <String, dynamic>{
      ...section,
      'id': _uuid.v4(),
      'children': children,
    };
  }

  static Map<String, dynamic> _cloneBlock(Map<String, dynamic> node) {
    final children = (node['children'] as List<dynamic>? ?? const [])
        .whereType<Map<dynamic, dynamic>>()
        .map((child) => _cloneBlock(Map<String, dynamic>.from(child)))
        .toList();
    return <String, dynamic>{
      ...node,
      'id': _uuid.v4(),
      'children': children,
    };
  }

  static Map<String, dynamic> _cloneNavItem(
    Map<String, dynamic> item, {
    required String homePageId,
  }) {
    final url = item['url']?.toString() ?? '/';
    final children = (item['children'] as List<dynamic>? ?? const [])
        .whereType<Map<dynamic, dynamic>>()
        .map(
          (child) => _cloneNavItem(
            Map<String, dynamic>.from(child),
            homePageId: homePageId,
          ),
        )
        .toList();
    return <String, dynamic>{
      'id': _uuid.v4(),
      'label': item['label']?.toString() ?? 'Mục menu',
      'url': url,
      'pageId': url == '/' ? homePageId : null,
      'openInNewTab': item['openInNewTab'] == true,
      'visible': item['visible'] != false,
      'children': children,
    };
  }

  static List<_TemplatePreset> _systemTemplates() => [
        _buildPreset(
          name: 'Bistro Lumière · Nhà hàng Âu Sáng',
          slug: 'bistro-lumiere-light',
          industry: 'restaurant',
          appearance: 'light',
          description:
              'Mẫu nhà hàng & quán ăn tông sáng thanh lịch, kèm thực đơn món đặc trưng và form đặt bàn.',
          primary: '#B85D19',
          secondary: '#D98A3C',
          background: '#FFFDF9',
          text: '#23180F',
          heroBg: '#2C1B10',
          heroTitle: 'Trải nghiệm ẩm thực tinh tế giữa lòng thành phố',
          heroSubtitle:
              'Nguyên liệu tươi tuyển chọn mỗi ngày cùng không gian ấm cúng cho buổi hẹn trọn vẹn.',
          ctaLabel: 'Đặt bàn ngay',
          middleBlocks: [
            _block(
              'restaurant_menu',
              props: {
                'title': 'Thực đơn Bếp trưởng gợi ý',
                'subtitle': 'Món ngon chế biến trong ngày',
                'columns': 2,
              },
              bg: '#FFF6EC',
              fg: '#23180F',
            ),
            _block(
              'booking_form',
              props: {
                'title': 'Đặt bàn trước',
                'description': 'Giữ chỗ khung giờ đẹp cho gia đình & đối tác.',
                'buttonLabel': 'Xác nhận đặt bàn',
              },
              bg: '#FFFFFF',
              fg: '#23180F',
            ),
          ],
        ),
        _buildPreset(
          name: 'Noir Izakaya · Ẩm thực Đêm Tối',
          slug: 'noir-izakaya-dark',
          industry: 'restaurant',
          appearance: 'dark',
          description:
              'Mẫu nhà hàng fine-dining & lounge tông tối sang trọng, nổi bật hình ảnh món ăn và ưu đãi đêm.',
          primary: '#F59E0B',
          secondary: '#FBBF24',
          background: '#0B0F17',
          text: '#F3F4F6',
          heroBg: '#161E2E',
          heroTitle: 'Hương vị nướng than hoa & Cocktail thủ công',
          heroSubtitle:
              'Không gian riêng tư, âm nhạc acoustic và thực đơn omakase theo mùa.',
          ctaLabel: 'Khám phá thực đơn',
          middleBlocks: [
            _block(
              'restaurant_menu',
              props: {
                'title': 'Omakase & Signature Tapas',
                'subtitle': 'Phục vụ từ 17:30 - 23:30',
                'columns': 2,
              },
              bg: '#131A26',
              fg: '#F3F4F6',
            ),
            _block(
              'trust_reviews',
              props: {
                'title': 'Thực khách đánh giá 4.9/5',
                'description': 'Hơn 1.200 lượt đặt bàn mỗi tháng.',
              },
              bg: '#161E2E',
              fg: '#F3F4F6',
            ),
          ],
        ),
        _buildPreset(
          name: 'Aura Spa & Salon · Tông Sáng Tự Nhiên',
          slug: 'aura-spa-salon-light',
          industry: 'beauty_salon',
          appearance: 'light',
          description:
              'Mẫu thẩm mỹ viện, hair salon & spa chăm sóc da tông pastel dịu nhẹ kèm bảng gói liệu trình.',
          primary: '#9D4EDD',
          secondary: '#C77DFF',
          background: '#FCF8FF',
          text: '#241434',
          heroBg: '#3C1B56',
          heroTitle: 'Đánh thức vẻ đẹp rạng rỡ & thư giãn sâu',
          heroSubtitle:
              'Liệu trình chăm sóc da chuẩn y khoa, chuyên viên tận tâm 1 kèm 1.',
          ctaLabel: 'Đặt lịch hẹn Spa',
          middleBlocks: [
            _block(
              'service_packages',
              props: {
                'title': 'Gói liệu trình nổi bật',
                'description': 'Combo chăm sóc toàn diện ưu đãi đến 25%.',
              },
              bg: '#FFFFFF',
              fg: '#241434',
            ),
            _block(
              'booking_form',
              props: {
                'title': 'Đặt lịch tư vấn miễn phí',
                'description': 'Chọn khung giờ phù hợp để không phải chờ đợi.',
                'buttonLabel': 'Giữ lịch ngay',
              },
              bg: '#F5EBFF',
              fg: '#241434',
            ),
          ],
        ),
        _buildPreset(
          name: 'Velvet Beauty Lounge · Tông Tối Luxury',
          slug: 'velvet-beauty-dark',
          industry: 'beauty_salon',
          appearance: 'dark',
          description:
              'Mẫu clinic & salon cao cấp tông đen ánh kim, nhấn mạnh chứng nhận và kết quả trị liệu.',
          primary: '#E0AAFF',
          secondary: '#F4A261',
          background: '#110C18',
          text: '#F7EEFF',
          heroBg: '#20152E',
          heroTitle: 'Nghệ thuật tạo mẫu & Trẻ hóa chuyên sâu',
          heroSubtitle:
              'Công nghệ chuẩn quốc tế được cá nhân hóa riêng cho làn da của bạn.',
          ctaLabel: 'Xem bảng giá',
          middleBlocks: [
            _block(
              'pricing_columns',
              props: {
                'title': 'Bảng giá dịch vụ VIP',
                'description': 'Minh bạch chi phí, cam kết hiệu quả.',
              },
              bg: '#1A1125',
              fg: '#F7EEFF',
            ),
            _block(
              'trust_certificates',
              props: {
                'title': 'Chứng nhận & Công nghệ',
                'description': 'Thiết bị nhập khẩu chính hãng FDA Hoa Kỳ.',
              },
              bg: '#20152E',
              fg: '#F7EEFF',
            ),
          ],
        ),
        _buildPreset(
          name: 'FreshMart Organic · Siêu Thị & Cửa Hàng Sáng',
          slug: 'freshmart-organic-light',
          industry: 'market',
          appearance: 'light',
          description:
              'Mẫu cửa hàng bán lẻ, thực phẩm sạch & bách hóa hiện đại với lưới sản phẩm nổi bật.',
          primary: '#15803D',
          secondary: '#22C55E',
          background: '#F4FBF7',
          text: '#102A1B',
          heroBg: '#14532D',
          heroTitle: 'Nông sản hữu cơ tươi mới giao tận cửa trong 2 giờ',
          heroSubtitle:
              '100% truy xuất nguồn gốc từ nông trại đạt chuẩn VietGAP & GlobalGAP.',
          ctaLabel: 'Mua sắm ngay',
          middleBlocks: [
            _block(
              'shop_featured_products',
              props: {
                'title': 'Sản phẩm bán chạy hôm nay',
                'subtitle': 'Ưu đãi tươi ngon mỗi sáng',
                'columns': 3,
              },
              bg: '#FFFFFF',
              fg: '#102A1B',
            ),
            _block(
              'feature_icons',
              props: {
                'title': 'Cam kết từ FreshMart',
                'description': 'Đổi trả 24h · Giao nhanh 2h · Giá tốt mỗi ngày',
              },
              bg: '#E8F7EE',
              fg: '#102A1B',
            ),
          ],
        ),
        _buildPreset(
          name: 'NexPOS Cloud · Giải Pháp POS & Công Nghệ Tối',
          slug: 'nexpos-cloud-dark',
          industry: 'pos_tech',
          appearance: 'dark',
          description:
              'Mẫu landing page thiết bị POS, phần mềm SaaS & giải pháp thanh toán tông Ocean Tech.',
          primary: '#43D9C3',
          secondary: '#38BDF8',
          background: '#07131F',
          text: '#EAF4F7',
          heroBg: '#0D2030',
          heroTitle: 'Vận hành chuỗi cửa hàng thông minh trên một nền tảng',
          heroSubtitle:
              'Đồng bộ bán hàng, tồn kho, hóa đơn điện tử và báo cáo thời gian thực.',
          ctaLabel: 'Dùng thử miễn phí',
          middleBlocks: [
            _block(
              'business_statistics',
              props: {
                'title': 'Hiệu quả thực tế được chứng minh',
                'description': '99.95% Uptime · 15.000+ điểm bán tin dùng',
              },
              bg: '#0D2030',
              fg: '#EAF4F7',
            ),
            _block(
              'pricing_comparison',
              props: {
                'title': 'Gói giải pháp linh hoạt theo quy mô',
                'description': 'Từ cửa hàng đơn lẻ đến chuỗi đa chi nhánh.',
              },
              bg: '#11293B',
              fg: '#EAF4F7',
            ),
          ],
        ),
        _buildPreset(
          name: 'Apex Consulting · Doanh Nghiệp Tông Sáng',
          slug: 'apex-consulting-light',
          industry: 'business',
          appearance: 'light',
          description:
              'Mẫu website công ty, dịch vụ B2B & tư vấn doanh nghiệp chuẩn mực, tạo dựng uy tín.',
          primary: '#0F4C81',
          secondary: '#2563EB',
          background: '#F5F8FC',
          text: '#112031',
          heroBg: '#0F3057',
          heroTitle: 'Đồng hành chiến lược thúc đẩy tăng trưởng bền vững',
          heroSubtitle:
              'Tư vấn chuyển đổi số, tối ưu vận hành và tài chính doanh nghiệp chuyên sâu.',
          ctaLabel: 'Nhận hồ sơ năng lực',
          middleBlocks: [
            _block(
              'business_intro',
              props: {
                'title': 'Về Apex Consulting',
                'description':
                    'Hơn 12 năm kinh nghiệm triển khai cho hơn 300 doanh nghiệp trong khu vực.',
              },
              bg: '#FFFFFF',
              fg: '#112031',
            ),
            _block(
              'contact_form',
              props: {
                'title': 'Liên hệ chuyên gia tư vấn',
                'description': 'Phản hồi trong vòng 2 giờ làm việc.',
                'buttonLabel': 'Gửi yêu cầu',
              },
              bg: '#EAF1F9',
              fg: '#112031',
            ),
          ],
        ),
        _buildPreset(
          name: 'MonoCraft Studio · Design & Coding Tông Tối',
          slug: 'monocraft-studio-dark',
          industry: 'design_coding',
          appearance: 'dark',
          description:
              'Mẫu creative studio, agency thiết kế UI/UX & phát triển phần mềm hiện đại.',
          primary: '#43D9C3',
          secondary: '#A3F2D8',
          background: '#08121C',
          text: '#EAF4F7',
          heroBg: '#102536',
          heroTitle: 'Thiết kế sản phẩm số khác biệt & Tối ưu chuyển đổi',
          heroSubtitle:
              'Từ nhận diện thương hiệu, Design System đến ứng dụng Web & Mobile hiệu năng cao.',
          ctaLabel: 'Xem dự án tiêu biểu',
          middleBlocks: [
            _block(
              'feature_icons',
              props: {
                'title': 'Năng lực cốt lõi',
                'description': 'UI/UX Design · Flutter Web/App · Cloud Backend',
              },
              bg: '#0E2030',
              fg: '#EAF4F7',
            ),
            _block(
              'trust_faq',
              props: {
                'title': 'Quy trình hợp tác minh bạch',
                'description': 'Bàn giao đúng tiến độ với chuẩn code sạch.',
              },
              bg: '#132A3E',
              fg: '#EAF4F7',
            ),
          ],
        ),
      ];

  static _TemplatePreset _buildPreset({
    required String name,
    required String slug,
    required String industry,
    required String appearance,
    required String description,
    required String primary,
    required String secondary,
    required String background,
    required String text,
    required String heroBg,
    required String heroTitle,
    required String heroSubtitle,
    required String ctaLabel,
    required List<Map<String, dynamic>> middleBlocks,
  }) {
    final isDark = appearance == 'dark';
    final settings = defaultSiteSettings(dark: isDark, companyName: name);
    (settings['theme'] as Map<String, dynamic>)
      ..['mode'] = appearance
      ..['primaryColor'] = primary
      ..['secondaryColor'] = secondary
      ..['backgroundColor'] = background
      ..['textColor'] = text;

    return _TemplatePreset(
      name: name,
      slug: slug,
      industry: industry,
      appearance: appearance,
      document: <String, dynamic>{
        'description': description,
        'siteSettings': settings,
        'navigationItems': defaultNavigationItems(),
        'seo': <String, dynamic>{
          'title': name,
          'description': description,
        },
        'pageSettings': <String, dynamic>{
          'transition': 'fade',
          'transitionDurationMs': 300,
          'showInNavigation': true,
          'extra': <String, dynamic>{
            'pageType': 'home',
            'studioMode': 'classic',
          },
        },
        'sections': <Map<String, dynamic>>[
          <String, dynamic>{
            'id': _uuid.v4(),
            'visible': true,
            'children': <Map<String, dynamic>>[
              _block(
                'hero_banner',
                props: <String, dynamic>{
                  'title': heroTitle,
                  'subtitle': heroSubtitle,
                  'buttonLabel': ctaLabel,
                  'imageId': '',
                },
                bg: heroBg,
                fg: '#FFFFFF',
                paddingTop: 68,
                paddingBottom: 68,
              ),
              ...middleBlocks,
            ],
          },
        ],
      },
    );
  }

  static Map<String, dynamic> _block(
    String type, {
    required Map<String, dynamic> props,
    required String bg,
    required String fg,
    double paddingTop = 26,
    double paddingBottom = 26,
  }) =>
      <String, dynamic>{
        'id': _uuid.v4(),
        'type': type,
        'props': props,
        'visibility': 'visible',
        'style': <String, dynamic>{
          'backgroundColor': bg,
          'foregroundColor': fg,
          'borderRadius': 18.0,
          'padding': <String, dynamic>{
            'top': paddingTop,
            'right': 28.0,
            'bottom': paddingBottom,
            'left': 28.0,
          },
          'margin': <String, dynamic>{
            'top': 0.0,
            'right': 0.0,
            'bottom': 16.0,
            'left': 0.0,
          },
        },
        'children': <Map<String, dynamic>>[],
      };
}

class _TemplatePreset {
  const _TemplatePreset({
    required this.name,
    required this.slug,
    required this.industry,
    required this.appearance,
    required this.document,
  });

  final String name;
  final String slug;
  final String industry;
  final String appearance;
  final Map<String, dynamic> document;
}
