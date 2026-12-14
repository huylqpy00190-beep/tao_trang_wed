/**
 * 4 Mẫu Giao Diện Hệ Thống Mặc Định (System Seed Templates)
 * Tất cả đều sử dụng Normalized JSON AST chuẩn (NavClassic, HeroBanner, Mosaic5, Footer...)
 * và tích hợp biến động {{business.name}}, {{business.phone}}, {{business.address}}, {{business.logo_url}}
 */
export const SYSTEM_TEMPLATES_SEED = [
  // =========================================================================
  // 1. NHÀ HÀNG BISTRO (TÔNG TỐI) — restaurant / dark
  // =========================================================================
  {
    id: 'tpl-restaurant-bistro-dark',
    name: 'Nhà hàng Bistro (Tông tối)',
    description:
      'Phong cách Fine Dining & Wine Bistro huyền bí với tông nền đen-xanh than kết hợp điểm nhấn vàng hổ phách sang trọng, tôn vinh nghệ thuật ẩm thực buổi tối.',
    industry: 'restaurant',
    theme_mode: 'dark',
    thumbnail_url:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: {
      primaryColor: '#f59e0b',
      secondaryColor: '#0f172a',
      fontFamily: 'Georgia',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: {
            id: 'root',
            type: 'Container',
            parentId: null,
            props: { paddingY: 0, paddingX: 0, backgroundColor: '#0f172a', maxWidth: '100%' },
            childrenIds: ['nav_1', 'hero_1', 'menu_1', 'mosaic_1', 'awards_1', 'footer_1'],
          },
          nav_1: {
            id: 'nav_1',
            parentId: 'root',
            type: 'NavClassic',
            props: {
              logoUrl: '{{business.logo_url}}',
              brandName: '{{business.name}}',
              menuItems: [
                { label: 'Trang chủ', href: '/' },
                { label: 'Thực đơn tối', href: '#menu' },
                { label: 'Hầm rượu', href: '#gallery' },
                { label: 'Đặt bàn VIP', href: '#booking' },
              ],
              ctaLabel: 'Đặt bàn: {{business.phone}}',
              ctaHref: '#booking',
              backgroundColor: '#0f172a',
              textColor: '#f8fafc',
              accentColor: '#f59e0b',
              sticky: true,
            },
            childrenIds: [],
          },
          hero_1: {
            id: 'hero_1',
            parentId: 'root',
            type: 'HeroBanner',
            props: {
              title: 'Đêm Tiệc Ánh Nến & Rượu Vang Tinh Tuyển Tại {{business.name}}',
              subtitle:
                'Thưởng thức thực đơn Âu đương đại dưới ánh đèn vàng ấm áp ngay trung tâm — {{business.address}}.',
              backgroundImage:
                'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
              overlayOpacity: 65,
              ctaText: 'Giữ bàn tối nay',
              ctaUrl: '#booking',
              ctaColor: '#f59e0b',
              textColor: '#ffffff',
              align: 'center',
              paddingY: 128,
              paddingX: 32,
            },
            childrenIds: [],
          },
          menu_1: {
            id: 'menu_1',
            parentId: 'root',
            type: 'MenuCategoryTabs',
            props: {
              heading: 'Thực Đơn Tasting & Rượu Vang Tại {{business.name}}',
              ctaNote: 'Liên hệ Sommelier qua {{business.phone}} để đặt thực đơn ghép rượu riêng.',
              accentColor: '#f59e0b',
              backgroundColor: '#0f172a',
            },
            childrenIds: [],
          },
          mosaic_1: {
            id: 'mosaic_1',
            parentId: 'root',
            type: 'Mosaic5',
            props: {
              heading: 'Không Gian Đêm Nhạc & Món Đặc Sản {{business.name}}',
              subheading: 'Từng góc bàn được bài trí tinh tế cho những buổi hẹn hò và tiếp khách sang trọng.',
              images: [
                {
                  url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
                  caption: 'Thăn bò Wagyu nướng than gỗ sồi',
                },
                {
                  url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
                  caption: 'Bộ sưu tập vang đỏ Bordeaux',
                },
                {
                  url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
                  caption: 'Signature Smoked Cocktail',
                },
                {
                  url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
                  caption: 'Quầy Bar Lounge riêng tư',
                },
                {
                  url: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
                  caption: 'Tomahawk Steak phục vụ tại bàn',
                },
              ],
              gap: 16,
              borderRadius: 18,
              rowHeight: 210,
              backgroundColor: '#111827',
            },
            childrenIds: [],
          },
          awards_1: {
            id: 'awards_1',
            parentId: 'root',
            type: 'BookingVipBanner',
            props: {
              promoTag: 'ƯU ĐÃI TẶNG RƯỢU VANG KHAI TIỆC CHO BÀN ĐẶT TRƯỚC',
              heading: 'Đặt Phòng Tiệc Riêng Hoặc Bàn Đôi Lãng Mạn Tối Nay',
              subtext: 'Đội ngũ lễ tân {{business.name}} luôn sẵn sàng phục vụ quý khách.',
              phoneText: '{{business.phone}}',
              backgroundColor: '#1e293b',
              accentColor: '#f59e0b',
            },
            childrenIds: [],
          },
          footer_1: {
            id: 'footer_1',
            parentId: 'root',
            type: 'FooterMultiColumn',
            props: {
              brandName: '{{business.name}}',
              aboutText: 'Không gian Bistro & Wine Lounge sang trọng dành cho thực khách sành điệu.',
              address: '{{business.address}}',
              phone: '{{business.phone}}',
              email: '{{business.email}}',
              openHours: '17:00 – 23:30 (Tất cả các ngày trong tuần)',
              copyright: '© 2026 {{business.name}}. Bảo lưu mọi quyền.',
              backgroundColor: '#020617',
              accentColor: '#f59e0b',
            },
            childrenIds: [],
          },
        },
      },
    ],
  },

  // =========================================================================
  // 2. NHÀ HÀNG ẨM THỰC (TÔNG SÁNG) — restaurant / light
  // =========================================================================
  {
    id: 'tpl-restaurant-culinary-light',
    name: 'Nhà hàng Ẩm thực (Tông sáng)',
    description:
      'Giao diện tươi sáng, ấm áp với nền kem thanh lịch, làm nổi bật hình ảnh món ăn rực rỡ, thực đơn lưới trực quan và biểu mẫu đặt bàn gia đình.',
    industry: 'restaurant',
    theme_mode: 'light',
    thumbnail_url:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: {
      primaryColor: '#d97706',
      secondaryColor: '#0f172a',
      fontFamily: 'Inter',
      themeMode: 'light',
      introEffect: 'fade-up',
    },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: {
            id: 'root',
            type: 'Container',
            parentId: null,
            props: { paddingY: 0, paddingX: 0, backgroundColor: '#ffffff', maxWidth: '100%' },
            childrenIds: ['nav_1', 'hero_1', 'menu_1', 'mosaic_1', 'booking_1', 'footer_1'],
          },
          nav_1: {
            id: 'nav_1',
            parentId: 'root',
            type: 'NavClassic',
            props: {
              logoUrl: '{{business.logo_url}}',
              brandName: '{{business.name}}',
              menuItems: [
                { label: 'Trang chủ', href: '/' },
                { label: 'Món ngon', href: '#menu' },
                { label: 'Không gian', href: '#gallery' },
                { label: 'Đặt bàn', href: '#booking' },
              ],
              ctaLabel: 'Gọi {{business.phone}}',
              ctaHref: '#booking',
              backgroundColor: '#ffffff',
              textColor: '#0f172a',
              accentColor: '#d97706',
              sticky: true,
            },
            childrenIds: [],
          },
          hero_1: {
            id: 'hero_1',
            parentId: 'root',
            type: 'HeroBanner',
            props: {
              title: 'Bữa Ngon Sum Họp Đậm Đà Hương Vị Tại {{business.name}}',
              subtitle:
                'Nguyên liệu tươi sạch tuyển chọn mỗi sớm mai, phục vụ tận tâm tại {{business.address}}.',
              backgroundImage:
                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
              overlayOpacity: 45,
              ctaText: 'Xem thực đơn & Đặt bàn',
              ctaUrl: '#menu',
              ctaColor: '#d97706',
              textColor: '#ffffff',
              align: 'center',
              paddingY: 112,
              paddingX: 32,
            },
            childrenIds: [],
          },
          menu_1: {
            id: 'menu_1',
            parentId: 'root',
            type: 'MenuGridCards',
            props: {
              eyebrow: 'MÓN NGON BẾP TRƯỞNG GỢI Ý',
              heading: 'Thực Đơn Yêu Thích Nhất Tại {{business.name}}',
              subheading: 'Hương vị cân bằng, trình bày tinh tế dành cho cả gia đình và bạn bè.',
              accentColor: '#d97706',
              backgroundColor: '#fffbeb',
            },
            childrenIds: [],
          },
          mosaic_1: {
            id: 'mosaic_1',
            parentId: 'root',
            type: 'Mosaic5',
            props: {
              heading: 'Góc Sáng Xanh Mát & Bàn Tiệc Gia Đình {{business.name}}',
              subheading: 'Không gian ngập tràn ánh sáng tự nhiên cùng cây xanh thư thái.',
              images: [
                {
                  url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
                  caption: 'Sảnh chính thoáng đãng ngập nắng',
                },
                {
                  url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
                  caption: 'Cá hồi nướng thảo mộc tươi',
                },
                {
                  url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
                  caption: 'Bánh nướng lò củi truyền thống',
                },
                {
                  url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
                  caption: 'Súp kem bí đỏ hữu cơ',
                },
                {
                  url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
                  caption: 'Tráng miệng thủ công mỗi ngày',
                },
              ],
              gap: 16,
              borderRadius: 16,
              rowHeight: 210,
              backgroundColor: '#ffffff',
            },
            childrenIds: [],
          },
          booking_1: {
            id: 'booking_1',
            parentId: 'root',
            type: 'BookingTableForm',
            props: {
              heading: 'Đặt Bàn Trước Tại {{business.name}}',
              subheading: 'Giữ chỗ nhanh chóng trong 30 giây hoặc gọi trực tiếp {{business.phone}}.',
              submitLabel: 'Xác Nhận Đặt Bàn',
              accentColor: '#d97706',
              backgroundColor: '#fffbeb',
            },
            childrenIds: [],
          },
          footer_1: {
            id: 'footer_1',
            parentId: 'root',
            type: 'FooterDefault',
            props: {
              copyright: '© 2026 {{business.name}} — Địa chỉ: {{business.address}} | Hotline: {{business.phone}}',
              backgroundColor: '#0f172a',
              textColor: '#cbd5e1',
            },
            childrenIds: [],
          },
        },
      },
    ],
  },

  // =========================================================================
  // 3. SALON & SPA CAO CẤP — salon / light
  // =========================================================================
  {
    id: 'tpl-salon-spa-luxury',
    name: 'Salon & Spa Cao cấp',
    description:
      'Thiết kế thanh nhã với sắc hồng phấn – trắng tinh khôi cho Hair Salon, Clinic & Wellness Spa, tích hợp bảng giá liệu trình, thư viện Lookbook và đặt lịch hẹn.',
    industry: 'salon',
    theme_mode: 'light',
    thumbnail_url:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: {
      primaryColor: '#db2777',
      secondaryColor: '#1e293b',
      fontFamily: 'Inter',
      themeMode: 'light',
      introEffect: 'fade-up',
    },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: {
            id: 'root',
            type: 'Container',
            parentId: null,
            props: { paddingY: 0, paddingX: 0, backgroundColor: '#ffffff', maxWidth: '100%' },
            childrenIds: ['nav_1', 'hero_1', 'features_1', 'pricing_1', 'mosaic_1', 'reviews_1', 'footer_1'],
          },
          nav_1: {
            id: 'nav_1',
            parentId: 'root',
            type: 'NavClassic',
            props: {
              logoUrl: '{{business.logo_url}}',
              brandName: '{{business.name}}',
              menuItems: [
                { label: 'Trang chủ', href: '/' },
                { label: 'Liệu trình', href: '#pricing' },
                { label: 'Lookbook', href: '#gallery' },
                { label: 'Khách hàng', href: '#reviews' },
              ],
              ctaLabel: 'Đặt lịch: {{business.phone}}',
              ctaHref: '#booking',
              backgroundColor: '#ffffff',
              textColor: '#1e293b',
              accentColor: '#db2777',
              sticky: true,
            },
            childrenIds: [],
          },
          hero_1: {
            id: 'hero_1',
            parentId: 'root',
            type: 'HeroBanner',
            props: {
              title: 'Đánh Thức Vẻ Đẹp Tự Nhiên & Thư Giãn Trọn Vẹn Tại {{business.name}}',
              subtitle:
                'Trải nghiệm liệu trình chăm sóc da, tóc & trị liệu thảo mộc chuẩn quốc tế tại {{business.address}}.',
              backgroundImage:
                'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80',
              overlayOpacity: 50,
              ctaText: 'Đặt lịch hẹn chuyên viên',
              ctaUrl: '#pricing',
              ctaColor: '#db2777',
              textColor: '#ffffff',
              align: 'center',
              paddingY: 120,
              paddingX: 32,
            },
            childrenIds: [],
          },
          features_1: {
            id: 'features_1',
            parentId: 'root',
            type: 'HighlightFeatures3',
            props: {
              heading: 'Trải Nghiệm Chăm Sóc Độc Bản Tại {{business.name}}',
              f1Title: 'Mỹ Phẩm Hữu Cơ Thuần Chay',
              f1Desc: '100% tinh chất thảo mộc thiên nhiên nhập khẩu châu Âu, an toàn cho cả làn da nhạy cảm nhất.',
              f2Title: 'Chuyên Viên Tay Nghề Cao',
              f2Desc: 'Đội ngũ Stylist & Therapist trên 8 năm kinh nghiệm, tư vấn phác đồ cá nhân hóa 1:1.',
              f3Title: 'Phòng Trị Liệu Hương Tinh Dầu',
              f3Desc: 'Không gian yên tĩnh tuyệt đối với âm nhạc thiền định và trà hoa cúc thảo mộc chào đón.',
              accentColor: '#db2777',
              backgroundColor: '#fdf2f8',
            },
            childrenIds: [],
          },
          pricing_1: {
            id: 'pricing_1',
            parentId: 'root',
            type: 'PricingSetMenu3',
            props: {
              heading: 'Bảng Giá Gói Liệu Trình Nổi Bật Tại {{business.name}}',
              subheading: 'Ưu đãi giảm 15% cho khách hàng lần đầu đặt lịch trực tuyến.',
              tier1Name: 'Gội Đầu Dưỡng Sinh Thảo Dược',
              tier1Price: '290.000đ',
              tier1Items: 'Gội canh thảo mộc 12 vị nấu tươi | Massage cổ vai gáy đá nóng 45 phút | Ngâm chân muối hồng Himalaya',
              tier2Name: 'Combo Tái Tạo Da & Thư Giãn Toàn Thân',
              tier2Price: '890.000đ',
              tier2Items: 'Soi da chuyên sâu & Cấp ẩm Collagen tươi | Massage Body tinh dầu hoa hồng 60 phút | Đắp mặt nạ vàng 24K | Tặng trà dưỡng nhan',
              tier3Name: 'Tạo Kiểu & Phục Hồi Tóc Keratin',
              tier3Price: '1.350.000đ',
              tier3Items: 'Thiết kế kiểu tóc cùng Master Stylist | Hấp phục hồi Keratin chuyên sâu | Tinh dầu dưỡng bóng mượt chuẩn Salon',
              accentColor: '#db2777',
              backgroundColor: '#ffffff',
            },
            childrenIds: [],
          },
          mosaic_1: {
            id: 'mosaic_1',
            parentId: 'root',
            type: 'Mosaic5',
            props: {
              heading: 'Không Gian Thư Giãn & Lookbook {{business.name}}',
              subheading: 'Nơi mỗi phút giây đều dành trọn cho sự nâng niu cơ thể và tâm trí của bạn.',
              images: [
                {
                  url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
                  caption: 'Phòng Spa trị liệu đá nóng cao cấp',
                },
                {
                  url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
                  caption: 'Khu vực Hair Styling hiện đại',
                },
                {
                  url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
                  caption: 'Tinh chất dưỡng da Organic',
                },
                {
                  url: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80',
                  caption: 'Liệu pháp hương thơm Aromatherapy',
                },
                {
                  url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
                  caption: 'Trang điểm & Tạo mẫu chuyên nghiệp',
                },
              ],
              gap: 16,
              borderRadius: 20,
              rowHeight: 200,
              backgroundColor: '#fdf2f8',
            },
            childrenIds: [],
          },
          reviews_1: {
            id: 'reviews_1',
            parentId: 'root',
            type: 'TrustTestimonials',
            props: {
              heading: 'Khách Hàng Yêu Mến {{business.name}}',
              r1Name: 'Chị Minh Anh — Khách hàng VIP',
              r1Text: 'Không gian thơm dịu nhẹ bước vào đã thấy thư thái. Liệu trình cổ vai gáy và chăm sóc da làm xong da căng bóng rõ rệt.',
              r2Name: 'Chị Bảo Trân — Beauty Blogger',
              r2Text: 'Stylist tư vấn kiểu tóc rất hợp khuôn mặt, thuốc uốn nhuộm xịn không hề có mùi hắc và tóc cực kỳ mềm mượt.',
              r3Name: 'Chị Thanh Thảo — Nhân viên ngân hàng',
              r3Text: 'Cuối tuần nào mình cũng đặt lịch qua hotline {{business.phone}}, nhân viên chu đáo và đúng giờ tuyệt đối.',
              accentColor: '#db2777',
              backgroundColor: '#ffffff',
            },
            childrenIds: [],
          },
          footer_1: {
            id: 'footer_1',
            parentId: 'root',
            type: 'FooterDefault',
            props: {
              copyright: '© 2026 {{business.name}} Spa & Salon — {{business.address}} | Đặt lịch: {{business.phone}}',
              backgroundColor: '#1e1b4b',
              textColor: '#fbcfe8',
            },
            childrenIds: [],
          },
        },
      },
    ],
  },

  // =========================================================================
  // 4. DOANH NGHIỆP & AGENCY HIỆN ĐẠI — business / dark
  // =========================================================================
  {
    id: 'tpl-business-agency-modern',
    name: 'Doanh nghiệp & Agency Hiện đại',
    description:
      'Bố cục chuẩn B2B Corporate & Creative Agency với tông màu xanh Navy công nghệ, trình bày giải pháp, số liệu năng lực, hình ảnh dự án và kết nối đối tác.',
    industry: 'business',
    theme_mode: 'dark',
    thumbnail_url:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: {
      primaryColor: '#2563eb',
      secondaryColor: '#0f172a',
      fontFamily: 'Inter',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: {
            id: 'root',
            type: 'Container',
            parentId: null,
            props: { paddingY: 0, paddingX: 0, backgroundColor: '#0f172a', maxWidth: '100%' },
            childrenIds: ['nav_1', 'hero_1', 'stats_1', 'features_1', 'mosaic_1', 'footer_1'],
          },
          nav_1: {
            id: 'nav_1',
            parentId: 'root',
            type: 'NavClassic',
            props: {
              logoUrl: '{{business.logo_url}}',
              brandName: '{{business.name}}',
              menuItems: [
                { label: 'Trang chủ', href: '/' },
                { label: 'Giải pháp', href: '#solutions' },
                { label: 'Dự án tiêu biểu', href: '#gallery' },
                { label: 'Liên hệ', href: '#contact' },
              ],
              ctaLabel: 'Tư vấn: {{business.phone}}',
              ctaHref: '#contact',
              backgroundColor: '#0f172a',
              textColor: '#f8fafc',
              accentColor: '#2563eb',
              sticky: true,
            },
            childrenIds: [],
          },
          hero_1: {
            id: 'hero_1',
            parentId: 'root',
            type: 'HeroBanner',
            props: {
              title: 'Kiến Tạo Chuyển Đổi Số & Tăng Trưởng Bền Vững Cùng {{business.name}}',
              subtitle:
                'Đối tác chiến lược cung cấp giải pháp công nghệ, vận hành và phát triển thương hiệu toàn diện — Trụ sở: {{business.address}}.',
              backgroundImage:
                'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
              overlayOpacity: 68,
              ctaText: 'Nhận hồ sơ năng lực & Báo giá',
              ctaUrl: '#contact',
              ctaColor: '#2563eb',
              textColor: '#ffffff',
              align: 'left',
              paddingY: 124,
              paddingX: 40,
            },
            childrenIds: [],
          },
          stats_1: {
            id: 'stats_1',
            parentId: 'root',
            type: 'HighlightStatsCounter',
            props: {
              stat1Number: '10+ Năm',
              stat1Label: 'Kinh Nghiệm Tư Vấn B2B',
              stat2Number: '380+',
              stat2Label: 'Dự Án Triển Khai Thành Công',
              stat3Number: '98.5%',
              stat3Label: 'Đối Tác Hài Lòng & Tái Ký',
              stat4Number: '24/7',
              stat4Label: 'Đội Ngũ Chuyên Gia Hỗ Trợ',
              backgroundColor: '#1e293b',
              accentColor: '#38bdf8',
            },
            childrenIds: [],
          },
          features_1: {
            id: 'features_1',
            parentId: 'root',
            type: 'HighlightFeatures3',
            props: {
              heading: 'Năng Lực Cốt Lõi Của {{business.name}}',
              f1Title: 'Tư Vấn Chiến Lược & Quy Trình',
              f1Desc: 'Phân tích dữ liệu chuyên sâu, thiết kế lộ trình tối ưu hóa hiệu suất vận hành cho doanh nghiệp.',
              f2Title: 'Giải Pháp Công Nghệ Tùy Biến',
              f2Desc: 'Xây dựng nền tảng số tốc độ cao, bảo mật chuẩn quốc tế và dễ dàng mở rộng quy mô.',
              f3Title: 'Đồng Hành Tăng Trưởng Dài Hạn',
              f3Desc: 'Cam kết KPI minh bạch, đào tạo chuyển giao và hỗ trợ kỹ thuật trực tiếp tận nơi.',
              accentColor: '#2563eb',
              backgroundColor: '#f8fafc',
            },
            childrenIds: [],
          },
          mosaic_1: {
            id: 'mosaic_1',
            parentId: 'root',
            type: 'Mosaic5',
            props: {
              heading: 'Môi Trường Làm Việc & Dự Án Tiêu Biểu {{business.name}}',
              subheading: 'Nơi hội tụ đội ngũ chuyên gia sáng tạo, kỷ luật và tận tâm vì thành công của khách hàng.',
              images: [
                {
                  url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
                  caption: 'Không gian làm việc sáng tạo tại trụ sở chính',
                },
                {
                  url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
                  caption: 'Họp hoạch định chiến lược cùng đối tác',
                },
                {
                  url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
                  caption: 'Workshop chuyển đổi số doanh nghiệp',
                },
                {
                  url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80',
                  caption: 'Đội ngũ chuyên gia tư vấn cấp cao',
                },
                {
                  url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
                  caption: 'Tòa nhà văn phòng hiện đại trung tâm',
                },
              ],
              gap: 16,
              borderRadius: 16,
              rowHeight: 210,
              backgroundColor: '#0f172a',
            },
            childrenIds: [],
          },
          footer_1: {
            id: 'footer_1',
            parentId: 'root',
            type: 'FooterMultiColumn',
            props: {
              brandName: '{{business.name}}',
              aboutText: 'Đơn vị tiên phong cung cấp giải pháp doanh nghiệp, công nghệ và tư vấn tăng trưởng B2B.',
              address: '{{business.address}}',
              phone: '{{business.phone}}',
              email: '{{business.email}}',
              openHours: 'Thứ 2 – Thứ 6: 08:30 – 18:00 | Thứ 7: 08:30 – 12:00',
              copyright: '© 2026 {{business.name}} Corporation. All rights reserved.',
              backgroundColor: '#020617',
              accentColor: '#38bdf8',
            },
            childrenIds: [],
          },
        },
      },
    ],
  },
];
