/**
 * Mẫu 10 → 12: 3 Template Nhà Hàng Hoàn Toàn Mới (Mở rộng đủ 12 Mẫu ánh xạ 1-1 với bộ 12 Hero Banner)
 * - Mẫu 10 · Smash Burger, Craft Beer & Urban Gastropub -> BannerBurger
 * - Mẫu 11 · Nông Trại Hữu Cơ Farm-to-Table & Bếp Sinh Thái -> BannerOrganic
 * - Mẫu 12 · Rooftop Sky Lounge, Tapas & Mixology Bar -> BannerRooftopLounge
 */

export const RESTAURANT_PRESETS_10_TO_12 = [
  // =========================================================================
  // MẪU 10 · SMASH BURGER, CRAFT BEER & URBAN GASTROPUB (Tông Đen Jet Black & Vàng Cheddar)
  // =========================================================================
  {
    id: 'preset_smash_burger_gastropub',
    name: 'Mẫu 10 · Smash Burger, Craft Beer & Urban Gastropub',
    shortTitle: 'Smash Burger & Craft Taproom',
    category: 'Burger & Craft Beer · 11 Khối',
    description:
      'Phong cách Street Diner cá tính cho Smash Burger & 16 vòi bia tươi.',
    themeMode: 'dark',
    rootBg: '#0D0D10',
    thumbnail:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#F59E0B',
      secondaryColor: '#0D0D10',
      fontFamily: 'Inter',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavDoubleBar',
        props: {
          openHours: '🍺 16 VÒI BIA THỦ CÔNG TƯƠI 2°C · HAPPY HOUR 16:00–19:00 MUA 2 TẶNG 1',
          addressText: '{{business.address}}',
          hotline: '{{business.phone}}',
          brandName: '{{business.name}}',
          logoUrl: '{{business.logo_url}}',
          menuItems: [
            { label: 'Kỹ nghệ Smash', href: '#about' },
            { label: 'Burger & Taplist', href: '#menu' },
            { label: 'Chuẩn Gastropub', href: '#highlights' },
            { label: 'Combo Hội Bạn', href: '#pricing' },
            { label: 'Không gian', href: '#gallery' },
            { label: 'Ưu đãi', href: '#news' },
          ],
          ctaLabel: 'Đặt bàn Taproom',
          ctaHref: '#booking',
          topBarBg: '#FFD000',
          topBarTextColor: '#0D0D10',
          backgroundColor: '#0D0D10',
          textColor: '#FAFAFA',
          accentColor: '#FFD000',
        },
      },
      {
        type: 'BannerBurger',
        props: {
          sectionId: 'hero',
          eyebrow: 'BÀN GANG 260°C • ÉP GIÒN CẠNH NGAY KHI GỌI',
          titleLine1Left: 'GIÒN RỤM',
          titleLine1Accent: 'SMASH.',
          titleOutlineLine2: 'BIA THỦ CÔNG.',
          subtitle:
            'Bò ủ khô ép giòn viền ren trên chảo gang 260°C, phô mai Cheddar & 16 vòi Craft Beer.',
          primaryCtaLabel: 'Xem thực đơn Burger',
          secondaryCtaLabel: 'Đặt bàn Taproom',
          primaryCtaHref: '#booking',
          secondaryCtaHref: '#menu',
          ctaBehavior: 'anchor',
          featureImage:
            'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85',
          stickerTop: '100% DOUBLE DRY-AGED',
          stickerBottom: 'SMASH + CRAFT IPA • 189K',
          marqueeItemsText:
            '★ 100% BÒ Ủ KHÔ XAY TƯƠI | ★ VIỀN REN MAILLARD GIÒN RỤM | ★ DOUBLE AGED CHEDDAR | ★ BÁNH BRIOCHE KHOAI TÂY TỰ NƯỚNG | ★ 16 VÒI BIA THỦ CÔNG 2°C',
          backgroundColor: '#0D0D10',
          textColor: '#FFFFFF',
          accentColor: '#FFD000',
          secondaryAccent: '#FF2A2A',
        },
      },
      {
        type: 'AboutSplitStory',
        props: {
          sectionId: 'about',
          eyebrow: 'NGHỆ THUẬT REACTION MAILLARD & PHÒNG LẠNH BIA TƯƠI',
          heading: 'Ép tươi trực tiếp trên bàn gang 260°C rực lửa trong đúng 90 giây',
          paragraph1:
            'Khác với những miếng thịt dày nướng sẵn dễ bị khô, {{business.name}} phối trộn tỷ lệ vàng giữa ức bò Brisket, nạc vai Chuck và diềm thăn ủ khô, vo viên thoáng tay rồi ép mạnh xuống mặt gang rực nóng để tạo lớp vỏ caramel giòn rụm mà bên trong vẫn mọng nước.',
          paragraph2:
            'Kết hợp cùng phòng lạnh Cold-Room bảo quản 16 thùng keg bia thủ công ở đúng 2°C dẫn thẳng ra tháp vòi đồng tại quầy bar — mỗi ngụm Hazy IPA hay Stout đen mượt đều giữ trọn lớp bọt kem mịn màng.',
          imageUrl:
            'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
          badgeValue: '16 Vòi Tươi',
          badgeLabel: 'Craft Beer Cold-Room 2°C',
          facts: [
            { text: 'Bánh Potato Brioche nhào bơ Pháp nướng mới mỗi sáng tại bếp bánh riêng' },
            { text: 'Khoai tây cắt tay chiên 2 lửa cùng mỡ bò thảo mộc & muối nấm Truffle' },
            { text: 'Màn chiếu lớn xem trực tiếp Ngoại Hạng Anh, F1 & đêm nhạc Vinyl Indie Rock' },
          ],
          ctaLabel: 'Giữ bàn khu vực Taproom',
          ctaHref: '#booking',
          founderName: 'Chef Alex Vũ & Brewmaster Duy',
          founderRole: 'Đồng sáng lập & Bếp trưởng Gastropub',
          backgroundColor: '#141419',
          textColor: '#F4F4F5',
          accentColor: '#F59E0B',
          cardBgColor: '#1D1D24',
        },
      },
      {
        type: 'MenuBurger',
        props: {
          sectionId: 'menu',
          eyebrow: 'THỰC ĐƠN SMASH BURGER & 16 VÒI BIA THỦ CÔNG',
          heading: 'CHẠM CHỌN MÓN ĐINH TẠI {{business.name}}',
          subheading:
            'Bò tươi ủ khô ép xèo xèo trên chảo gang 260°C trong 90 giây — chọn nhanh theo danh mục bên dưới.',
          allTabLabel: 'Tất cả',
          quickActionLabel: 'Chọn món',
          ctaHref: '#booking',
          dishes: [
            {
              name: 'Classic Double Cheddar Smash',
              category: 'Smash Burgers',
              price: '165.000đ',
              sticker: 'Best Seller',
              desc: '2 lớp bò ủ khô ép giòn cạnh, phô mai Mỹ Aged Cheddar đôi, hành tây caramel 4 giờ & sốt Secret House.',
              image:
                'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
            },
            {
              name: 'Black Truffle & Swiss Mushroom Smash',
              category: 'Smash Burgers',
              price: '195.000đ',
              sticker: 'Mới',
              desc: '2 lớp bò Smash, nấm mỡ nâu áp chảo bơ tỏi, phô mai Thụy Sĩ Gruyère tan chảy & sốt Aioli nấm Truffle đen.',
              image:
                'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
            },
            {
              name: 'Smoky Maple Bacon & Jalapeño Jam',
              category: 'Smash Burgers',
              price: '189.000đ',
              sticker: 'Cay 🔥',
              desc: 'Ba rọi xông khói gỗ táo nướng si-rô lá phong giòn tan, mứt ớt Jalapeño cay ngọt & vòng hành chiên giòn.',
              image:
                'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Nashville Hot Crispy Chicken Brioche',
              category: 'Món Nhắm & Fries',
              price: '155.000đ',
              sticker: 'Cay 🔥',
              desc: 'Đùi gà ướp buttermilk 24h chiên giòn sốt bơ ớt Nashville, bắp cải trộn Coleslaw táo xanh mát giòn.',
              image:
                'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Loaded Truffle Parmigiano Hand-Cut Fries',
              category: 'Món Nhắm & Fries',
              price: '115.000đ',
              sticker: 'Must Try',
              desc: 'Khoai tây cắt tay chiên giòn phủ dầu nấm Truffle trắng, phô mai Parmigiano bào tuyết & ngò tây.',
              image:
                'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Khay Thử 4 Vị Bia Thủ Công (4 × 180ml)',
              category: '16 Vòi Craft Beer',
              price: '195.000đ',
              sticker: 'Taproom Hit',
              desc: 'Tự chọn 4 dòng bia bất kỳ trên hệ thống 16 vòi: Passionfruit Wheat, Saigon Hazy IPA, Amber Ale & Stout.',
              image:
                'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80',
            },
          ],
          backgroundColor: '#FEF9C3',
          textColor: '#09090B',
          accentColor: '#EF4444',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'HighlightStatsCounter',
        props: {
          sectionId: 'highlights',
          stats: [
            { num: '260°C', label: 'Chảo Gang Ép Viền Giòn Maillard' },
            { num: '16 Vòi', label: 'Bia Thủ Công Tươi Lạnh 2°C' },
            { num: '100%', label: 'Bò Ủ Khô Xay Tươi Trong Ngày' },
            { num: '4.9 ★', label: '3.100+ Tín Đồ Burger & Craft Beer' },
          ],
          backgroundColor: '#18181F',
          accentColor: '#FFD000',
          textColor: '#FFFFFF',
        },
      },
      {
        type: 'PricingSetMenu3',
        props: {
          sectionId: 'pricing',
          heading: 'Combo Smash Burger & Craft Beer Tiết Kiệm Cho Mọi Cuộc Vui',
          subheading:
            'Áp dụng cả ngày cho ăn tại quán và đặt bàn nhóm xem thể thao hoặc liên hoan cuối tuần.',
          tiers: [
            {
              name: 'Solo Smash & Craft Pint',
              price: '189.000đ',
              unit: '/ 1 khách',
              items:
                '01 Classic Double Smash Burger | 01 Phần khoai tây chiên cắt tay sốt Garlic Herb | 01 Ly bia tươi Pale Ale 330ml hoặc Nước ngọt thủ công',
              featured: false,
            },
            {
              name: 'Double Date & Tasting Flight',
              price: '469.000đ',
              unit: '/ 2 khách (Best Seller)',
              items:
                '02 Smash Burger tự chọn (kể cả Truffle) | 01 Khay Cánh gà xông khói + Khoai Truffle Fries | 01 Khay thử 4 ly Craft Beer Flight',
              featured: true,
            },
            {
              name: 'Taproom Crew Feast',
              price: '1.290.000đ',
              unit: '/ 4–6 khách',
              items:
                '05 Smash Burger & Gà Nashville | Đại tiệc Nachos bò hầm + 12 Cánh gà + 2 Khoai lớn | 01 Tháp Bia Thủ Công Tươi 3 Lít mát lạnh',
              featured: false,
            },
          ],
          backgroundColor: '#0D0D10',
          textColor: '#FAFAFA',
          accentColor: '#F59E0B',
          cardBgColor: '#17171D',
          featuredCardBgColor: '#241B08',
        },
      },
      {
        type: 'Mosaic5',
        props: {
          sectionId: 'gallery',
          heading: 'Không Khí Sôi Động Bên Quầy Taproom & Bếp Mở {{business.name}}',
          subheading:
            'Ánh đèn neon ấm, nhạc Vinyl Rock/Hip-hop chất lừ và mùi thịt bò nướng bơ thơm nức mũi.',
          images: [
            {
              url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
              caption: 'Double Aged Cheddar Smash vừa ra khỏi bàn gang 260°C',
            },
            {
              url: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80',
              caption: 'Khay Tasting Flight 4 dòng bia thủ công tươi mới',
            },
            {
              url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
              caption: 'Khoai tây cắt tay phủ nấm Truffle & phô mai Ý',
            },
            {
              url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
              caption: 'Quầy Taproom 16 vòi đồng & ghế cao trực diện Bartender',
            },
            {
              url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
              caption: 'Sân hiên ngoài trời thoáng mát cho những đêm tụ tập',
            },
          ],
          gap: 16,
          borderRadius: 18,
          rowHeight: 210,
          backgroundColor: '#141419',
          textColor: '#FAFAFA',
        },
      },
      {
        type: 'TrustFaqAccordion',
        props: {
          sectionId: 'reviews',
          heading: 'Hỏi Đáp Nhanh Trước Khi Ghé Taproom {{business.name}}',
          faqs: [
            {
              q: 'Smash Burger khác gì so với Burger miếng dày truyền thống?',
              a: 'Thịt bò tươi được ép dẹt trực tiếp lên mặt gang 260°C giúp diện tích tiếp xúc nhiệt tối đa, tạo viền ren giòn rụm đậm hương khói bò nướng (phản ứng Maillard) trong khi kẹp đôi 2 lát cùng phô mai giúp nhân vẫn cực kỳ mọng nước.',
            },
            {
              q: 'Mình chưa rành bia thủ công thì có được nếm thử trước khi gọi không?',
              a: 'Chắc chắn có! Bartender luôn mời bạn nếm thử miễn phí 2–3 vị bia trên vòi để chọn đúng gu (thơm trái cây nhẹ nhàng, đắng sảng khoái hay bia đen hương cà phê cacao).',
            },
            {
              q: 'Quán có chiếu trực tiếp các trận cầu tâm điểm cuối tuần không?',
              a: 'Chúng tôi trang bị hệ thống 3 màn hình lớn 4K chiếu trực tiếp Ngoại Hạng Anh, Champions League và chặng đua F1 — bạn nên đặt giữ bàn sớm qua {{business.phone}} trước giờ bóng lăn.',
            },
            {
              q: 'Có lựa chọn Burger chay hoặc cho trẻ em không cay không?',
              a: 'Thực đơn có sẵn Portobello Mushroom Smash cho khách ăn chay và Kids Mini Cheese Burger không cay kèm sữa lắc Milkshake cho các bé.',
            },
          ],
          backgroundColor: '#0D0D10',
          textColor: '#FAFAFA',
          accentColor: '#F59E0B',
          cardBgColor: '#17171D',
        },
      },
      {
        type: 'BookingSplitMap',
        props: {
          sectionId: 'booking',
          heading: 'Giữ Bàn Taproom & Chỉ Đường Tới {{business.name}}',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          weekdayHours: 'Thứ 2 – Thứ 5: 11:00 – 00:00 (Happy Hour Bia Tươi 16:00 – 19:00)',
          weekendHours: 'Thứ 6 – Chủ Nhật: 11:00 – 01:30 Đêm (Live DJ & Thể Thao Cuối Tuần)',
          mapEmbedUrl:
            'https://maps.google.com/maps?q=128%20Nguy%E1%BB%85n%20Hu%E1%BB%87%2C%20Qu%E1%BA%ADn%201%2C%20TP.HCM&t=&z=16&ie=UTF8&iwloc=&output=embed',
          backgroundColor: '#141419',
          textColor: '#FAFAFA',
          accentColor: '#F59E0B',
          cardBgColor: '#1D1D25',
        },
      },
      {
        type: 'NewsPromoCarousel',
        props: {
          sectionId: 'news',
          eyebrow: 'DEAL CỰC CHÁY TẠI TAPROOM TUẦN NÀY',
          heading: 'Săn Mã Ưu Đãi Burger & Bia Tươi Độc Quyền Tại {{business.name}}',
          subtitle:
            'Sao chép mã coupon bên dưới và đọc cho nhân viên khi gọi món hoặc ghi chú vào đơn đặt bàn.',
          promos: [
            {
              discountBig: 'MUA 2 TẶNG 1',
              stubSub: 'HAPPY HOUR IPA',
              title: 'Khung Giờ Vàng Tan Tầm — Mua 2 Tặng 1 Toàn Bộ 16 Vòi Craft Beer',
              condition:
                'Áp dụng từ 16:00 – 19:00 Thứ Hai đến Thứ Sáu cho mọi dòng bia tươi rót trực tiếp tại vòi.',
              expiry: '16:00 – 19:00 (T2 – T6) · Không giới hạn số lần',
              audience: 'Mọi bàn đặt trước',
              locationTag: 'Khu Quầy Bar & Sân Hiên',
              code: 'CRAFT2TANG1',
              image:
                'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=600&q=80',
            },
            {
              discountBig: 'CHỈ 149K',
              stubSub: 'BỮA TRƯA NHANH',
              title: 'Smash Lunch Express — Burger Bò Đôi + Khoai Tây Chiên + Nước Ngọt',
              condition:
                'Ra món nóng hổi chỉ trong 7 phút cho dân văn phòng nạp năng lượng buổi trưa.',
              expiry: '11:00 – 14:00 (Thứ 2 – Thứ 6)',
              audience: 'Khách ăn trưa tại quán',
              locationTag: 'Toàn bộ không gian quán',
              code: 'SMASH149',
              image:
                'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
            },
          ],
          ctaLabel: 'Giữ bàn áp mã ngay',
          ctaHref: '#booking',
          backgroundColor: '#0D0D10',
          textColor: '#FAFAFA',
          accentColor: '#F59E0B',
        },
      },
      {
        type: 'FooterSplitMapCta',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          brandBio:
            'Urban Smash Burger Diner & 16-Tap Craft Beer Gastropub — Thịt bò ủ khô ép giòn cạnh chuẩn Mỹ & bia thủ công tươi lạnh mỗi đêm.',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          openHours: '11:00 – 00:30 Hàng ngày (Thứ 6 – Thứ 7 mở đến 01:30 sáng)',
          qrCardTitle: 'Quét QR Xem Danh Sách 16 Vòi Bia Hôm Nay',
          qrCardSub:
            'Taplist bia mới được cập nhật theo mẻ ủ hàng tuần kèm mã giảm 15% cho lần ghé đầu tiên.',
          qrCodeText: 'LIVE TAPLIST · MENU',
          qrCtaLabel: 'Đặt bàn Taproom',
          qrCtaHref: '#booking',
          copyright: '© 2026 {{business.name}} Smash Burger & Craft Gastropub. Bảo lưu mọi quyền.',
          backgroundColor: '#08080A',
          textColor: '#F4F4F5',
          accentColor: '#F59E0B',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 11 · NÔNG TRẠI HỮU CƠ FARM-TO-TABLE & BẾP SINH THÁI (Tông Linen Mộc & Xanh Rừng Thông)
  // =========================================================================
  {
    id: 'preset_farm_to_table_organic',
    name: 'Mẫu 11 · Nông Trại Hữu Cơ Farm-to-Table & Bếp Sinh Thái',
    shortTitle: 'Nông Trại Hữu Cơ Farm-to-Table',
    category: 'Farm-to-Table · 11 Khối',
    description:
      'Bếp sinh thái mộc mạc phục vụ nông sản hữu cơ thu hoạch sớm mai.',
    themeMode: 'light',
    rootBg: '#F3EFE6',
    thumbnail:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#1D3729',
      secondaryColor: '#13241B',
      fontFamily: 'Georgia',
      themeMode: 'light',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavEditorialSplit',
        props: {
          brandName: '{{business.name}}',
          brandTagline: 'FARM-TO-TABLE KITCHEN & ARTISAN ROASTERY',
          serviceShiftText: 'Thu hoạch sớm 05:30 AM · Bữa Trưa & Bữa Tối Theo Mùa 10:30–22:00',
          phone: '{{business.phone}}',
          menuItems: [
            { label: 'Vườn & Đất sống', href: '#about' },
            { label: 'Thực đơn Mùa gặt', href: '#menu' },
            { label: 'Truy xuất 4km', href: '#highlights' },
            { label: 'Gói Farm Dinner', href: '#pricing' },
            { label: 'Nông trại', href: '#gallery' },
            { label: 'Phiên chợ Xanh', href: '#news' },
          ],
          ctaLabel: 'Đặt bàn Nhà Vườn',
          ctaHref: '#booking',
          backgroundColor: '#F3EFE6',
          textColor: '#1D3729',
          accentColor: '#B47B2B',
        },
      },
      {
        type: 'BannerOrganic',
        props: {
          sectionId: 'hero',
          eyebrow: 'BẾP NÔNG TRẠI TÁI SINH • THU HOẠCH BÌNH MINH',
          titleLine1: 'Ươm Từ Đất Lành,',
          titleAccent: 'Trọn Vị Nguyên Bản.',
          subtitle:
            'Rau củ hữu cơ hái sớm cách bếp 4km, cá tầm suối lạnh và hương vị bếp củi ấm áp.',
          primaryCtaLabel: 'Đặt bàn nhà vườn',
          secondaryCtaLabel: 'Xem thực đơn mùa gặt',
          primaryCtaHref: '#booking',
          secondaryCtaHref: '#menu',
          ctaBehavior: 'anchor',
          featureImage:
            'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=85',
          provenanceBadge: 'Thu hoạch cách bếp 4km • 100% Nông trại Hữu cơ Chứng nhận',
          stat1Val: '05:30 AM',
          stat1Label: 'Hái rau đẫm sương sớm',
          stat2Val: '100%',
          stat2Label: 'Canh tác không hóa chất',
          stat3Val: '4.0 KM',
          stat3Label: 'Từ nông trại về thẳng bếp',
          backgroundColor: '#F3EFE6',
          textColor: '#1D3729',
          accentColor: '#D49A42',
          earthColor: '#8C583A',
        },
      },
      {
        type: 'AboutEditorialCards',
        props: {
          sectionId: 'about',
          eyebrow: 'TRIẾT LÝ TỪ HẠT GIỐNG TỚI BÀN ĂN',
          heading: 'Khi người Đầu bếp và người Nông dân cùng viết nên thực đơn mỗi sớm mai',
          intro:
            'Tại {{business.name}}, chúng tôi sở hữu khu vườn canh tác hữu cơ rộng 3,5 hecta ngay ngoại ô. Thực đơn không cố định quanh năm mà xoay chuyển tự nhiên theo những gì đất mẹ ban tặng tươi ngon nhất trong tuần.',
          heroImage:
            'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1600&q=80',
          values: [
            {
              title: 'Dưới 4 Giờ Từ Lúc Hái Tới Khi Lên Đĩa',
              desc: 'Cà chua heirloom, măng tây xanh, cải xoăn Kale và thảo mộc giữ trọn độ giòn ngọt cùng lượng vitamin tự nhiên cao nhất.',
            },
            {
              title: 'Đặc Sản Chăn Thả Tự Nhiên & Phô Mai Thủ Công',
              desc: 'Gà đồi ăn bắp thảo mộc, cá tầm nuôi nước suối đầu nguồn lạnh quanh năm và phô mai Ricotta làm mới từ sữa trang trại.',
            },
            {
              title: 'Tuần Hoàn Xanh & Lên Men Tự Nhiên Kombucha',
              desc: 'Không rác thải nhựa dùng một lần; vỏ trái cây và bã cà phê được ủ compost quay lại nuôi dưỡng khu vườn rau.',
            },
          ],
          ctaLabel: 'Xem món ngon mùa gặt tuần này',
          ctaHref: '#menu',
          backgroundColor: '#FAF8F3',
          textColor: '#1D3729',
          accentColor: '#2D5A3C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'MenuOrganic',
        props: {
          sectionId: 'menu',
          eyebrow: 'THỰC ĐƠN MÙA GẶT HÔM NAY · FARM-TO-TABLE',
          heading: 'Hương Vị Thuần Khiết Của Nông Trại & Bếp Lửa Hồng — {{business.name}}',
          subheading:
            'Mỗi món ăn đều ghi rõ thời điểm thu hoạch và nông trại thành viên cung ứng nguyên liệu trong ngày.',
          allFilterLabel: 'Tất cả mùa gặt',
          dishes: [
            {
              name: 'Salad 12 Loại Rau Mầm Sương Sớm & Phô Mai Ricotta Nhà Làm',
              tag: 'Thu hoạch sáng nay',
              farmNote: 'Hái lúc 05:30 AM · Vườn cách bếp 4km',
              price: '175.000đ',
              featured: true,
              desc: 'Cà chua cổ truyền đủ sắc, quả sung tươi, hạt óc chó rang và sốt giấm táo ủ mật ong hoa dã quỳ.',
              image:
                'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
            },
            {
              name: 'Gà Đồi Thảo Mộc Nướng Lò Đất & Mật Ong Hoa Cà Phê',
              tag: 'Hữu cơ',
              farmNote: 'Chăn thả tự nhiên · Củi nhãn khô',
              price: '365.000đ',
              featured: false,
              desc: 'Gà thả đồi da giòn óng mật ong rừng, dùng kèm khoai lang mật nướng than và lá hương thảo tươi.',
              image:
                'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Cá Tầm Suối Lạnh Áp Chảo Sốt Chanh Vàng & Thì Là Vườn',
              tag: 'Hữu cơ',
              farmNote: 'Đánh bắt trong ngày · Giàu dưỡng chất',
              price: '390.000đ',
              featured: false,
              desc: 'Thịt cá tầm săn ngọt tự nhiên, măng tây non hữu cơ nướng bơ lạt và sốt chanh vàng ủ muối.',
              image:
                'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Súp Nấm Rừng Thông & Kem Hạt Dẻ Rang Bơ Thực Vật',
              tag: 'Thuần chay',
              farmNote: '100% Thực vật · Ấm áp cao nguyên',
              price: '145.000đ',
              featured: false,
              desc: 'Hương nấm thông thơm nồng quyện vị bùi béo của hạt dẻ rang và dầu ô-liu ép lạnh.',
              image:
                'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Bánh Tart Dâu Tằm Rừng & Trà Kombucha Hoa Hồng Ủ Chum',
              tag: 'Thu hoạch sáng nay',
              farmNote: 'Lên men tự nhiên · Ít đường thô',
              price: '135.000đ',
              featured: true,
              desc: 'Vỏ bánh bơ hạt hạnh nhân giòn thơm, kem sữa chua trang trại thanh mát và ly Kombucha giàu lợi khuẩn.',
              image:
                'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
            },
          ],
          ctaLabel: 'Đặt bàn nhà vườn hữu cơ',
          ctaHref: '#booking',
          backgroundColor: '#F3EFE6',
          textColor: '#1D3729',
          accentColor: '#2D5A3C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'HighlightProcessSteps',
        props: {
          sectionId: 'highlights',
          eyebrow: 'MINH BẠCH NGUỒN GỐC NÔNG SẢN',
          heading: 'Chuẩn mực Farm-to-Table thật sự tại {{business.name}}',
          subtitle:
            'Mọi gia đình dẫn con nhỏ tới dùng bữa đều có thể ghé thăm luống rau và khu ủ men ngay bên hiên nhà hàng.',
          ourColumnTitle: 'Nông Trại Sinh Thái {{business.name}}',
          otherColumnTitle: 'Chuỗi nhà hàng đại trà',
          criteria: [
            {
              topic: 'Thời gian từ thu hoạch tới bàn ăn',
              ourStandard: 'Dưới 4 giờ — hái lúc 05:30 sáng cho ca phục vụ trưa và chiều cùng ngày',
              commonPractice: 'Qua nhiều khâu trung gian bảo quản kho lạnh từ 3 – 7 ngày',
            },
            {
              topic: 'Đất trồng & Phân bón',
              ourStandard: 'Đất hữu cơ tái sinh 100% không thuốc trừ sâu hóa học, tưới nước suối sạch',
              commonPractice: 'Rau thương phẩm canh tác đại trà khó kiểm soát dư lượng',
            },
            {
              topic: 'Gia vị & Nước uống đi kèm',
              ourStandard: 'Muối biển hầm niêu đất, mật ong rừng nguyên tổ & Kombucha lên men trái cây tươi',
              commonPractice: 'Sốt đóng chai công nghiệp và si-rô hương liệu tổng hợp',
            },
          ],
          sealBadge: 'CHỨNG NHẬN ORGANIC & TRUY XUẤT QR',
          sealTitle: 'Tặng kèm giỏ rau thơm nhỏ mới cắt cho bàn gia đình cuối tuần',
          sealText:
            'Mỗi cuối tuần, các bé đi cùng bố mẹ được trải nghiệm tự tay thu hoạch dâu tây & rau mầm tại khu nhà kính sinh thái.',
          sealMetric: 'Liên kết trực tiếp 12 hộ nông dân canh tác thuận tự nhiên',
          ctaLabel: 'Đặt bàn & Tham quan khu vườn',
          ctaHref: '#booking',
          backgroundColor: '#FAF8F3',
          textColor: '#1D3729',
          accentColor: '#2D5A3C',
          featuredCardBgColor: '#162B20',
        },
      },
      {
        type: 'PricingSetMenu3',
        props: {
          sectionId: 'pricing',
          heading: 'Thực Đơn Trải Nghiệm Nông Trại & Bàn Tiệc Gia Đình Xanh',
          subheading:
            'Thiết kế trọn gói từ món khai vị vườn sớm, món chính nướng củi đến trà thảo mộc ấm.',
          tiers: [
            {
              name: 'Harvest Lunch Set',
              price: '340.000đ',
              unit: '/ khách',
              items:
                'Súp nấm rừng hạt dẻ | Salad 12 loại rau mầm Ricotta | Cá tầm suối áp chảo hoặc Gà đồi nướng mật ong | Trà Kombucha hoa cúc',
              featured: false,
            },
            {
              name: 'Mâm Sum Vầy Nhà Vườn (4 Khách)',
              price: '1.450.000đ',
              unit: '/ bàn 4 khách',
              items:
                'Bánh mì lúa mạch bơ thảo mộc & Salad vườn | Nguyên con Gà đồi nướng lò đất + Cá tầm suối sốt chanh | Củ quả nướng củi | Ấm trà Ô Long & Bánh Tart dâu tằm',
              featured: true,
            },
            {
              name: 'Farm Tour & Sunset Harvest Dinner',
              price: '790.000đ',
              unit: '/ khách (Từ 4 khách)',
              items:
                '30 phút dạo vườn hái rau cùng kỹ sư nông nghiệp | Thực đơn 6 món Farm-to-Table theo mùa | 02 Ly vang hữu cơ Biodynamic bên bếp lửa ngoài trời',
              featured: false,
            },
          ],
          backgroundColor: '#F3EFE6',
          textColor: '#1D3729',
          accentColor: '#B47B2B',
          cardBgColor: '#FFFFFF',
          featuredCardBgColor: '#162B20',
        },
      },
      {
        type: 'GalleryLightboxGrid',
        props: {
          sectionId: 'gallery',
          eyebrow: 'NHẬT KÝ KHU VƯỜN & BÀN ĂN GỖ MỘC',
          heading: 'Hơi thở thiên nhiên trong từng góc nhỏ tại {{business.name}}',
          subtitle: 'Chạm vào từng khung hình để ngắm khu vườn hữu cơ, nhà gỗ thông và những đĩa thức ăn rực rỡ sắc màu tự nhiên.',
          photos: [
            {
              title: 'Luống rau hữu cơ đẫm sương sớm lúc bình minh',
              category: 'Nông trại 4km',
              aspect: 'tall',
              image:
                'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Rổ rau củ giống cổ truyền vừa thu hoạch đưa thẳng vào bếp',
              category: 'Món mùa gặt',
              aspect: 'normal',
              image:
                'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Bàn ăn gỗ sồi mộc bên khung cửa kính nhìn ra vườn cây xanh mát',
              category: 'Không gian',
              aspect: 'tall',
              image:
                'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Cá tầm suối áp chảo thảo mộc tươi vừa cắt ngoài hiên',
              category: 'Món mùa gặt',
              aspect: 'normal',
              image:
                'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Góc rang cà phê Arabica Cầu Đất & kệ chum ủ Kombucha trái cây',
              category: 'Không gian',
              aspect: 'normal',
              image:
                'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Bàn tiệc tối ấm áp ánh nến sáp ong tự nhiên cho gia đình',
              category: 'Không gian',
              aspect: 'tall',
              image:
                'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
            },
          ],
          backgroundColor: '#FAF8F3',
          textColor: '#1D3729',
          accentColor: '#2D5A3C',
        },
      },
      {
        type: 'TrustSplitFaqGuarantee',
        props: {
          sectionId: 'reviews',
          eyebrow: 'BẢO CHỨNG NÔNG SẢN SẠCH & BỀN VỮNG',
          heading: 'Cam kết minh bạch từ nông trại tới bàn ăn tại {{business.name}}',
          certCode: 'CHỨNG NHẬN CANH TÁC HỮU CƠ & BẾP XANH KHÔNG HÓA CHẤT',
          certTitle: 'Kiểm định mẫu đất, nước tưới và độ tươi nguyên liệu định kỳ hàng tuần',
          certDesc:
            'Chúng tôi công khai nhật ký gieo trồng và danh sách nông trại đối tác ngay trên bảng gỗ đầu sảnh để thực khách hoàn toàn yên tâm khi dùng bữa cùng trẻ nhỏ và ông bà.',
          managerHotlineLabel: 'Liên hệ Quản lý Nông trại & Đặt tiệc',
          managerHotline: '{{business.phone}}',
          partnersRibbon:
            'Vườn Hữu Cơ Cầu Đất | Trại Cá Tầm Suối Lạnh | Mật Ong Rừng Nguyên Tổ | Phô Mai Trang Trại Thủ Công',
          backgroundColor: '#F3EFE6',
          textColor: '#1D3729',
          accentColor: '#2D5A3C',
          featuredCardBgColor: '#162B20',
        },
      },
      {
        type: 'BookingTableForm',
        props: {
          sectionId: 'booking',
          heading: 'Đặt Bàn Giữa Khu Vườn Xanh {{business.name}}',
          subheading:
            'Ghi chú nếu gia đình bạn muốn đăng ký cho bé tham quan vườn rau 30 phút trước bữa trưa cuối tuần (hoàn toàn miễn phí) — hoặc gọi {{business.phone}}.',
          submitLabel: 'Xác Nhận Giữ Bàn Nhà Vườn',
          backgroundColor: '#FAF8F3',
          textColor: '#1D3729',
          accentColor: '#2D5A3C',
        },
      },
      {
        type: 'NewsEvents3',
        props: {
          sectionId: 'news',
          eyebrow: 'LỊCH HOẠT ĐỘNG NÔNG TRẠI & MÙA GẶT',
          heading: 'Phiên Chợ Nông Sản Sạch & Workshop Cuối Tuần Tại {{business.name}}',
          subheading:
            'Kết nối gần hơn với thiên nhiên qua những buổi sáng thu hoạch rau và thưởng thức ẩm thực mùa mới.',
          posts: [
            {
              category: 'Phiên Chợ Xanh',
              date: 'Sáng Thứ Bảy & Chủ Nhật · 07:30 – 11:00',
              venue: 'Sân cỏ trước Nhà kính',
              title: 'Phiên Chợ Nông Sản Hữu Cơ Cuối Tuần — Rau Tươi, Mật Ong & Bánh Lúa Mạch',
              excerpt:
                'Mua trực tiếp các loại rau củ vừa hái, trứng gà đồi, mứt dâu tằm nấu thủ công và bánh mì men tự nhiên từ các nông trại địa phương.',
              perk: 'Tặng túi vải Canvas sinh thái cho thực khách dùng bữa trưa tại nhà hàng',
              details:
                'Hoạt động hoàn toàn miễn phí vé vào cổng, có quầy cà phê Arabica rang củi phục vụ sáng sớm.',
              img: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=800&q=80',
            },
            {
              category: 'Workshop Gia Đình',
              date: 'Chiều Thứ Bảy · 15:00 – 17:00',
              venue: 'Khu Vườn Thảo Mộc',
              title: 'Bé Làm Nông Dân Nhí: Tự Tay Trồng Cây Thảo Mộc & Làm Bánh Phô Mai Tươi',
              excerpt:
                'Trải nghiệm gắn kết gia đình đầy ý nghĩa giúp trẻ hiểu và trân trọng hành trình tạo nên bữa ăn lành mạnh.',
              perk: 'Miễn phí cho các bé khi gia đình đặt Mâm Sum Vầy Nhà Vườn tối Thứ Bảy',
              details: 'Mỗi bé được mang chậu cây hương thảo/bạc hà tự trồng có gắn bảng tên riêng về nhà.',
              img: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
            },
            {
              category: 'Bàn Tiệc Mùa Gặt',
              date: 'Đêm Trăng Rằm Hàng Tháng · 18:30',
              venue: 'Bàn Dài Gỗ Thông Ngoài Trời',
              title: 'Harvest Long-Table Dinner — Đêm Tiệc Bàn Dài Dưới Ánh Đèn Vườn & Rượu Vang Tự Nhiên',
              excerpt:
                'Thưởng thức thực đơn 6 món đặc biệt chỉ phục vụ duy nhất một đêm mỗi tháng cùng câu chuyện của người trồng trọt.',
              perk: 'Giới hạn 24 ghế · Ưu đãi 15% cho khách đặt chỗ sớm trước 5 ngày',
              details: 'Bao gồm hòa tấu Guitar Acoustic mộc mạc bên bếp lửa củi ấm áp.',
              img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
            },
          ],
          ctaLabel: 'Đăng ký tham dự',
          ctaHref: '#booking',
          backgroundColor: '#F3EFE6',
          textColor: '#1D3729',
          accentColor: '#B47B2B',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'FooterNewsletter',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          tagline:
            'Regenerative Farm-to-Table Kitchen — Tôn vinh đất lành, nông sản thu hoạch sớm mai và bữa ăn nuôi dưỡng sự sống.',
          newsletterTitle: 'Nhận Thông Báo Mùa Nông Sản Mới & Quà Tặng Từ Khu Vườn',
          newsletterDesc:
            'Đăng ký email để biết tuần này khu vườn {{business.name}} vào mùa trái ngọt nào và nhận voucher giảm 15% bữa tối nhà vườn.',
          buttonLabel: 'Kết Nối Khu Vườn',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          copyright: '© 2026 {{business.name}} Farm-to-Table Botanical Kitchen. Bảo lưu mọi quyền.',
          backgroundColor: '#13241B',
          accentColor: '#D49A42',
          textColor: '#EAE5D9',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 12 · ROOFTOP SKY LOUNGE, TAPAS & MIXOLOGY BAR (Tông Midnight Indigo & Champagne Amber)
  // =========================================================================
  {
    id: 'preset_rooftop_sky_lounge',
    name: 'Mẫu 12 · Rooftop Sky Lounge, Tapas & Mixology Bar',
    shortTitle: 'Rooftop Sky Lounge & Mixology',
    category: 'Rooftop & Cocktail · 11 Khối',
    description:
      'Penthouse tầng 38 kính mờ sang trọng cho Mixology, Tapas & Vinyl.',
    themeMode: 'dark',
    rootBg: '#090B14',
    thumbnail:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#E2A856',
      secondaryColor: '#090B14',
      fontFamily: 'Georgia',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavFloatingPill',
        props: {
          brandName: '{{business.name}}',
          tagline: 'PENTHOUSE 38 • SKY MIXOLOGY & TAPAS SALON',
          leftMenu: [
            { label: 'Tầm nhìn 360°', href: '#about' },
            { label: 'Mixology & Tapas', href: '#menu' },
            { label: 'Không gian', href: '#highlights' },
          ],
          rightMenu: [
            { label: 'Sofa & Private Party', href: '#pricing' },
            { label: 'Kiến trúc đêm', href: '#gallery' },
            { label: 'Lịch DJ & Jazz', href: '#news' },
          ],
          ctaLabel: 'Giữ Sofa Skyline',
          ctaHref: '#booking',
          wrapperBg: '#090B14',
          pillBg: '#131728',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
        },
      },
      {
        type: 'BannerRooftopLounge',
        props: {
          sectionId: 'hero',
          verticalRailText: 'PENTHOUSE 38 • MIXOLOGY & RARE VINTAGES',
          eyebrow: 'PENTHOUSE TẦNG 38 • MIXOLOGY & TAPAS',
          titleLine1: 'Đêm Giả Kim',
          titleAccent: 'Trên Đỉnh Chân Trời',
          titleLine3: 'Thành Phố.',
          subtitle:
            'Ngắm trọn chân trời tầng 38 cùng Cocktail thảo mộc chưng cất, Tapas & nhạc Vinyl.',
          primaryCtaLabel: 'Giữ chỗ Rooftop',
          secondaryCtaLabel: 'Xem thực đơn Cocktail',
          primaryCtaHref: '#booking',
          secondaryCtaHref: '#menu',
          ctaBehavior: 'anchor',
          featureImage:
            'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85',
          backdropImage:
            'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=1600&q=85',
          drinkBadge: 'SIGNATURE POUR • NO. 08',
          drinkTitle: 'Smoked Saffron & Blood Orange Negroni',
          drinkNotes: '24% ABV • Đá Pha Lê Khắc Tay • Khói Gỗ Tuyết Tùng',
          openHoursText: 'Mỗi đêm • 17:00 – 02:00 Khuya',
          musicLineupText: 'Tối nay • Analog Vinyl & Nu-Jazz Set • 21:00',
          loungeFloorText: 'Sân Thượng Tầng 38 • Thang Máy Riêng Sảnh VIP',
          backgroundColor: '#090B14',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
        },
      },
      {
        type: 'AboutFullBleedStory',
        props: {
          sectionId: 'about',
          eyebrow: 'NGHỆ THUẬT PHA CHẾ ĐƯƠNG ĐẠI GIỮA TẦNG MÂY',
          heading: 'Khi hoàng hôn tắt, thế giới hương khói, pha lê & Hi-Fi thức giấc',
          quote:
            'Tại tầng 38 của {{business.name}}, mỗi ly Cocktail là một tác phẩm giả kim kết hợp thảo mộc bản địa chưng cất chân không Rotary Evaporator cùng kỹ thuật chạm khắc đá nguyên khối tinh khiết không bọt khí.',
          founderName: 'Head Mixologist Julian Trần',
          founderRole: 'Quán quân Cocktail Đông Nam Á & Giám đốc Sáng tạo Đồ uống',
          backgroundImage:
            'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=1800&q=80',
          primaryCtaLabel: 'Khám phá bộ sưu tập Signature Pour',
          primaryCtaHref: '#menu',
          secondaryCtaLabel: 'Tư vấn Private Cocktail Party',
          secondaryCtaHref: '#pricing',
          stats: [
            { value: 'Tầng 38', label: 'Tầm Nhìn Panorama 360°' },
            { value: '32 Công Thức', label: 'Bespoke Cocktail & Rare Spirits' },
            { value: '02:00 AM', label: 'Vinyl Lounge & Late-Night Tapas' },
          ],
          backgroundColor: '#090B14',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
        },
      },
      {
        type: 'MenuRooftopLounge',
        props: {
          sectionId: 'menu',
          eyebrow: 'SIGNATURE MIXOLOGY & IBERIAN SKY TAPAS',
          heading: 'Bản Đồ Hương Vị Cocktail Thủ Công & Tapas Đêm Tại {{business.name}}',
          subheading:
            'Mỗi ly Cocktail và đĩa Tapas đi kèm thanh biểu thị sắc thái hương vị giúp quý khách chọn đúng gu thưởng thức trên tầng 38.',
          items: [
            {
              name: 'Smoked Saffron & Blood Orange Negroni',
              category: 'Signature Cocktail',
              price: '290.000đ',
              flavorLabel: 'Khói tuyết tùng & Đắng ngọt sâu',
              flavorScore: 88,
              featured: true,
              desc: 'Phục vụ trong lồng kính ngập khói gỗ tuyết tùng thơm trầm ấm, đánh thức khứu giác đầy quyến rũ.',
              image:
                'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
            },
            {
              name: 'Clarified Yuzu & Shan Tuyết Tea Gimlet',
              category: 'Signature Cocktail',
              price: '275.000đ',
              flavorLabel: 'Chua thanh Yuzu & Mượt như nhung',
              flavorScore: 75,
              featured: true,
              desc: 'Lọc trong suốt qua kỹ thuật Milk-Clarification kết hợp trà cổ thụ và trái Yuzu Nhật thanh tao.',
              image:
                'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80',
            },
            {
              name: 'Khay Đùi Heo Muối Jamón Ibérico 48 Tháng & Caviar',
              category: 'Skyline Tapas',
              price: '680.000đ',
              flavorLabel: 'Đậm vị hạt sồi & Béo ngậy Umami',
              flavorScore: 94,
              featured: true,
              desc: 'Lát thịt Jamón Ibérico vân mỡ béo bùi tan trên đầu lưỡi, kèm ô-liu Manzanilla và phô mai Manchego.',
              image:
                'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1000&q=80',
            },
            {
              name: 'Thăn Bò Wagyu Tataki Khò Lửa & Sốt Ponzu Truffle',
              category: 'Late-Night Tapas',
              price: '540.000đ',
              flavorLabel: 'Thơm xém lửa & Đậm đà Truffle',
              flavorScore: 86,
              featured: false,
              desc: 'Bên ngoài xém lửa thơm nồng, bên trong đỏ hồng mềm mọng chấm sốt Ponzu nấm Truffle đen.',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
            },
            {
              name: 'Dom Pérignon Vintage Brut (Phục vụ theo Ly)',
              category: 'Champagne & Wine',
              price: '790.000đ',
              flavorLabel: 'Thanh khoáng & Sủi tăm mịn',
              flavorScore: 70,
              featured: false,
              desc: 'Ướp chuẩn hầm 8°C bung tỏa nốt hương bánh Brioche nướng bơ và hạnh nhân trắng.',
              image:
                'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
            },
            {
              name: 'Yuzu Blossom Fizz Không Cồn Thanh Khiết',
              category: 'Zero-Proof Mocktail',
              price: '195.000đ',
              flavorLabel: 'Ngọt dịu & Sảng khoái hương hoa',
              flavorScore: 64,
              featured: false,
              desc: 'Dành cho thực khách không dùng cồn nhưng vẫn muốn tận hưởng trọn vẹn nghệ thuật Mixology đêm.',
              image:
                'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
            },
          ],
          ctaLabel: 'Giữ bàn thưởng thức tối nay',
          ctaHref: '#booking',
          backgroundColor: '#090B14',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
          cardBgColor: '#121626',
        },
      },
      {
        type: 'HighlightBentoGrid',
        props: {
          sectionId: 'highlights',
          eyebrow: 'BỐN DẤU ẤN TRÊN ĐỈNH SKYLINE',
          heading: 'Trải nghiệm đêm tiệc đa giác quan chỉ có tại tầng 38 {{business.name}}',
          subtitle:
            'Từ ghế Sofa sát vách kính không điểm mù lúc hoàng hôn đến phòng nghe nhạc Vinyl Hi-Fi tinh tuyển.',
          backgroundColor: '#090B14',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
        },
      },
      {
        type: 'PricingPrivateEvent',
        props: {
          sectionId: 'pricing',
          eyebrow: 'GÓI BÀN SOFA VIP & BAO TRỌN SÂN THƯỢNG',
          heading: 'Tiệc kỷ niệm, sinh nhật thượng lưu & sự kiện riêng trên tầng 38',
          subtitle:
            'Tất cả gói đặt trước đều có lối đi thang máy VIP riêng không cần chờ đợi tại sảnh tầng trệt.',
          packages: [
            {
              name: 'Sunset Balcony Table (2–4 Khách)',
              badge: 'Ngắm Hoàng Hôn 17:30',
              price: '1.590.000đ',
              unit: '/ gói trọn bàn',
              capacity: 'Bàn đôi hoặc nhóm 4 sát lan can kính hướng Tây',
              includes:
                '04 Ly Signature Cocktail tự chọn | 01 Khay Tapas Địa Trung Hải & Bánh Focaccia nóng | Setup nến pha lê & hoa tươi cho dịp hẹn hò kỷ niệm',
            },
            {
              name: 'Skyline VIP Sofa & Champagne (6–10 Khách)',
              badge: 'Vị Trí Đẹp Nhất Đêm',
              price: '4.800.000đ',
              unit: '/ khu Sofa trung tâm',
              capacity: 'Sofa vòng cung trực diện DJ Booth & Skyline',
              includes:
                '01 Chai Champagne Pháp ướp lạnh pháo sáng hoặc Single Malt 12Y | Khay Jamón Ibérico + Wagyu Tataki + Hàu Pháp | Quản gia phục vụ riêng suốt buổi tối',
            },
            {
              name: 'Private Penthouse Exclusive Gala (40–120 Khách)',
              badge: 'Sự Kiện Thương Hiệu & Countdown',
              price: 'Từ 850.000đ',
              unit: '/ khách',
              capacity: 'Bao trọn phân khu Sân thượng hoặc Toàn bộ Tầng 38',
              includes:
                'Tiệc Canapé & Free-flow Signature Cocktails 3 giờ | Hệ thống âm thanh DJ, ánh sáng trình chiếu Logo thương hiệu | Xuất hóa đơn VAT doanh nghiệp',
            },
          ],
          ctaLabel: 'Liên hệ Concierge giữ vị trí VIP',
          ctaHref: '#booking',
          backgroundColor: '#101423',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
          cardBgColor: '#171C30',
        },
      },
      {
        type: 'GalleryFilmstrip',
        props: {
          sectionId: 'gallery',
          heading: 'Kiến Trúc Kính Ánh Xạ, Đá Cẩm Thạch Xuyên Sáng & Biển Đèn Thành Phố',
          frames: [
            {
              url: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=800&q=80',
              cap: 'Ban công kính không viền tầng 38 ôm trọn hoàng hôn & ánh đèn đêm',
            },
            {
              url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
              cap: 'Quầy Mixology đá Onyx xuyên sáng — nơi Bartender pha chế theo tâm trạng riêng',
            },
            {
              url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
              cap: 'Phòng kính Cigar & Rare Vintage Cellar cách âm riêng tư tiếp đãi đối tác',
            },
          ],
          backgroundColor: '#090B14',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
          cardBorderColor: 'rgba(226, 168, 86, 0.35)',
        },
      },
      {
        type: 'TrustReviewSummary',
        props: {
          sectionId: 'reviews',
          eyebrow: 'ĐIỂM ĐẾN VỀ ĐÊM ĐƯỢC YÊU THÍCH NHẤT',
          heading: '4.9★ Từ Hơn 2.450+ Thực Khách Sành Cocktail & Du Khách Quốc Tế',
          overallScore: '4.9',
          totalReviewsText: 'Dựa trên 2.480+ đánh giá xác thực trên Google Maps, TripAdvisor & Nightlife Guide',
          highlightBadge: 'Top Rooftop Cocktail & Skyline View đáng trải nghiệm nhất năm',
          reviews: [
            {
              author: 'Anh Marcus Lê · Kiến trúc sư',
              platform: 'Google Maps · 5.0★',
              dishOrdered: 'Smoked Saffron Negroni & Sofa Ban Công',
              comment:
                'View tầng 38 lúc 18:00 khi thành phố vừa lên đèn đẹp ngoạn mục. Bartender hỏi rất kỹ gu vị chua – khói của mình để pha riêng một ly ngoài menu cực kỳ tinh tế.',
            },
            {
              author: 'Chị Hạ Vi · Giám đốc Marketing',
              platform: 'TripAdvisor · 5.0★',
              dishOrdered: 'Tiệc sinh nhật VIP Sofa 10 khách',
              comment:
                'Nhạc Vinyl Nu-Jazz sang và vừa đủ độ chill để cả nhóm vẫn trò chuyện thoải mái chứ không bị ồn chói tai. Khay đùi heo muối Iberico và Wagyu Tataki ngon chuẩn Fine Dining!',
            },
            {
              author: 'Daniel & Sophie · Du khách Paris',
              platform: 'TripAdvisor · 5.0★',
              dishOrdered: 'Clarified Shan Tea Gimlet & Sunset Tapas',
              comment:
                'Một trong những quầy Cocktail ấn tượng nhất chuyến đi châu Á của chúng tôi. Cách họ đưa trà cổ thụ Việt Nam vào ly Gimlet trong suốt thật sự đẳng cấp.',
            },
          ],
          backgroundColor: '#101423',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
          cardBgColor: '#171C30',
          featuredCardBgColor: '#1B2038',
        },
      },
      {
        type: 'BookingConciergeSplit',
        props: {
          sectionId: 'booking',
          eyebrow: 'GIỮ BÀN BAN CÔNG HOÀNG HÔN & SOFA ĐÊM NHẠC',
          heading: 'Chọn khung giờ & vị trí ngắm cảnh đẹp nhất trên tầng 38 {{business.name}}',
          subtitle:
            'Dãy bàn sát lan can kính lúc hoàng hôn (17:30 – 19:00) và Sofa trực diện Vinyl DJ sau 21:00 thường kín chỗ sớm — hãy khóa vị trí của bạn ngay.',
          seatingZones:
            'Ban Công Kính Panorama 360° | Quầy Mixology Trực Diện Bartender | Sofa VIP Skyline Lounge | Phòng Kính Private Wine & Cigar',
          conciergePerk:
            'Lối đi thang máy tốc độ cao riêng tại sảnh VIP · Tặng Welcome Shot thảo mộc & pháo sáng bàn sinh nhật',
          hotline: '{{business.phone}}',
          submitLabel: 'Xác nhận giữ vị trí Rooftop',
          backgroundColor: '#090B14',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
          cardBgColor: '#131728',
        },
      },
      {
        type: 'NewsEventSchedule',
        props: {
          sectionId: 'news',
          eyebrow: 'LỊCH GUEST SHIFT BARTENDER & ĐÊM NHẠC TẦNG 38',
          heading: 'Nhịp Đêm Rực Rỡ Hàng Tuần Tại {{business.name}}',
          subheading:
            'Không thu phụ phí vé vào cửa cho thực khách có mã đặt bàn trước qua Website hoặc Hotline {{business.phone}}.',
          events: [
            {
              day: '20',
              month: 'TH12',
              weekday: 'THỨ SÁU',
              time: '20:30 – 00:30',
              tag: 'Asia Top 50 Guest Shift',
              venue: 'Quầy Chính Onyx Mixology Bar',
              host: 'Guest Mixologist từ Tokyo & Bangkok',
              seatStatus: 'Chỉ còn 05 ghế quầy bar',
              title: 'Đêm Giao Lưu Pha Chế: 04 Công Thức Cocktail Giới Hạn Duy Nhất Một Đêm',
              desc: 'Thưởng thức bộ sưu tập Cocktail sáng tạo độc quyền kết hợp rượu chưng cất thủ công Nhật Bản và thảo mộc nhiệt đới.',
              perk: 'Ưu tiên giữ ghế trực diện quầy pha chế cho khách đặt trước 19:00',
              image:
                'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=500&q=80',
            },
            {
              day: '21',
              month: 'TH12',
              weekday: 'THỨ BẢY',
              time: '17:30 – 23:30',
              tag: 'Sunset Saxophone & Vinyl',
              venue: 'Ban Công Sân Thượng Panorama',
              host: 'Live Saxophonist & Analog Vinyl Selector',
              seatStatus: 'Còn 04 bàn ban công',
              title: 'Golden Hour Trên Tầng 38: Hòa Tấu Saxophone Hoàng Hôn & Champagne Ướp Lạnh',
              desc: 'Đón khoảnh khắc mặt trời lặn nhuộm vàng toàn thành phố cùng ưu đãi đặc biệt cho dòng Champagne & Sparkling Wine.',
              perk: 'Mua 1 Tặng 1 Sunset Aperitivo Cocktail từ 17:00 – 19:00',
              image:
                'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=500&q=80',
            },
          ],
          ctaLabel: 'Giữ Bàn Đêm Sự Kiện',
          ctaHref: '#booking',
          backgroundColor: '#101423',
          textColor: '#F3F0FA',
          accentColor: '#E2A856',
          cardBgColor: '#171C30',
        },
      },
      {
        type: 'FooterLuxuryCentered',
        props: {
          sectionId: 'footer',
          ctaEyebrow: 'SKYLINE RESERVATIONS & VIP CONCIERGE',
          ctaHeading: 'Hẹn Gặp Bạn Trên Tầng 38 Đầy Mê Hoặc Của {{business.name}} Tối Nay',
          ctaButtonLabel: 'Giữ Chỗ Rooftop Ngay',
          ctaButtonHref: '#booking',
          brandName: '{{business.name}}',
          brandTagline: 'PENTHOUSE 38 • BESPOKE MIXOLOGY • SKYLINE TAPAS & VINYL',
          address: 'Tầng 38 Penthouse — {{business.address}}',
          openHours: 'Đón khách mỗi tối: 17:00 – 02:00 (Dress code: Smart Casual / Chic)',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          copyright: '© 2026 {{business.name}} Rooftop Sky Lounge & Mixology Bar. Bảo lưu mọi quyền.',
          backgroundColor: '#05070D',
          textColor: '#E6E2F2',
          accentColor: '#E2A856',
        },
      },
    ],
  },
];
