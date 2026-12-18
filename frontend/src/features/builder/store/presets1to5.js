/**
 * Mẫu 01 → 05: 5 Template Nhà Hàng Hiện Có (Đã kiểm tra, chuẩn hóa hệ màu, nhịp nền luân phiên & nội dung chuyên sâu)
 * Chỉ sử dụng các khối đã đăng ký sẵn trong COMPONENT_REGISTRY (không thêm khối mới).
 */

export const RESTAURANT_PRESETS_1_TO_5 = [
  // =========================================================================
  // MẪU 01 · BISTRO ÂU & STEAKHOUSE CỔ ĐIỂN (Tông Sáng Ngà & Đỏ Rượu Vang Bordeaux)
  // =========================================================================
  {
    id: 'preset_bistro_classic',
    name: 'Mẫu 01 · Bistro Âu & Steakhouse Cổ Điển',
    shortTitle: 'Bistro Âu & Steakhouse Cổ Điển',
    category: 'Bistro & Steak · 11 Khối',
    description:
      'Phong cách Parisian Brasserie & Steakhouse cổ điển với nền ngà ấm luân phiên kem bơ và sắc đỏ rượu vang Bordeaux sang trọng, tôn vinh bò ủ khô Dry-Aged & hầm vang châu Âu.',
    themeMode: 'light',
    rootBg: '#FFFDF9',
    thumbnail:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#9F1239',
      secondaryColor: '#1C1014',
      fontFamily: 'Georgia',
      themeMode: 'light',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavDoubleBar',
        props: {
          openHours: 'Phục vụ Trưa 11:00 – 14:30 · Tối 17:30 – 22:30 (T2 – CN)',
          addressText: '{{business.address}}',
          hotline: '{{business.phone}}',
          brandName: '{{business.name}}',
          logoUrl: '{{business.logo_url}}',
          menuItems: [
            { label: 'Câu chuyện', href: '#about' },
            { label: 'Steak & Món Âu', href: '#menu' },
            { label: 'Chuẩn Bếp', href: '#highlights' },
            { label: 'Set Menu', href: '#pricing' },
            { label: 'Không gian', href: '#gallery' },
            { label: 'Sự kiện', href: '#news' },
          ],
          ctaLabel: 'Đặt bàn Steakhouse',
          ctaHref: '#booking',
          topBarBg: '#1C1014',
          topBarTextColor: '#F5ECEB',
          backgroundColor: '#FFFDF9',
          textColor: '#1C1917',
          accentColor: '#9F1239',
        },
      },
      {
        type: 'HeroSplit',
        props: {
          sectionId: 'hero',
          badgeText: 'EUROPEAN BRASSERIE & DRY-AGED STEAKHOUSE',
          title: 'Nghệ thuật Steak ủ khô & hương vị Bistro Pháp nguyên bản tại {{business.name}}',
          subtitle:
            'Thưởng thức thăn bò Black Angus ủ khô 35 ngày nướng lửa gỗ sồi thơm lừng cùng danh mục rượu vang Bordeaux tuyển chọn ngay tại {{business.address}}.',
          primaryCta: 'Đặt bàn tối nay',
          secondaryCta: 'Khám phá thực đơn Steak',
          featureImage:
            'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
          ratingScore: '4.9 / 5.0',
          ratingCaption: '2.800+ thực khách sành Steak bình chọn',
          backgroundColor: '#FAF3E8',
          textColor: '#1C1917',
          accentColor: '#9F1239',
          paddingY: 76,
        },
      },
      {
        type: 'AboutSplitStory',
        props: {
          sectionId: 'about',
          eyebrow: 'DI SẢN BISTRO CHÂU ÂU',
          heading: 'Hơn một thập kỷ giữ lửa nghệ thuật Brasserie & Tủ ủ thịt Dry-Aged',
          paragraph1:
            'Khởi nguồn từ niềm đam mê với những quán Bistro ấm cúng tại Lyon và Paris, {{business.name}} mang đến trải nghiệm ẩm thực Âu cổ điển chuẩn mực — nơi từng thớ thịt bò vân cẩm thạch được ủ khô cùng đá muối Himalaya suốt 35 ngày.',
          paragraph2:
            'Dưới ánh đèn đồng ấm áp và tiếng nhạc Chanson dịu nhẹ, mỗi bàn ăn được chăm chút từ chiếc khăn trải bàn trắng tinh, ly pha lê Riedel đến nước sốt Jus hầm xương bê suốt 36 giờ.',
          imageUrl:
            'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80',
          badgeValue: '35 Ngày',
          badgeLabel: 'Tủ ủ khô Dry-Aged',
          facts: [
            { text: '100% Bò Black Angus & Wagyu nhập khẩu chính ngạch kiểm soát nhiệt độ 2°C' },
            { text: 'Nướng trên than gỗ sồi & thảo mộc tươi Rosemary giữ trọn độ mọng Medium Rare' },
            { text: 'Hầm rượu vang hơn 90 nhãn Pháp – Ý – Chile tư vấn ghép món tại bàn' },
          ],
          ctaLabel: 'Giữ bàn khu vực Bistro',
          ctaHref: '#booking',
          founderName: 'Chef Laurent & Minh Tuấn',
          founderRole: 'Đồng sáng lập & Bếp trưởng Điều hành',
          backgroundColor: '#FFFDF9',
          textColor: '#1C1917',
          accentColor: '#9F1239',
        },
      },
      {
        type: 'MenuGridCards',
        props: {
          sectionId: 'menu',
          eyebrow: 'THỰC ĐƠN STEAK & BISTRO TRỨ DANH',
          heading: 'Tuyệt Phẩm Lửa Gỗ Sồi Tại {{business.name}}',
          subheading:
            'Chế biến theo đúng cấp độ chín yêu cầu (Rare · Medium Rare · Medium) cùng 4 loại sốt nấu chậm thủ công.',
          dishes: [
            {
              name: 'Ribeye Dry-Aged 35 Ngày (300g)',
              price: '790.000đ',
              badge: 'Signature #1',
              desc: 'Thăn lưng bò Black Angus ủ khô đậm vị hạt dẻ, bơ tỏi đen & khoai tây nghiền nấm Truffle.',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Tomahawk Steak Lửa Hồng (1.1kg)',
              price: '1.890.000đ',
              badge: 'Dành cho 2–3 khách',
              desc: 'Cắt và đốt rượu Cognac trực tiếp tại bàn, kèm măng tây nướng, tỏi nguyên củ & 3 loại sốt.',
              image:
                'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Sườn Cừu Pháp Nướng Hương Thảo',
              price: '650.000đ',
              badge: 'Chef Choice',
              desc: 'Sườn cừu non ướp lá Rosemary, dầu ô-liu ép lạnh và sốt vang đỏ Bordeaux cô đặc.',
              image:
                'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Cá Hồi Na Uy Áp Chảo Sốt Bơ Chanh',
              price: '395.000đ',
              badge: 'Thanh vị',
              desc: 'Phi lê cá hồi giòn da dùng kèm đậu Hà Lan nghiền mịn, nụ bạch hoa và sốt Beurre Blanc.',
              image:
                'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Súp Hành Tây Pháp Đút Lò Phô Mai',
              price: '175.000đ',
              badge: 'Khai vị cổ điển',
              desc: 'Hành tây caramel hầm nước dùng bò trong 12 giờ, phủ bánh mì giòn & phô mai Gruyère tan chảy.',
              image:
                'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Bánh Lava Sô-cô-la Bỉ 70% Tan Chảy',
              price: '155.000đ',
              badge: 'Tráng miệng',
              desc: 'Nướng mới 12 phút ngay khi gọi, nhân chocolate ấm nóng hòa quyện kem Vanilla Madagascar.',
              image:
                'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
            },
          ],
          backgroundColor: '#FAF3E8',
          textColor: '#1C1917',
          accentColor: '#9F1239',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'HighlightFeatures3',
        props: {
          sectionId: 'highlights',
          heading: 'Ba Chuẩn Mực Tạo Nên Đẳng Cấp Bistro Tại {{business.name}}',
          cards: [
            {
              title: 'Tủ Ủ Thịt Đá Muối Himalaya 2°C',
              desc: 'Quá trình Dry-Aging tự nhiên làm mềm sợi cơ và cô đọng vị ngọt umami đặc trưng mà thịt tươi thông thường không có được.',
            },
            {
              title: 'Nước Sốt Nấu Chậm Chuẩn Pháp',
              desc: 'Từ sốt tiêu xanh Phú Quốc, sốt nấm Morilles đến sốt rượu vang đỏ Bordelaise đều được ninh thủ công hoàn toàn từ nguyên liệu thật.',
            },
            {
              title: 'Ghép Rượu Vang Theo Từng Thớ Thịt',
              desc: 'Sommelier gợi ý dòng Cabernet Sauvignon, Syrah hay Pinot Noir theo đúng phần cắt và độ chín Steak quý khách lựa chọn.',
            },
          ],
          backgroundColor: '#FFFDF9',
          textColor: '#1C1917',
          accentColor: '#9F1239',
          cardBgColor: '#FAF3E8',
        },
      },
      {
        type: 'PricingSetMenu3',
        props: {
          sectionId: 'pricing',
          heading: 'Thực Đơn Set Menu Trưa & Bàn Tiệc Đôi Tại {{business.name}}',
          subheading:
            'Thiết kế cân bằng từ khai vị, món chính Steak đến tráng miệng — tiết kiệm tới 20% so với gọi món lẻ.',
          tiers: [
            {
              name: 'Parisian Business Lunch',
              price: '365.000đ',
              unit: '/ khách',
              items:
                'Súp hành tây Pháp hoặc Salad Caesar | Striploin Steak 180g hoặc Cá hồi áp chảo | Panna Cotta & Espresso nóng',
              featured: false,
            },
            {
              name: 'Bordeaux Romantic Couple',
              price: '1.390.000đ',
              unit: '/ 2 khách',
              items:
                'Gan ngỗng áp chảo & Salad Burrata | Ribeye Dry-Aged 300g + Sườn cừu Pháp | 02 Ly vang đỏ Bordeaux | Bánh Lava Chocolate & Nến hoa bàn tiệc',
              featured: true,
            },
            {
              name: 'Tomahawk Royal Feast',
              price: '2.850.000đ',
              unit: '/ 3–4 khách',
              items:
                'Khay nguội Cold Cuts & Phô mai Âu | Nguyên tảng Tomahawk 1.1kg đốt rượu tại bàn | Mỳ Ý nấm Truffle | 01 Chai vang Pháp Grand Vin',
              featured: false,
            },
          ],
          backgroundColor: '#FAF3E8',
          textColor: '#1C1917',
          accentColor: '#9F1239',
          cardBgColor: '#FFFFFF',
          featuredCardBgColor: '#1C1014',
        },
      },
      {
        type: 'Mosaic5',
        props: {
          sectionId: 'gallery',
          heading: 'Không Gian Ánh Đèn Đồng & Bếp Lửa {{business.name}}',
          subheading:
            'Ấm cúng cho buổi hẹn hò kỷ niệm, lịch thiệp cho những bữa trưa tiếp đón đối tác.',
          images: [
            {
              url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
              caption: 'Thăn lưng Ribeye nướng lửa gỗ sồi',
            },
            {
              url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
              caption: 'Hầm rượu vang Pháp – Ý 14°C',
            },
            {
              url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
              caption: 'Old Fashioned & Aperitif Cocktail',
            },
            {
              url: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
              caption: 'Trình diễn cắt Tomahawk tại bàn',
            },
            {
              url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
              caption: 'Góc bàn đôi ánh nến riêng tư',
            },
          ],
          gap: 16,
          borderRadius: 18,
          rowHeight: 215,
          backgroundColor: '#FFFDF9',
          textColor: '#1C1917',
        },
      },
      {
        type: 'TrustFaqAccordion',
        props: {
          sectionId: 'reviews',
          heading: 'Giải Đáp Nhanh Trước Khi Đặt Bàn Tại {{business.name}}',
          faqs: [
            {
              q: 'Nhà hàng gợi ý độ chín Steak nào ngon nhất cho thịt ủ khô Dry-Aged?',
              a: 'Bếp trưởng khuyến nghị độ chín Medium Rare (55–57°C) để lớp mỡ vân cẩm thạch vừa tan chảy, giữ trọn độ mềm mọng và hương bơ hạt dẻ tự nhiên.',
            },
            {
              q: 'Đặt bàn kỷ niệm ngày cưới hoặc sinh nhật có được trang trí miễn phí không?',
              a: 'Khi đặt trước Set Couple hoặc ghi chú dịp kỷ niệm qua {{business.phone}}, nhà hàng miễn phí bài trí nến, cánh hoa hồng tươi và tặng thiệp viết tay trên bàn.',
            },
            {
              q: 'Phí mang rượu vang cá nhân (Corkage Fee) được áp dụng thế nào?',
              a: 'Phí phục vụ Decanter & ly pha lê Riedel là 250.000đ/chai; miễn phí hoàn toàn khi quý khách gọi từ 01 chai vang bất kỳ trong hầm vang của {{business.name}}.',
            },
            {
              q: 'Nhà hàng có phòng riêng tiếp khách và chỗ đỗ xe ô tô không?',
              a: 'Chúng tôi có 03 phòng Salon riêng (8–24 khách) và khu vực đỗ ô tô có nhân viên hướng dẫn ngay trước sảnh {{business.address}}.',
            },
          ],
          backgroundColor: '#FAF3E8',
          textColor: '#1C1917',
          accentColor: '#9F1239',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'BookingTableForm',
        props: {
          sectionId: 'booking',
          heading: 'Giữ Bàn Đẹp Tại {{business.name}}',
          subheading:
            'Điền thông tin để lễ tân chuẩn bị góc ngồi ưng ý & ghi chú độ chín Steak/dịp kỷ niệm của bạn — hoặc gọi {{business.phone}}.',
          submitLabel: 'Xác Nhận Đặt Bàn Bistro',
          backgroundColor: '#FFFDF9',
          textColor: '#1C1917',
          accentColor: '#9F1239',
        },
      },
      {
        type: 'NewsEvents3',
        props: {
          sectionId: 'news',
          eyebrow: 'BẢN TIN BISTRO & RƯỢU VANG',
          heading: 'Đêm Nhạc & Sự Kiện Mùa Mới Tại {{business.name}}',
          subheading:
            'Những buổi tối Chanson Pháp, khui mẻ thịt Dry-Aged mới và ưu đãi rượu vang hàng tuần.',
          ctaLabel: 'Đặt bàn tham dự',
          ctaHref: '#booking',
          backgroundColor: '#FAF3E8',
          textColor: '#1C1917',
          accentColor: '#9F1239',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'FooterMultiColumn',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          aboutText:
            'European Bistro & Dry-Aged Steakhouse — Nơi nghệ thuật nướng lửa gỗ sồi gặp gỡ tinh hoa vang Pháp cổ điển.',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          openHours: 'Trưa 11:00 – 14:30 | Tối 17:30 – 22:30 (Tất cả các ngày)',
          copyright: '© 2026 {{business.name}} Bistro & Steakhouse. Bảo lưu mọi quyền.',
          backgroundColor: '#1C1014',
          accentColor: '#F59E0B',
          textColor: '#F5ECEB',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 02 · FINE DINING & WINE BAR LUXURY (Tông Tối Obsidian & Champagne Gold)
  // =========================================================================
  {
    id: 'preset_fine_dining',
    name: 'Mẫu 02 · Fine Dining & Wine Lounge Thượng Lưu',
    shortTitle: 'Fine Dining & Wine Lounge',
    category: 'Fine Dining · 11 Khối',
    description:
      'Không gian đêm tiệc thượng lưu đồng bộ sắc đen Obsidian đa tầng và ánh kim Champagne Gold, tích hợp thanh kiểm tra bàn trống, thực đơn Tasting và giải thưởng Michelin.',
    themeMode: 'dark',
    rootBg: '#090D16',
    thumbnail:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#F59E0B',
      secondaryColor: '#090D16',
      fontFamily: 'Georgia',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavFloatingPill',
        props: {
          brandName: '{{business.name}}',
          tagline: 'HAUTE CUISINE & GRAND CRU CELLAR',
          leftMenu: [
            { label: 'Tuyên ngôn', href: '#about' },
            { label: 'Thực đơn tối', href: '#menu' },
            { label: 'Bếp trưởng', href: '#highlights' },
          ],
          rightMenu: [
            { label: 'Phòng tiệc VIP', href: '#pricing' },
            { label: 'Kiến trúc', href: '#gallery' },
            { label: 'Đêm nhạc', href: '#news' },
          ],
          ctaLabel: 'Giữ Bàn VIP',
          ctaHref: '#booking',
          wrapperBg: '#090D16',
          pillBg: '#131B2E',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
        },
      },
      {
        type: 'HeroLuxuryBooking',
        props: {
          sectionId: 'hero',
          eyebrow: 'MICHELIN SELECTED · HAUTE GASTRONOMY & WINE LOUNGE',
          title: 'Đêm Tiệc Ánh Nến & Giao Hưởng Vị Giác Tại {{business.name}}',
          subtitle:
            'Trải nghiệm thực đơn Degustation 7 món chế tác thủ công bởi Bếp trưởng Điều hành cùng hơn 160 nhãn rượu vang Grand Cru tại {{business.address}}.',
          backgroundImage:
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
          textColor: '#FFFFFF',
          goldAccent: '#F59E0B',
          quickCtaLabel: 'Kiểm tra bàn trống tối nay',
        },
      },
      {
        type: 'AboutFullBleedStory',
        props: {
          sectionId: 'about',
          eyebrow: 'TUYÊN NGÔN MỸ VỊ ĐƯƠNG ĐẠI',
          heading: 'Mỗi đĩa thức ăn là một chương nghệ thuật chỉ diễn ra một lần trong đêm',
          quote:
            'Chúng tôi tôn trọng nhịp điệu của bốn mùa. Từng giọt sốt cô đặc, từng nhành thảo mộc vi lượng và độ thở chuẩn xác của ly vang lâu năm đều hướng tới khoảnh khắc thăng hoa trọn vẹn trên bàn tiệc của bạn.',
          founderName: 'Chef Henri Vũ',
          founderRole: 'Giám đốc Ẩm thực & Master Sommelier',
          backgroundImage:
            'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1800&q=80',
          primaryCtaLabel: 'Thưởng lãm thực đơn tối',
          primaryCtaHref: '#menu',
          secondaryCtaLabel: 'Liên hệ Quản gia VIP',
          secondaryCtaHref: '#booking',
          stats: [
            { value: '160+', label: 'Nhãn Vang Grand Cru' },
            { value: '07 Món', label: 'Hành Trình Degustation' },
            { value: '18 Bàn', label: 'Giới Hạn Phục Vụ Mỗi Tối' },
          ],
          backgroundColor: '#0E1422',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
        },
      },
      {
        type: 'MenuCategoryTabs',
        props: {
          sectionId: 'menu',
          heading: 'Thực Đơn Đêm Tiệc & Danh Mục Rượu Vang Tuyển Chọn',
          tab1Label: 'Khai Vị Tinh Tuyển',
          startersItems: [
            {
              name: 'Trứng Cá Tầm Caviar & Sò Điệp Hokkaido Tươi',
              price: '590.000đ',
              desc: 'Sò điệp sống thái lát mỏng, bọt kem súp lơ trắng và Caviar Oscietra ướp lạnh.',
              img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
            },
            {
              name: 'Gan Ngỗng Pháp Áp Chảo & Sung Tươi Rượu Port',
              price: '480.000đ',
              desc: 'Gan ngỗng Rougie béo mịn trên bánh Brioche nướng bơ Pháp và sốt rượu vang ngọt.',
              img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=300&q=80',
            },
          ],
          tab2Label: 'Món Chính Thượng Hạng',
          mainsItems: [
            {
              name: 'Thăn Nội Bò Wagyu A5 Kagoshima & Nấm Truffle Đen',
              price: '1.650.000đ',
              desc: 'Nướng than Binchotan hồng đào, bào nấm Truffle tươi tại bàn cùng sốt Périgueux.',
              img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=300&q=80',
            },
            {
              name: 'Cá Tuyết Bắc Cực Nấu Chậm Bơ Nghệ Tây Saffron',
              price: '920.000đ',
              desc: 'Thịt cá trắng ngần mềm tan quyện sốt Champagne Saffron và măng tây trắng châu Âu.',
              img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=300&q=80',
            },
          ],
          tab3Label: 'Hầm Vang & Tráng Miệng',
          drinksItems: [
            {
              name: 'Quả Cầu Vàng Valrhona 72% & Rượu Grand Marnier',
              price: '290.000đ',
              desc: 'Rưới sốt chocolate nóng chảy mở lớp nhân mousse hạt phỉ và kem cam cháy.',
              img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=300&q=80',
            },
            {
              name: 'Wine Pairing 04 Ly Tuyển Chọn Bởi Sommelier',
              price: '890.000đ',
              desc: 'Hành trình Champagne Brut, Chablis Premier Cru, Pauillac Bordeaux và Sauternes.',
              img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=300&q=80',
            },
          ],
          ctaNote:
            'Liên hệ Sommelier qua {{business.phone}} để mở trước (Decant) các chai vang niên vụ cổ trước giờ nhập tiệc 90 phút.',
          backgroundColor: '#131B2E',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
          cardBgColor: '#1A243B',
        },
      },
      {
        type: 'HighlightChefStory',
        props: {
          sectionId: 'highlights',
          eyebrow: 'NGƯỜI DẪN DẮT GIAN BẾP ĐÊM',
          heading: 'Sự Chính Xác Của Kỹ Thuật Pháp Gặp Gỡ Cảm Hứng Bản Địa Đương Đại',
          story:
            'Sau 14 năm tu nghiệp tại các gian bếp đạt sao Michelin ở Lyon và Singapore, Bếp trưởng Điều hành kiến tạo nên căn bếp {{business.name}} với kỷ luật tuyệt đối về nhiệt độ và sự tinh giản đầy chất thơ trên từng chiếc đĩa sứ xương.',
          quote:
            '“Sự xa xỉ đích thực của Fine Dining nằm ở cảm giác riêng tư, nhịp lên món vừa vặn với cuộc trò chuyện và dư vị còn đọng mãi khi ánh nến đã tàn.”',
          chefName: 'Chef Henri Vũ — Executive Chef & Culinary Director',
          chefImage:
            'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80',
          backgroundColor: '#090D16',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
          cardBgColor: '#131B2E',
        },
      },
      {
        type: 'PricingPrivateEvent',
        props: {
          sectionId: 'pricing',
          heading: 'Private Dining Salon — Phòng Tiệc Khép Kín & Tiệc Ký Kết Thượng Lưu',
          description:
            'Sở hữu không gian Private Salon cách âm tuyệt đối sức chứa 08 – 40 thượng khách tại {{business.name}}, có lối đi VIP riêng, Quản gia phục vụ 1:1 và thực đơn in tên khách mời.',
          startingPrice: 'Từ 1.650.000đ / Thượng Khách (Trọn gói Set Âu & Vang khai tiệc)',
          ctaLabel: 'Đặt lịch Private Salon: {{business.phone}}',
          eventImage:
            'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80',
          backgroundColor: '#131B2E',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
        },
      },
      {
        type: 'GalleryFilmstrip',
        props: {
          sectionId: 'gallery',
          heading: 'Kiến Trúc Vòm Cổ Điển & Ánh Sáng Nghệ Thuật Tại {{business.name}}',
          frames: [
            {
              url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
              cap: 'Sảnh Fine Dining dưới ánh đèn chùm pha lê ấm',
            },
            {
              url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
              cap: 'Hầm bảo quản rượu vang Grand Cru tiêu chuẩn 14°C',
            },
            {
              url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
              cap: 'Quầy Bespoke Cocktail & Cigar Lounge riêng biệt',
            },
          ],
          backgroundColor: '#090D16',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
          cardBorderColor: 'rgba(245, 158, 11, 0.35)',
        },
      },
      {
        type: 'TrustAwardsPress',
        props: {
          sectionId: 'reviews',
          eyebrow: 'BẢO CHỨNG DANH GIÁ',
          heading: '{{business.name}} Trên Bản Đồ Ẩm Thực Cao Cấp Quốc Tế',
          awards: [
            { title: 'Michelin Selected 2025 – 2026' },
            { title: 'Wine Spectator Award of Excellence' },
            { title: 'Tatler Best Fine Dining Tables' },
            { title: 'TripAdvisor Travelers’ Choice Best of the Best' },
          ],
          backgroundColor: '#131B2E',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
          cardBgColor: '#1A243B',
        },
      },
      {
        type: 'BookingVipBanner',
        props: {
          sectionId: 'booking',
          promoTag: 'ĐẶC QUYỀN ĐẶT BÀN TRƯỚC · TẶNG CHAMPAGNE CHÀO MỪNG & BÀN ÁNH NẾN',
          heading: 'Liên Hệ Concierge Để Giữ Bàn Đôi Hoặc Phòng Private Salon Tối Nay',
          subtext:
            'Phục vụ giới hạn số bàn mỗi tối nhằm đảm bảo trải nghiệm hoàn mỹ nhất tại {{business.name}}.',
          phoneText: '{{business.phone}}',
          backgroundColor: '#1A243B',
          accentColor: '#F59E0B',
          textColor: '#FFFFFF',
        },
      },
      {
        type: 'NewsEventSchedule',
        props: {
          sectionId: 'news',
          eyebrow: 'LỊCH DẠ TIỆC & ĐÊM NHẠC THÍNH PHÒNG',
          heading: 'Chuỗi Đêm Nhạc Jazz, Violin & Thử Vang Chuyên Đề Tại {{business.name}}',
          subheading:
            'Đặt chỗ sớm qua {{business.phone}} để giữ bàn trực diện sân khấu Piano & Cello mà không phụ thu phí âm nhạc.',
          ctaLabel: 'Giữ Bàn Đêm Nhạc',
          ctaHref: '#booking',
          backgroundColor: '#090D16',
          textColor: '#F8FAFC',
          accentColor: '#F59E0B',
          cardBgColor: '#131B2E',
        },
      },
      {
        type: 'FooterLuxuryCentered',
        props: {
          sectionId: 'footer',
          ctaEyebrow: 'RESERVATIONS & CONCIERGE',
          ctaHeading: 'Hẹn Gặp Quý Khách Trong Đêm Tiệc Tinh Tế Tại {{business.name}}',
          ctaButtonLabel: 'Đặt Bàn Ngay Tối Nay',
          ctaButtonHref: '#booking',
          brandName: '{{business.name}}',
          brandTagline: 'HAUTE CUISINE · GRAND CRU CELLAR · PRIVATE SALONS',
          address: '{{business.address}}',
          openHours: 'Đón khách bữa tối: 17:30 – 23:30 (Dress code: Smart Elegant)',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          copyright: '© 2026 {{business.name}} Fine Dining & Wine Lounge. Bảo lưu mọi quyền.',
          backgroundColor: '#05080F',
          textColor: '#E2E8F0',
          accentColor: '#F59E0B',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 03 · ĐẠI TIỆC GIA ĐÌNH & BUFFET HẢI SẢN NƯỚNG (Tông Sáng Ấm & Cam San Hô)
  // =========================================================================
  {
    id: 'preset_family_buffet',
    name: 'Mẫu 03 · Đại Tiệc Gia Đình & Buffet Hải Sản',
    shortTitle: 'Gia Đình & Buffet Hải Sản',
    category: 'Buffet & Gia đình · 11 Khối',
    description:
      'Giao diện rực rỡ, thân thiện ba thế hệ với tông kem đào ấm luân phiên trắng sáng và sắc cam san hô kích thích vị giác — tối ưu cho đại tiệc gia đình, sinh nhật & vé Buffet 85+ món.',
    themeMode: 'light',
    rootBg: '#FFFFFF',
    thumbnail:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#EA580C',
      secondaryColor: '#1C1917',
      fontFamily: 'Inter',
      themeMode: 'light',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavClassic',
        props: {
          logoUrl: '{{business.logo_url}}',
          brandName: '{{business.name}}',
          menuItems: [
            { label: 'Giới thiệu', href: '#about' },
            { label: 'Thực đơn 85+ Món', href: '#menu' },
            { label: 'Vé Buffet', href: '#pricing' },
            { label: 'Không gian', href: '#gallery' },
            { label: 'Khách hàng', href: '#reviews' },
            { label: 'Ưu đãi đoàn', href: '#news' },
          ],
          ctaLabel: 'Đặt bàn đoàn: {{business.phone}}',
          ctaHref: '#booking',
          backgroundColor: '#FFFFFF',
          textColor: '#1C1917',
          accentColor: '#EA580C',
          sticky: true,
        },
      },
      {
        type: 'HeroBanner',
        props: {
          sectionId: 'hero',
          title: 'Sum Họp Rộn Ràng Bên Đại Tiệc Buffet Hải Sản & Nướng 85+ Món Tại {{business.name}}',
          subtitle:
            'Sảnh tiệc rộng thoáng có khu vui chơi trẻ em miễn phí, quầy hải sản tươi sống lên món liên tục và ưu đãi hấp dẫn cho đại gia đình tại {{business.address}}.',
          backgroundImage:
            'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80',
          overlayOpacity: 55,
          ctaText: 'Xem giá vé Buffet & Giữ bàn',
          ctaUrl: '#pricing',
          ctaColor: '#EA580C',
          accentColor: '#EA580C',
          textColor: '#FFFFFF',
          align: 'center',
          paddingY: 116,
          paddingX: 32,
        },
      },
      {
        type: 'AboutEditorialCards',
        props: {
          sectionId: 'about',
          eyebrow: 'ĐIỂM HẸN SUM VẦY BA THẾ HỆ',
          heading: 'Nơi Ông Bà, Cha Mẹ & Các Bé Đều Tìm Thấy Món Ngon Yêu Thích',
          intro:
            'Tại {{business.name}}, bữa ăn cuối tuần của gia đình luôn trọn vẹn niềm vui: từ quầy súp bổ dưỡng thanh đạm cho người lớn tuổi, hải sản hấp nóng hổi đến quầy nướng, kem tươi và góc vui chơi an toàn cho bé.',
          heroImage:
            'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80',
          values: [
            {
              title: 'Quầy Hải Sản Châm Mới Liên Tục 15 Phút',
              desc: 'Cua biển, ghẹ xanh, tôm càng, bề bề, ốc hương và hàu sữa nướng phô mai luôn nóng sốt trên quầy line suốt ca phục vụ.',
            },
            {
              title: 'Không Gian Sảnh Rộng & Khu Vui Chơi Trẻ Em',
              desc: 'Bàn tròn gia đình ấm cúng, ghế em bé tiêu chuẩn cùng khu nhà bóng có nhân viên trông coi để bố mẹ thảnh thơi thưởng thức.',
            },
            {
              title: 'Trọn Gói Minh Bạch · Không Giới Hạn Thời Gian',
              desc: 'Giá vé niêm yết rõ ràng, miễn phí cho bé dưới 1m và không giới hạn thời gian dùng bữa để cả nhà trò chuyện thoải mái.',
            },
          ],
          ctaLabel: 'Xem danh sách món ngon',
          ctaHref: '#menu',
          backgroundColor: '#FFF7ED',
          textColor: '#1C1917',
          accentColor: '#EA580C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'MenuClassicList',
        props: {
          sectionId: 'menu',
          heading: 'Thực Đơn Tiêu Biểu Trên Quầy Line & Gọi Món Gia Đình — {{business.name}}',
          subheading:
            'Tất cả các món dưới đây đều nằm trong thực đơn Buffet Thượng Hạng hoặc có thể gọi lẻ theo mâm gia đình.',
          leftGroupTitle: 'Quầy Hải Sản Tươi & Sashimi',
          leftItems: [
            {
              name: 'Ghẹ Xanh & Cua Thịt Cà Mau Hấp Sả',
              price: 'Không giới hạn',
              detail: 'Hấp nóng liên tục tại quầy, chấm muối ớt xanh & tiêu chanh',
            },
            {
              name: 'Tôm Càng Xanh Nướng Bơ Tỏi & Phô Mai',
              price: 'Không giới hạn',
              detail: 'Tôm càng size lớn chẻ đôi đút lò thơm ngậy',
            },
            {
              name: 'Sashimi Cá Hồi Na Uy & Bạch Tuộc Nhật',
              price: 'Không giới hạn',
              detail: 'Cắt tươi trực tiếp tại quầy lạnh cùng gừng hồng & Wasabi',
            },
            {
              name: 'Hàu Sữa Pháp Nướng Mỡ Hành / Phô Mai',
              price: 'Không giới hạn',
              detail: 'Ra lò nóng hổi mỗi 10 phút theo mẻ mới',
            },
          ],
          rightGroupTitle: 'Món Nướng, Lẩu Nóng & Bổ Dưỡng',
          rightItems: [
            {
              name: 'Dẻ Sườn Bò Mỹ & Thăn Bò Úc Nướng Tảng',
              price: 'Phục vụ tại quầy',
              detail: 'Thái lát nóng tại quầy Carving Station kèm sốt tiêu đen',
            },
            {
              name: 'Súp Bào Ngư Vi Cá & Cháo Hải Sản Hạt Sen',
              price: 'Phục vụ tại bàn',
              detail: 'Thanh ngọt dễ tiêu hóa, đặc biệt được ông bà & các bé yêu thích',
            },
            {
              name: 'Lẩu Hải Sản Chua Cay Thái Lan / Lẩu Nấm Thanh Ngọt',
              price: 'Tặng kèm tại bàn',
              detail: 'Nồi lẩu nóng hổi nhúng tôm sú, mực nút, cá chẽm và rau tươi',
            },
            {
              name: 'Quầy Tráng Miệng 20 Món Chè, Bánh Ngọt & Kem Ý',
              price: 'Không giới hạn',
              detail: 'Chè khúc bạch, bánh Flan caramel, trái cây nhiệt đới & tháp sô-cô-la',
            },
          ],
          backgroundColor: '#FFFFFF',
          textColor: '#1C1917',
          accentColor: '#EA580C',
        },
      },
      {
        type: 'HighlightStatsCounter',
        props: {
          sectionId: 'highlights',
          stats: [
            { num: '85+ Món', label: 'Quầy Buffet Hải Sản & Nướng Á – Âu' },
            { num: '350 Chỗ', label: 'Sảnh Tiệc Rộng & Phòng Gia Đình' },
            { num: '0đ Vé Bé', label: 'Miễn Phí Trẻ Em Cao Dưới 1.0m' },
            { num: '4.9 ★', label: 'Hơn 4.500+ Gia Đình Hài Lòng' },
          ],
          backgroundColor: '#1E1612',
          accentColor: '#FB923C',
          textColor: '#FFF7ED',
        },
      },
      {
        type: 'PricingBuffetTiers',
        props: {
          sectionId: 'pricing',
          heading: 'Bảng Giá Vé Buffet Gia Đình & Đoàn Tiệc Tại {{business.name}}',
          note:
            'Trẻ em dưới 1m: Miễn phí · Cao 1m – 1m3: Giảm 50% · Đoàn từ 10 người lớn tặng ngay bánh kem sinh nhật hoặc giảm 10% khi gọi {{business.phone}}.',
          plans: [
            {
              title: 'Buffet Trưa Sum Họp (60+ Món Nướng & Hải Sản)',
              price: '359.000đ',
              unit: '/ người lớn (T2 – T6)',
              desc: 'Đầy đủ quầy tôm sú, hàu nướng, mực ống, bò Mỹ nướng tảng, sushi, món nóng gia đình, lẩu tại bàn & 20 món tráng miệng.',
              vip: false,
            },
            {
              title: 'Buffet Đại Tiệc Hải Sản Thượng Hạng & Cua Ghẹ (85+ Món)',
              price: '529.000đ',
              unit: '/ người lớn (Tối & Cuối tuần)',
              desc: 'Bao gồm toàn bộ quầy tiêu chuẩn + Không giới hạn Cua biển hấp, Ghẹ xanh, Tôm càng xanh, Sashimi cá hồi Na Uy & Súp bào ngư tại bàn.',
              vip: true,
            },
          ],
          backgroundColor: '#FFF7ED',
          textColor: '#1C1917',
          accentColor: '#EA580C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'VideoEmbed',
        props: {
          sectionId: 'gallery',
          heading: 'Toàn Cảnh Quầy Line Hải Sản Nóng Sốt & Không Gian Tiệc Gia Đình {{business.name}}',
          videoUrl: 'https://www.youtube.com/embed/xPPLbEFbCAo',
          borderRadius: 20,
          aspectRatio: '16/9',
          backgroundColor: '#FFFFFF',
          textColor: '#1C1917',
        },
      },
      {
        type: 'TrustTestimonials',
        props: {
          sectionId: 'reviews',
          heading: 'Hàng Ngàn Gia Đình Chọn {{business.name}} Cho Dịp Cuối Tuần & Sinh Nhật',
          reviews: [
            {
              name: 'Gia đình Anh Quốc Bảo — Quận 3',
              text: 'Đại gia đình 14 người tổ chức thượng thọ cho bố mẹ ở đây ai cũng ưng ý. Cua ghẹ chắc thịt châm liên tục không phải chờ, ông bà khen súp bào ngư rất vừa miệng.',
            },
            {
              name: 'Chị Phương Thảo — Mẹ 2 bé nhỏ',
              text: 'Điểm cộng tuyệt đối là có khu vui chơi trẻ em sạch sẽ ngay cạnh khu bàn gia đình. Hai bé ăn xong vào chơi ngoan nên vợ chồng mình ăn hải sản rất thảnh thơi.',
            },
            {
              name: 'Anh Minh Đức — Trưởng phòng Nhân sự',
              text: 'Đặt tiệc liên hoan phòng 25 người tại {{business.name}} được giảm 10%, hỗ trợ xuất hóa đơn VAT nhanh gọn và tặng backdrop chúc mừng rất chu đáo.',
            },
          ],
          backgroundColor: '#FFF7ED',
          textColor: '#1C1917',
          accentColor: '#EA580C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'BookingSplitMap',
        props: {
          sectionId: 'booking',
          heading: 'Đặt Bàn Gia Đình & Chỉ Đường Tới {{business.name}}',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          weekdayHours: 'Thứ 2 – Thứ 6: Ca Trưa 11:00 – 14:30 · Ca Tối 17:30 – 22:00',
          weekendHours: 'Thứ 7 – Chủ Nhật & Ngày Lễ: 10:30 – 22:30 (Đón khách xuyên suốt)',
          mapEmbedUrl:
            'https://www.openstreetmap.org/export/embed.html?bbox=106.698%2C10.771%2C106.708%2C10.778&layer=mapnik',
          backgroundColor: '#FFFFFF',
          textColor: '#1C1917',
          accentColor: '#EA580C',
        },
      },
      {
        type: 'NewsFeaturedSplit',
        props: {
          sectionId: 'news',
          eyebrow: 'KHUYẾN MÃI GIA ĐÌNH & ĐOÀN TIỆC',
          heading: 'Ưu Đãi Sinh Nhật & Mùa Lễ Hội Tại {{business.name}}',
          subheading:
            'Đặt bàn trước để nhận ngay ưu đãi đi theo nhóm gia đình, miễn phí trang trí tiệc sinh nhật cho bé và quà tặng hấp dẫn.',
          featuredBadge: 'Ưu Đãi Hot Nhất Tuần Này',
          featuredDate: 'Áp dụng Cả Tuần · Đặt trước 4 giờ',
          featuredVenue: 'Sảnh Gia Đình & Phòng Tiệc Riêng',
          featuredQuota: 'Tặng gói trang trí trị giá 600.000đ',
          featuredTitle: 'Đi 4 Tặng 1 Vé Buffet Trưa & Miễn Phí Bánh Kem Sinh Nhật Trong Tháng',
          featuredExcerpt:
            'Dành riêng cho gia đình và nhóm bạn đặt bàn trực tuyến hoặc qua hotline {{business.phone}}: Tặng ngay 01 vé Buffet cho mỗi nhóm 4 người lớn khung trưa T2–T6, kèm bánh kem tươi cho khách có sinh nhật trong tháng.',
          featuredHighlights:
            'Miễn phí trang trí bóng bay & bảng tên chúc mừng sinh nhật | Tặng 01 tháp nước ép trái cây nhiệt đới cho bàn từ 6 khách | Giữ khu vực bàn gần góc vui chơi trẻ em',
          featuredImage:
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
          ctaLabel: 'Giữ Bàn Nhận Ưu Đãi',
          ctaHref: '#booking',
          backgroundColor: '#FFF7ED',
          textColor: '#1C1917',
          accentColor: '#EA580C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'FooterNewsletter',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          tagline:
            'Đại tiệc Buffet Hải sản & Nướng ấm cúng — Nơi gắn kết yêu thương cho mọi gia đình Việt.',
          newsletterTitle: 'Nhận Voucher Đi 4 Tính 3 & Lịch Món Mới Hàng Tháng',
          newsletterDesc:
            'Để lại email để nhận ngay mã giảm 15% cho bữa tiệc gia đình đầu tiên tại {{business.name}}.',
          buttonLabel: 'Nhận Voucher',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          copyright: '© 2026 {{business.name}} Family Seafood Buffet. Bảo lưu mọi quyền.',
          backgroundColor: '#1E1612',
          accentColor: '#FB923C',
          textColor: '#F5F5F4',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 04 · ĐÔNG DƯƠNG HERITAGE & MỸ VỊ VIỆT ĐƯƠNG ĐẠI (Tông Sơn Mài & Vàng Đồng Cổ)
  // =========================================================================
  {
    id: 'preset_indochine_omakase',
    name: 'Mẫu 04 · Đông Dương Heritage & Mỹ Vị Việt',
    shortTitle: 'Đông Dương Heritage & Mỹ Vị Việt',
    category: 'Indochine · 11 Khối',
    description:
      'Giao thoa kiến trúc Đông Dương hoài cổ trên nền đen sơn mài xen giấy Dó ngà và sắc vàng đồng thau — tôn vinh thực đơn mỹ vị Việt đương đại 5 chương và tiếp khách ngoại giao.',
    themeMode: 'dark',
    rootBg: '#14110F',
    thumbnail:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#D97706',
      secondaryColor: '#14110F',
      fontFamily: 'Georgia',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavEditorialSplit',
        props: {
          brandName: '{{business.name}}',
          brandTagline: 'INDOCHINE HERITAGE & MODERN VIETNAMESE CUISINE',
          serviceShiftText: 'Trưa Di Sản 11:00–14:30 · Tối Mỹ Vị 17:30–22:30',
          phone: '{{business.phone}}',
          menuItems: [
            { label: 'Biên niên sử', href: '#about' },
            { label: 'Tác phẩm Việt', href: '#menu' },
            { label: 'Kỹ nghệ bếp', href: '#highlights' },
            { label: 'Thực đơn 5 Chương', href: '#pricing' },
            { label: 'Hậu trường', href: '#gallery' },
            { label: 'Báo chí', href: '#news' },
          ],
          ctaLabel: 'Đặt bàn Đông Dương',
          ctaHref: '#booking',
          backgroundColor: '#14110F',
          textColor: '#FAF5EE',
          accentColor: '#D97706',
        },
      },
      {
        type: 'HeroEditorialArch',
        props: {
          sectionId: 'hero',
          slides: [
            {
              tag: 'CHƯƠNG 01 · DI SẢN ẨM THỰC BA MIỀN',
              title: 'Nâng tầm mỹ vị truyền thống Việt trong không gian biệt thự Đông Dương {{business.name}}',
              subtitle:
                'Từ nước mắm nhĩ ủ thùng gỗ Phú Quốc, hạt tiêu rừng Tây Nguyên đến hải sản biển đảo được chế tác tinh xảo trên bàn tiệc đương đại.',
              dishName: 'Tôm Càng Sông Nướng Mỡ Hành & Cốm Làng Vòng',
              dishPrice: '680.000đ',
              image:
                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
            },
            {
              tag: 'CHƯƠNG 02 · LỬA THAN & GIA VỊ BẢN ĐỊA',
              title: 'Đánh thức ký ức quê hương bằng kỹ thuật nấu chậm và trình bày nghệ thuật',
              subtitle:
                'Thăn bò tơ nướng ống tre mắc khén, cá mú hấp lá sen non và canh súp bào ngư hầm táo đỏ thanh tao.',
              dishName: 'Bò Wagyu Nướng Thảo Mộc Tây Bắc & Sốt Tiêu Rừng',
              dishPrice: '890.000đ',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80',
            },
            {
              tag: 'CHƯƠNG 03 · PHÒNG KHÁCH NGOẠI GIAO',
              title: 'Không gian gỗ lim, gạch bông cổ điển & gốm Bát Tràng tiếp đãi khách quý quốc tế',
              subtitle:
                'Hệ thống phòng riêng mang tên Hà Nội – Huế – Sài Gòn xưa với nghệ nhân đàn tranh biểu diễn trực tiếp mỗi tối.',
              dishName: 'Mâm Mỹ Vị Đông Dương Chiêu Đãi Thượng Khách',
              dishPrice: '1.390.000đ',
              image:
                'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80',
            },
          ],
          primaryLabel: 'Giữ bàn khu biệt thự',
          primaryHref: '#booking',
          secondaryLabel: 'Xem thực đơn 5 chương',
          secondaryHref: '#pricing',
          backgroundColor: '#1C1613',
          textColor: '#FAF5EE',
          accentColor: '#D97706',
        },
      },
      {
        type: 'AboutTimelineHeritage',
        props: {
          sectionId: 'about',
          eyebrow: 'BIÊN NIÊN SỬ ĐÔNG DƯƠNG',
          heading: 'Hành trình gìn giữ hồn cốt ẩm thực Việt qua từng cột mốc của {{business.name}}',
          intro:
            'Chạm vào từng mốc năm để theo dõi chặng đường sưu tầm công thức cổ truyền ba miền và kiến tạo không gian văn hóa ẩm thực Đông Dương.',
          backgroundColor: '#FBF6EC',
          textColor: '#29201B',
          accentColor: '#B45309',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'MenuChefSpotlight',
        props: {
          sectionId: 'menu',
          eyebrow: 'BỐN TUYỆT PHẨM ĐƯƠNG ĐẠI',
          heading: 'Chạm để khám phá 4 món đinh mang hồn Việt tại {{business.name}}',
          subtitle:
            'Mỗi món ăn là một câu chuyện về vùng nguyên liệu bản địa, nghệ thuật gia vị và gợi ý thưởng trà hoặc rượu vang.',
          signatures: [
            {
              name: 'Chả Cá Lăng Sông Đà Nướng Nghệ & Thì Là Non',
              tag: 'Di sản Bắc Bộ',
              origin: 'Cá lăng tự nhiên 3kg · Mắm tôm Thanh Hóa chưng rượu nếp',
              price: '480.000đ',
              pairing: 'Dùng kèm Vang trắng Riesling hoặc Trà Sen Tây Hồ ướp lạnh',
              desc: 'Cá lăng ướp riềng nghệ tươi và mẻ chua 12 giờ, nướng trên than hồng rồi phục vụ nóng trên chảo đồng cổ điển.',
              image:
                'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
            },
            {
              name: 'Tôm Hùm Bông Nha Trang Hấp Nước Dừa Xiêm & Lá Chanh',
              tag: 'Tinh hoa Biển Việt',
              origin: 'Tôm hùm bông 1.1kg · Dừa xiêm Bến Tre & Sốt gạch tôm',
              price: '1.290.000đ',
              pairing: 'Dùng kèm Chardonnay Pháp hoặc Rượu Mơ Yên Tử ủ 5 năm',
              desc: 'Vị ngọt thanh khiết của nước dừa xiêm thấm sâu vào từng thớ thịt tôm hùm săn chắc, chấm muối ớt xiêm xanh giã tay.',
              image:
                'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80',
            },
            {
              name: 'Thăn Nội Bò Áp Lửa Than Sốt Tiêu Đen Phú Quốc & Hồi Quế',
              tag: 'Giao thoa Á – Âu',
              origin: 'Thăn nội ủ mềm · Nước sốt phở cô đặc 36 giờ & Tiêu chín cây',
              price: '860.000đ',
              pairing: 'Dùng kèm vang đỏ Saint-Émilion Grand Cru',
              desc: 'Sự kết hợp độc đáo giữa miếng thăn nội hồng mọng kiểu Pháp cùng tầng hương quế hồi, thảo quả ấm nồng đặc trưng Việt Nam.',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
            },
            {
              name: 'Cơm Chiên Cua Cà Mau Nấu Nồi Đất & Trứng Cá Chuồn',
              tag: 'Mỹ vị Phương Nam',
              origin: 'Gạo ST25 Sóc Trăng · Thịt càng cua gỡ tay 100%',
              price: '420.000đ',
              pairing: 'Dùng kèm canh chua bông điên điển hoặc trà Ô Long Bảo Lộc',
              desc: 'Hạt cơm gạo ST25 săn giòn cháy cạnh dưới đáy thố đất nung, quyện đầy thịt càng cua tươi và gạch cua béo bùi.',
              image:
                'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80',
            },
          ],
          ctaLabel: 'Đặt bàn thưởng thức mỹ vị Việt',
          ctaHref: '#booking',
          backgroundColor: '#14110F',
          textColor: '#FAF5EE',
          accentColor: '#D97706',
        },
      },
      {
        type: 'HighlightBentoGrid',
        props: {
          sectionId: 'highlights',
          eyebrow: 'NGŨ VỊ & BỐN GIÁC QUAN',
          heading: '4 giá trị văn hóa tạo nên bản sắc độc bản của {{business.name}}',
          subtitle:
            'Từ chiếc bát gốm men rạn thủ công, làn khói trầm dịu nhẹ đến gia vị vùng cao thu hái theo mùa.',
          backgroundColor: '#1F1915',
          textColor: '#FAF5EE',
          accentColor: '#D97706',
        },
      },
      {
        type: 'PricingOmakaseTasting',
        props: {
          sectionId: 'pricing',
          eyebrow: 'THỰC ĐƠN MỸ VỊ ĐÔNG DƯƠNG THEO CHƯƠNG',
          heading: 'Hành trình 5 Chương Ẩm Thực Di Sản Việt tại {{business.name}}',
          subtitle:
            'Lựa chọn thực đơn Trưa Nhã Nhặn tiếp khách hoặc thực đơn Tối Hoàng Cung trọn vẹn 5 chương cùng trà đạo & rượu vang.',
          lunchLabel: 'Set Trưa Nhã Nhặn (4 Chương)',
          lunchPrice: '690.000đ',
          lunchTime: '11:00 – 14:00 (Thứ 2 – Chủ Nhật)',
          dinnerLabel: 'Set Tối Đông Dương Hoàng Cung (5 Chương)',
          dinnerPrice: '1.390.000đ',
          dinnerTime: '17:30 – 22:00 (Bao gồm Tôm Hùm & Đàn Tranh Live)',
          winePairingLabel: 'Ghép 03 ly Rượu Vang Pháp hoặc Rượu Thủ Công Bản Địa (+350.000đ / khách)',
          ctaLabel: 'Giữ bàn Tasting Đông Dương',
          ctaHref: '#booking',
          backgroundColor: '#14110F',
          textColor: '#FAF5EE',
          accentColor: '#D97706',
        },
      },
      {
        type: 'MediaStoryReel',
        props: {
          sectionId: 'gallery',
          eyebrow: 'NHẬT KÝ GIAN BẾP DI SẢN 24H',
          heading: 'Một ngày chuẩn bị yến tiệc bên trong biệt thự {{business.name}}',
          subtitle:
            'Theo dõi 4 khoảnh khắc từ phiên chợ sớm tuyển chọn rau thơm bản địa đến giờ lên đèn lồng và tiếng đàn tranh ngân vang.',
          backgroundColor: '#1F1915',
          textColor: '#FAF5EE',
          accentColor: '#D97706',
        },
      },
      {
        type: 'TrustSplitFaqGuarantee',
        props: {
          sectionId: 'reviews',
          eyebrow: 'HIẾN CHƯƠNG NGUYÊN LIỆU BẢN ĐỊA & TIẾP ĐÓN',
          heading: 'Cam kết chuẩn mực dành cho thực khách & đoàn khách ngoại giao tại {{business.name}}',
          certCode: 'CHỨNG NHẬN BẾP DI SẢN SẠCH & TRUY XUẤT VÙNG MIỀN',
          certTitle: '100% Gia vị & đặc sản vùng miền tuyển chọn chính gốc từ nghệ nhân địa phương',
          certDesc:
            'Mỗi đoàn khách quốc tế hay buổi sum họp gia đình đều được chuẩn bị thực đơn song ngữ Việt – Anh – Pháp và điều chỉnh tinh tế theo kiêng kỵ ẩm thực riêng.',
          managerHotlineLabel: 'Đường dây Lễ tân & Đặt tiệc Ngoại giao',
          managerHotline: '{{business.phone}}',
          partnersRibbon:
            'Nước mắm nhĩ Phú Quốc | Gạo ST25 Sóc Trăng | Rau hữu cơ Đà Lạt | Gốm sứ thủ công Bát Tràng | Hầm vang Pháp 14°C',
          pledges: [
            {
              code: 'CHUẨN MỰC 01',
              title: 'Nguyên liệu tươi sống theo mùa ba miền',
              desc: 'Không sử dụng thực phẩm đông lạnh lưu kho dài ngày hay bột ngọt công nghiệp trong toàn bộ nước dùng.',
            },
            {
              code: 'CHUẨN MỰC 02',
              title: 'Thực đơn song ngữ & thuyết minh văn hóa món ăn',
              desc: 'Đội ngũ phục vụ thông thạo tiếng Anh giới thiệu câu chuyện nguồn gốc từng món cho đối tác nước ngoài.',
            },
            {
              code: 'CHUẨN MỰC 03',
              title: 'Phòng VIP Đông Dương riêng tư không phụ phí',
              desc: 'Miễn phí sử dụng phòng riêng khép kín và xuất hóa đơn VAT điện tử ngay trong ngày cho doanh nghiệp.',
            },
            {
              code: 'CHUẨN MỰC 04',
              title: 'Biểu diễn nhạc cụ dân tộc trực tiếp mỗi tối',
              desc: 'Hòa tấu Đàn Tranh & Sáo Trúc dịu nhẹ từ 19:15 – 21:15 không thu phụ phí âm nhạc.',
            },
          ],
          backgroundColor: '#FBF6EC',
          textColor: '#29201B',
          accentColor: '#B45309',
          featuredCardBgColor: '#1C1613',
        },
      },
      {
        type: 'BookingConciergeSplit',
        props: {
          sectionId: 'booking',
          eyebrow: 'ĐẶT BÀN & CHỌN KHÔNG GIAN ĐÔNG DƯƠNG',
          heading: 'Giữ khung giờ đẹp & phòng khách ưng ý tại {{business.name}}',
          subtitle:
            'Chọn số khách, khung giờ và khu vực ngồi (Sảnh Gạch Bông, Hiên Sân Vườn Đèn Lồng, Phòng VIP Huế – Hà Nội – Sài Gòn).',
          seatingZones:
            'Sảnh Chính Đông Dương | Hiên Vườn Đèn Lồng | Phòng VIP Ngoại Giao | Quầy Bếp Nghệ Nhân',
          conciergePerk:
            'Tặng trà sen Tây Hồ & mứt gừng chào mừng · Hỗ trợ in thực đơn song ngữ riêng cho đoàn tiếp đối tác',
          hotline: '{{business.phone}}',
          submitLabel: 'Xác nhận giữ bàn Đông Dương',
          backgroundColor: '#14110F',
          textColor: '#FAF5EE',
          accentColor: '#D97706',
        },
      },
      {
        type: 'NewsMagazineEditorial',
        props: {
          sectionId: 'news',
          eyebrow: 'BÁO CHÍ QUỐC TẾ & TRONG NƯỚC VINH DANH',
          heading: 'Góc nhìn phê bình ẩm thực về hành trình di sản tại {{business.name}}',
          subtitle:
            'Chạm vào từng ấn phẩm Michelin Guide, Tatler Dining và Vietcetera để đọc các bài viết chuyên sâu về căn bếp của chúng tôi.',
          ctaLabel: 'Đặt bàn trải nghiệm ngay',
          ctaHref: '#booking',
          backgroundColor: '#FBF6EC',
          textColor: '#29201B',
          accentColor: '#B45309',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'FooterLuxuryCentered',
        props: {
          sectionId: 'footer',
          ctaEyebrow: 'KHÔNG GIAN VĂN HÓA & MỸ VỊ VIỆT',
          ctaHeading: 'Trân Trọng Đón Tiếp Quý Khách Tại Biệt Thự {{business.name}}',
          ctaButtonLabel: 'Đặt Bàn Tiếp Khách Ngay',
          ctaButtonHref: '#booking',
          brandName: '{{business.name}}',
          brandTagline: 'INDOCHINE ARCHITECTURE · VIETNAMESE TASTING · PRIVATE ROOMS',
          address: '{{business.address}}',
          openHours: 'Trưa: 11:00 – 14:30 | Tối: 17:30 – 22:30 (Biểu diễn Đàn Tranh 19:15)',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          copyright: '© 2026 {{business.name}} Indochine Heritage. Bảo lưu mọi quyền.',
          backgroundColor: '#0E0B0A',
          textColor: '#EFE8DF',
          accentColor: '#D97706',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 05 · HẢI SẢN TƯƠI SỐNG BỂ KÍNH & CẢNG BIỂN (Tông Sáng Đại Dương & Xanh Ngọc Lục Bảo)
  // =========================================================================
  {
    id: 'preset_garden_artisan',
    name: 'Mẫu 05 · Hải Sản Tươi Sống Bể Kính & Ocean Grill',
    shortTitle: 'Hải Sản Tươi Sống Bể Kính',
    category: 'Hải sản Biển · 11 Khối',
    description:
      'Thiết kế chuyên biệt cho nhà hàng hải sản tươi sống quy mô lớn với sắc xanh ngọc đại dương đồng bộ 100%, bảng niêm yết thời giá tại bể, dự toán chi phí đoàn & đa chi nhánh.',
    themeMode: 'light',
    rootBg: '#FFFFFF',
    thumbnail:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#0F766E',
      secondaryColor: '#062826',
      fontFamily: 'Inter',
      themeMode: 'light',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavGlassMinimal',
        props: {
          brandName: '{{business.name}}',
          logoUrl: '{{business.logo_url}}',
          drawerTriggerLabel: 'Thực đơn & Bể sống',
          statusBadge: 'Ghe hải sản vừa cập bể sáng nay · 10:00 – 23:00',
          hotline: '{{business.phone}}',
          address: '{{business.address}}',
          featuredDishTag: 'Hải sản bơi sống giá tốt hôm nay',
          featuredDishName: 'Tôm Hùm Bông Nha Trang & Cua Hoàng Đế Sống',
          featuredDishPrice: '195.000đ / 100g',
          featuredDishImage:
            'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=700&q=80',
          ctaLabel: 'Giữ hải sản & Đặt bàn',
          ctaHref: '#booking',
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
          accentColor: '#0F766E',
        },
      },
      {
        type: 'HeroBentoShowcase',
        props: {
          sectionId: 'hero',
          eyebrow: 'LIVE SEAFOOD MARKET & OCEAN VIEW DINING',
          heading: 'Từ 24 bể oxy hải sản bơi sống trực tiếp lên bàn tiệc nóng hổi tại {{business.name}}',
          subheading:
            'Tự tay chọn tôm hùm bông, cua Cà Mau, cá mú đỏ và bào ngư sống — cân điện tử trừ rổ minh bạch tại bàn và chế biến nóng theo 15 kiểu sốt trứ danh.',
          ribbonItems:
            '24 Bể kính nước biển tuần hoàn | Cân điện tử trừ rổ 100% | Miễn phí công chế biến kiểu đầu | Sảnh Sân vườn & 08 Phòng VIP',
          primaryLabel: 'Xem thời giá bể sống hôm nay',
          primaryHref: '#menu',
          secondaryLabel: 'Đặt bàn & Giữ phòng VIP',
          secondaryHref: '#booking',
          panoramaImage:
            'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1600&q=80',
          strip1Label: 'Mẻ lưới mới cập bể 06:00 AM',
          strip1Value: 'Tôm Hùm Bông · Cá Mú Đỏ Phú Quốc · Ốc Hương Thiên Nhiên',
          strip2Label: 'Giờ mở cửa đón khách',
          strip2Value: '10:00 – 23:00 xuyên suốt (Nhận đặt tiệc đoàn tới 250 khách)',
          strip3Label: 'Cam kết vàng tại bàn',
          strip3Value: 'Bao chắc thịt 1 đổi 1 ngay lập tức nếu cua ghẹ óp',
          backgroundColor: '#F0FDFA',
          textColor: '#0F172A',
          accentColor: '#0F766E',
        },
      },
      {
        type: 'AboutCollageSignature',
        props: {
          sectionId: 'about',
          eyebrow: 'KHÔNG GIAN SẢNH BIỂN & PHÒNG VIP',
          heading: 'Bốn phân khu thưởng thức hải sản thoáng đãng tại {{business.name}}',
          intro:
            'Chạm vào từng phân khu để xem sức chứa, tầm nhìn ra khu bể kính trung tâm, sân vườn gió mát hoặc phòng VIP tiếp đối tác.',
          ctaLabel: 'Đặt bàn tại phân khu này',
          ctaHref: '#booking',
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
          accentColor: '#0F766E',
        },
      },
      {
        type: 'MenuBentoTasting',
        props: {
          sectionId: 'menu',
          eyebrow: 'BẢNG THỜI GIÁ HẢI SẢN BƠI SỐNG HÔM NAY',
          heading: 'Chọn hải sản tươi tại bể kính & kiểu chế biến theo khẩu vị bàn tiệc',
          noteText:
            'Giá niêm yết cập nhật mỗi sáng · Cân điện tử trừ sạch rổ và nước trước mắt thực khách · Bảo hành độ tươi 1 đổi 1.',
          ctaLabel: 'Đặt trước hải sản sống cho bữa tối',
          ctaHref: '#booking',
          backgroundColor: '#F0FDFA',
          textColor: '#0F172A',
          accentColor: '#0F766E',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'HighlightProcessSteps',
        props: {
          sectionId: 'highlights',
          eyebrow: 'CHUẨN MỰC MINH BẠCH HẢI SẢN SỐNG',
          heading: 'Vì sao thực khách sành hải sản tin chọn {{business.name}}?',
          subtitle:
            'Xóa bỏ hoàn toàn nỗi lo cân thiếu hay hải sản ngất ướp đá bằng quy trình kiểm chứng trực tiếp tại bàn.',
          ourColumnTitle: 'Chuẩn Bể Sống {{business.name}}',
          otherColumnTitle: 'Quán hải sản thông thường',
          ctaLabel: 'Đặt bàn kiểm chứng ngay',
          ctaHref: '#booking',
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
          accentColor: '#0F766E',
          featuredCardBgColor: '#062826',
        },
      },
      {
        type: 'PricingComboComparison',
        props: {
          sectionId: 'pricing',
          eyebrow: 'TÍNH NHANH NGÂN SÁCH MÂM HẢI SẢN ĐOÀN',
          heading: 'Dự toán chi phí tiệc hải sản gia đình & công ty không lo phát sinh',
          subtitle:
            'Chọn số lượng khách và hạng thực đơn hải sản để xem ngay tổng chi phí trọn gói kèm ưu đãi phòng VIP.',
          ctaLabel: 'Nhận thực đơn chi tiết & Giữ phòng',
          ctaHref: '#booking',
          backgroundColor: '#F0FDFA',
          textColor: '#0F172A',
          accentColor: '#0F766E',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'GalleryLightboxGrid',
        props: {
          sectionId: 'gallery',
          eyebrow: 'THƯ VIỆN HÌNH ẢNH THỰC TẾ',
          heading: 'Cận cảnh bể hải sản sống & những bàn tiệc rực rỡ tại {{business.name}}',
          subtitle:
            'Lọc xem theo Không gian sảnh biển, Món đặc sản tôm cua, Hầm vang trắng & Tiệc đoàn.',
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
          accentColor: '#0F766E',
        },
      },
      {
        type: 'TrustReviewSummary',
        props: {
          sectionId: 'reviews',
          eyebrow: 'ĐÁNH GIÁ TỪ TÍN ĐỒ HẢI SẢN',
          heading: 'Hơn 3.600+ Thực Khách Xác Thực 4.9★ Cho Độ Tươi & Cân Đo Minh Bạch',
          overallScore: '4.9',
          totalReviewsText: 'Dựa trên 3.680+ đánh giá trên Google Maps, TripAdvisor & Hội Review Hải Sản',
          highlightBadge: '99% Hài lòng về độ tươi chắc thịt & cân đúng ký',
          reviews: [
            {
              author: 'Anh Trọng Hiếu · Quận 1',
              platform: 'Google Maps · 5.0★',
              dishOrdered: 'Tôm Hùm Bông 1.3kg & Cá Mú Đỏ Hấp Hồng Kông',
              comment:
                'Nhân viên vớt tôm đang bơi ra cân điện tử trừ rổ rõ ràng từng gram ngay tại bàn. Đầu tôm nấu cháo hạt sen ngọt lịm, thân nướng phô mai cực đỉnh.',
            },
            {
              author: 'Chị Mai Hương · TP. Thủ Đức',
              platform: 'Facebook Review · 5.0★',
              dishOrdered: 'Combo Hải Sản Gia Đình 8 Người',
              comment:
                'Cua Cà Mau dây buộc siêu mảnh hầu như không đáng kể, thịt chắc nịch ngọt tự nhiên. Sân vườn buổi tối gió mát rượi, giá quá hợp lý.',
            },
            {
              author: 'Anh Quốc Tuấn · Giám đốc Kinh doanh',
              platform: 'TripAdvisor · 5.0★',
              dishOrdered: 'Phòng VIP Tiếp Khách & Cua Hoàng Đế',
              comment:
                'Tiếp đoàn khách Nhật tại phòng VIP rất sang trọng, miễn phí phòng riêng và có xuất hóa đơn VAT điện tử ngay khi thanh toán.',
            },
          ],
          backgroundColor: '#F0FDFA',
          textColor: '#0F172A',
          accentColor: '#0F766E',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'BookingMultiBranchMap',
        props: {
          sectionId: 'booking',
          eyebrow: 'HỆ THỐNG CƠ SỞ & BÃI ĐỖ Ô TÔ RỘNG RÃI',
          heading: 'Chọn chi nhánh {{business.name}} gần bạn nhất để giữ bàn & đặt trước hải sản',
          subtitle:
            'Xem mặt tiền nhận diện, số phòng VIP trống và bản đồ chỉ đường tới từng cơ sở.',
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
          accentColor: '#0F766E',
          cardBgColor: '#F8FAFC',
        },
      },
      {
        type: 'NewsPromoCarousel',
        props: {
          sectionId: 'news',
          eyebrow: 'VOUCHER HẢI SẢN & ĐẶC QUYỀN ĐẶT TRƯỚC',
          heading: 'Săn Mã Ưu Đãi Hải Sản Tươi Sống Tuần Này Tại {{business.name}}',
          subtitle:
            'Sao chép mã voucher bên dưới khi đặt bàn trực tuyến để giảm ngay 15% bữa trưa hoặc miễn phí phòng VIP.',
          ctaLabel: 'Áp mã & Giữ bàn ngay',
          ctaHref: '#booking',
          backgroundColor: '#062826',
          textColor: '#F0FDFA',
          accentColor: '#14B8A6',
        },
      },
      {
        type: 'FooterSplitMapCta',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          brandBio:
            'Hệ thống Nhà hàng Hải sản Tươi sống Bể kính & Ocean Grill — Cam kết cân minh bạch, bao chắc thịt 1 đổi 1 và phục vụ tận tâm.',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          openHours: 'Thứ 2 – Chủ Nhật: 10:00 – 23:00 (Phục vụ xuyên trưa & tối)',
          qrCardTitle: 'Quét mã xem Thời Giá Bể Sống Hôm Nay',
          qrCardSub:
            'Cập nhật bảng giá tôm hùm, cua biển theo ngày và nhận voucher giảm 15% qua Zalo OA.',
          qrCodeText: 'LIVE SEAFOOD · E-MENU',
          qrCtaLabel: 'Đặt bàn giữ hải sản',
          qrCtaHref: '#booking',
          copyright: '© 2026 {{business.name}} Live Seafood & Grill. Bảo lưu mọi quyền.',
          backgroundColor: '#041B1A',
          textColor: '#F0FDFA',
          accentColor: '#14B8A6',
        },
      },
    ],
  },
];
