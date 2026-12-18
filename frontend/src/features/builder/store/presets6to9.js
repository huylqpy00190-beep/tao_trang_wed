/**
 * Mẫu 06 → 09: 4 Template Nhà Hàng Mới Hoàn Toàn Khác Biệt
 * Tái sử dụng 100% hệ thống 55 khối sẵn có trong COMPONENT_REGISTRY (không thêm khối mới),
 * tạo 4 concept F&B chủ lực với tổ hợp khối, bảng màu, nhịp nền và nội dung ẩm thực riêng biệt.
 */

export const RESTAURANT_PRESETS_6_TO_9 = [
  // =========================================================================
  // MẪU 06 · NHẬT BẢN SUSHI OMAKASE & YAKITORI ZEN (Tông Tối Than Tre & Đỏ Son Vermilion)
  // =========================================================================
  {
    id: 'preset_japanese_omakase',
    name: 'Mẫu 06 · Nhật Bản Sushi Omakase & Sake Bar',
    shortTitle: 'Nhật Bản Sushi Omakase & Sake',
    category: 'Omakase Nhật · 11 Khối',
    description:
      'Phong cách Wabi-Sabi tối giản tĩnh tại với nền đen than tre luân phiên xám đá Kyoto và sắc đỏ son Vermilion Nhật Bản — dành cho quầy Hinoki Sushi Omakase, Kaiseki & Sake Bar.',
    themeMode: 'dark',
    rootBg: '#0C0D10',
    thumbnail:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#DC2626',
      secondaryColor: '#0C0D10',
      fontFamily: 'Georgia',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavFloatingPill',
        props: {
          brandName: '{{business.name}}',
          tagline: 'EDOMAE OMAKASE & SAKE LOUNGE',
          leftMenu: [
            { label: 'Triết lý Shun', href: '#about' },
            { label: 'Tuyệt phẩm Nigiri', href: '#menu' },
            { label: 'Itamae', href: '#highlights' },
          ],
          rightMenu: [
            { label: 'Set Omakase', href: '#pricing' },
            { label: 'Quầy Hinoki', href: '#gallery' },
            { label: 'Sự kiện Sake', href: '#news' },
          ],
          ctaLabel: 'Đặt ghế Hinoki',
          ctaHref: '#booking',
          wrapperBg: '#0C0D10',
          pillBg: '#161922',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
        },
      },
      {
        type: 'HeroEditorialArch',
        props: {
          sectionId: 'hero',
          slides: [
            {
              tag: 'CHƯƠNG 01 · HẢI SẢN CHỢ CÁ TOYOSU TOKYO',
              title: 'Tinh hoa Sushi Edomae bay thẳng từ Tokyo tới quầy gỗ Hinoki {{business.name}}',
              subtitle:
                'Cá ngừ vây xanh Honmaguro, nhím biển Bafun Uni Hokkaido và sò điệp sống được ủ chín Jukusei chuẩn xác trước khi nắm trực tiếp trên tay thực khách.',
              dishName: 'Otoro Aburi & Nhím Biển Hokkaido Bafun Uni',
              dishPrice: '690.000đ',
              image:
                'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1400&q=80',
            },
            {
              tag: 'CHƯƠNG 02 · QUẦY GỖ BÁCH HINOKI 14 GHẾ',
              title: 'Đối thoại tĩnh lặng giữa lưỡi dao Yanagiba và nghệ thuật cơm giấm đỏ Akazu',
              subtitle:
                'Hạt gạo Koshihikari Niigata trộn giấm đỏ ủ bã rượu Sake 3 năm giữ ấm ở 37°C hòa quyện hoàn hảo cùng lát cá tươi mát.',
              dishName: 'Set Nigiri Tuyển Chọn 10 Khoảnh Khắc Theo Mùa',
              dishPrice: '1.590.000đ',
              image:
                'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1400&q=80',
            },
            {
              tag: 'CHƯƠNG 03 · YAKITORI THAN TRẮNG & SAKE QUÝ',
              title: 'Hơn 45 dòng Sake Junmai Daiginjo & Phòng Tatami riêng tư chuẩn Kyoto',
              subtitle:
                'Khép lại buổi tối bằng bò Wagyu A5 Miyazaki nướng đá núi lửa và chén Sake ướp lạnh trong ly thủy tinh Edo Kiriko.',
              dishName: 'Wagyu A5 Miyazaki Nướng Than Binchotan & Sake Pairing',
              dishPrice: '1.250.000đ',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80',
            },
          ],
          primaryLabel: 'Giữ ghế Quầy Hinoki',
          primaryHref: '#booking',
          secondaryLabel: 'Xem thực đơn Omakase',
          secondaryHref: '#pricing',
          backgroundColor: '#13151C',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
        },
      },
      {
        type: 'AboutSplitStory',
        props: {
          sectionId: 'about',
          eyebrow: 'TRIẾT LÝ SHUN (旬) & WABI-SABI',
          heading: 'Thuận theo bốn mùa Nhật Bản — Chỉ phục vụ nguyên liệu ở độ rực rỡ nhất',
          paragraph1:
            'Trong văn hóa ẩm thực Nhật Bản, “Omakase” có nghĩa là “Xin gửi trọn niềm tin cho Đầu bếp”. Tại {{business.name}}, thực đơn thay đổi mỗi tuần dựa trên ba chuyến bay vận chuyển hải sản tươi lạnh trực tiếp từ Toyosu (Tokyo) và Sapporo (Hokkaido).',
          paragraph2:
            'Quầy bar chính được chế tác nguyên khối từ gỗ bách Hinoki 200 năm tuổi tỏa hương thơm dịu thanh tịnh, nơi chỉ đón tối đa 14 thực khách mỗi ca để Itamae chăm chút từng miếng Nigiri trong vòng 3 giây vàng.',
          imageUrl:
            'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
          badgeValue: '03 Chuyến/Tuần',
          badgeLabel: 'Bay thẳng từ Toyosu',
          facts: [
            { text: 'Cơm Shari nấu bằng nước khoáng mềm Phú Sĩ & giấm đỏ Akazu ủ 3 năm' },
            { text: 'Củ Wasabi tươi vùng Shizuoka mài trực tiếp trên bàn mài da cá nhám' },
            { text: '04 Phòng Tatami khép kín nhìn ra vườn sỏi Zen yên tĩnh cho tiệc tiếp khách' },
          ],
          ctaLabel: 'Đặt lịch trải nghiệm Omakase',
          ctaHref: '#booking',
          founderName: 'Itamae Kenji Sato',
          founderRole: 'Head Sushi Master — 22 năm kinh nghiệm tại Ginza',
          backgroundColor: '#0C0D10',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
          cardBgColor: '#161922',
        },
      },
      {
        type: 'MenuChefSpotlight',
        props: {
          sectionId: 'menu',
          eyebrow: 'BỐN TUYỆT PHẨM TRÊN QUẦY HINOKI',
          heading: 'Chạm để chiêm ngưỡng 4 món Omakase biểu tượng tại {{business.name}}',
          subtitle:
            'Từng lát cắt chuẩn xác tới từng milimet đi kèm gợi ý Sake Sommelier (Kikisake-shi).',
          signatures: [
            {
              name: 'Honmaguro Otoro Nigiri — Bụng Cá Ngừ Vây Xanh Ủ Lạnh',
              tag: 'Tuyệt phẩm #1',
              origin: 'Vùng biển Oma Aomori · Ủ Jukusei 7 ngày',
              price: '420.000đ / 2貫',
              pairing: 'Dùng kèm Sake Dassai Beyond hoặc Kubota Manju',
              desc: 'Phần bụng béo mịn như tuyết đầu mùa của cá ngừ vây xanh tự nhiên, khứa nhẹ 18 đường dao li ti để tan ngay khi chạm đầu lưỡi.',
              image:
                'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80',
            },
            {
              name: 'Bafun Uni & Ikura Don — Nhím Biển Đỏ Hokkaido & Trứng Cá Hồi',
              tag: 'Hương vị Bắc Hải Đạo',
              origin: 'Đảo Rishiri Hokkaido · Đấu giá sáng sớm',
              price: '780.000đ',
              pairing: 'Dùng kèm Sake Hakkaisan Junmai Daiginjo',
              desc: 'Vị ngọt kem béo ngậy đặc trưng của nhím biển ăn tảo bẹ Kombu hòa cùng trứng cá hồi ướp rượu Mirin nổ giòn tươi mát.',
              image:
                'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
            },
            {
              name: 'Wagyu A5 Miyazaki Sumibiyaki — Bò Nhật Nướng Than Trắng',
              tag: 'Món nóng Kaiseki',
              origin: 'Bò đen Nhật Bản BMS 11 · Muối tuyết Okinawa',
              price: '1.150.000đ',
              pairing: 'Dùng kèm Whisky Yamazaki 12 Years Highball',
              desc: 'Áp nhanh trên than trắng Kishu Binchotan tạo lớp vỏ thơm khói thanh khiết, chấm cùng muối biển đảo Okinawa và Wasabi tươi.',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
            },
            {
              name: 'Awabi Sakamushi — Bào Ngư Đen Hấp Rượu Sake 6 Giờ',
              tag: 'Kỹ nghệ truyền thống',
              origin: 'Bào ngư Chiba · Sốt gan bào ngư Kimo-dare',
              price: '890.000đ',
              pairing: 'Dùng kèm Sake ấm Atsukan 45°C',
              desc: 'Hấp chậm cùng rượu Sake nguyên chất và tảo bẹ suốt 6 giờ giúp thịt bào ngư mềm dẻo, chấm sốt gan bào ngư béo đậm rồi trộn cơm Shari.',
              image:
                'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=1200&q=80',
            },
          ],
          ctaLabel: 'Giữ ghế thưởng thức trực tiếp',
          ctaHref: '#booking',
          backgroundColor: '#13151C',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
        },
      },
      {
        type: 'HighlightChefStory',
        props: {
          sectionId: 'highlights',
          eyebrow: 'NGHI THỨC ITAMAE TẠI BÀN',
          heading: 'Ba Năm Luyện Nấu Cơm, Tám Năm Luyện Dao — Một Khoảnh Khắc Trao Tay',
          story:
            'Không dùng thực đơn đóng khung cố định, Bếp trưởng Kenji Sato quan sát nhịp thưởng thức và sở thích của từng vị khách ngồi trước quầy để điều chỉnh lượng cơm, độ cay của Wasabi và nhiệt độ từng lát cá ngay trong tích tắc.',
          quote:
            '“Ichigo Ichie (一期一会) — Mỗi cuộc gặp gỡ bên quầy gỗ Hinoki là duy nhất trong đời, nên từng nắm Sushi phải đạt tới sự hoàn mỹ không tì vết.”',
          chefName: 'Itamae Kenji Sato — Master of Edomae Sushi',
          chefImage:
            'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80',
          backgroundColor: '#0C0D10',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
          cardBgColor: '#161922',
        },
      },
      {
        type: 'PricingOmakaseTasting',
        props: {
          sectionId: 'pricing',
          eyebrow: ' LỘ TRÌNH OMAKASE TRƯA & TỐI',
          heading: 'Chọn hành trình Omakase theo mùa tại {{business.name}}',
          subtitle:
            'Nguyên liệu được chuẩn bị riêng theo số lượng khách đặt trước để đảm bảo độ tươi tuyệt đối.',
          lunchLabel: 'Omakase Trưa · HANA (12 Món)',
          lunchPrice: '1.290.000đ',
          lunchTime: '11:30 – 14:00 (Khai vị Zensai · 7 Nigiri · Súp Miso · Tamago · Matcha)',
          dinnerLabel: 'Omakase Tối Thượng Hạng · KIWAMI (18 Món)',
          dinnerPrice: '2.690.000đ',
          dinnerTime: 'Ca 1: 18:00 | Ca 2: 20:15 (Bao gồm Otoro, Bafun Uni, Bào Ngư & Wagyu A5)',
          winePairingLabel: 'Kikisake-shi Sake Pairing 04 chén Junmai Daiginjo (+650.000đ / khách)',
          courses: [
            {
              step: 'Thức 01 · Sakizuke & Sashimi Mùa',
              dishName: 'Đậu Hũ Mè Đen Thủ Công & 3 Loại Sashimi Biển Sâu',
              desc: 'Mở màn thanh khiết đánh thức vị giác cùng nước tương ủ gỗ tuyết tùng.',
              tierTag: 'Phục vụ cả Hana & Kiwami',
            },
            {
              step: 'Thức 02 · Yakimono Lửa Than',
              dishName: 'Cá Tuyết Đen Nướng Tương Saikyo Miso & Bào Ngư Hấp Sake',
              desc: 'Hương thơm dịu ngọt của tương trắng Kyoto nướng xém cạnh trên than trắng.',
              tierTag: 'Phục vụ cả Hana & Kiwami',
            },
            {
              step: 'Thức 03 · Tuyệt Phẩm Edomae Nigiri',
              dishName: 'Chuỗi 8–10 Nắm Nigiri Thượng Hạng (Chutoro · Otoro · Uni · Botan Ebi)',
              desc: 'Itamae nắm trực tiếp và đặt lên đĩa gốm Arita theo thứ tự từ thanh nhẹ đến đậm đà.',
              tierTag: 'Đặc quyền Otoro & Uni ở gói Kiwami',
            },
            {
              step: 'Thức 04 · Món Nóng Wagyu & Súp Đỏ',
              dishName: 'Thăn Nội Bò Wagyu A5 Miyazaki & Súp Miso Đỏ Nghêu Shijimi',
              desc: 'Cân bằng nhiệt độ ấm áp trước khi khép lại hành trình món mặn.',
              tierTag: 'Đặc quyền gói Tối Kiwami',
            },
            {
              step: 'Thức 05 · Kanmi & Trà Đạo Uji',
              dishName: 'Bánh Trứng Castella Tamagoyaki, Kem Yuzu & Matcha Đánh Tay',
              desc: 'Bánh trứng nướng 90 phút mịn như bông lan cùng chén trà xanh Uji Kyoto.',
              tierTag: 'Phục vụ cả Hana & Kiwami',
            },
          ],
          ctaLabel: 'Đặt chỗ Omakase ngay',
          ctaHref: '#booking',
          backgroundColor: '#13151C',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
        },
      },
      {
        type: 'GalleryFilmstrip',
        props: {
          sectionId: 'gallery',
          heading: 'Không Gian Tĩnh Lặng Của Gỗ Tuyết Tùng, Đá Cuội & Ánh Sáng Zen',
          frames: [
            {
              url: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
              cap: 'Quầy Hinoki nguyên khối 14 ghế trực diện Itamae',
            },
            {
              url: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80',
              cap: 'Nghệ thuật trình bày Nigiri trên gốm thủ công Bizen',
            },
            {
              url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
              cap: 'Phòng Tatami cửa trượt Shoji riêng tư tiếp đón đối tác Nhật',
            },
          ],
          backgroundColor: '#0C0D10',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
          cardBorderColor: 'rgba(220, 38, 38, 0.35)',
        },
      },
      {
        type: 'TrustAwardsPress',
        props: {
          sectionId: 'reviews',
          eyebrow: 'CHỨNG NHẬN NGHỆ NHÂN NHẬT BẢN',
          heading: 'Chuẩn Mực Nhật Bản Đích Thực Tại {{business.name}}',
          awards: [
            { title: 'Japanese Food Supporter Certified (MAFF)' },
            { title: 'Michelin Selected Japanese Omakase' },
            { title: 'SSI Certified Sake Sommelier Lounge' },
            { title: 'Top Luxury Omakase Counter 2026' },
          ],
          backgroundColor: '#13151C',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
          cardBgColor: '#1A1E29',
        },
      },
      {
        type: 'BookingConciergeSplit',
        props: {
          sectionId: 'booking',
          eyebrow: 'ĐẶT GHẾ OMAKASE THEO CA PHỤC VỤ',
          heading: 'Giữ ghế Quầy Hinoki hoặc Phòng Tatami riêng tại {{business.name}}',
          subtitle:
            'Do số lượng ghế giới hạn 14 chỗ/ca để chuẩn bị hải sản bay trong ngày, quý khách vui lòng chọn trước ca giờ và lưu ý dị ứng hải sản sống.',
          seatingZones:
            'Quầy Hinoki Counter (14 Ghế) | Phòng Tatami Kyoto (4–8 Khách) | Phòng VIP Ginza (10–16 Khách) | Quầy Sake & Yakitori Bar',
          conciergePerk:
            'Mời chén Sake chào mừng từ thùng gỗ Kagamibiraki · Vui lòng hạn chế dùng nước hoa đậm mùi tại quầy Hinoki',
          hotline: '{{business.phone}}',
          submitLabel: 'Xác nhận giữ ghế Omakase',
          backgroundColor: '#0C0D10',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
        },
      },
      {
        type: 'NewsEventSchedule',
        props: {
          sectionId: 'news',
          eyebrow: 'SỰ KIỆN XẺ CÁ NGỪ & ĐÊM THỬ RƯỢU SAKE',
          heading: 'Lịch Trình Diễn Ẩm Thực Nhật Bản Đặc Biệt Tại {{business.name}}',
          subheading:
            'Đặt chỗ sớm qua {{business.phone}} để chiêm ngưỡng màn xẻ cá ngừ vây xanh Honmaguro nguyên con 80kg đầu tháng.',
          events: [
            {
              day: '21',
              month: 'TH12',
              weekday: 'THỨ BẢY',
              time: '18:30 – 21:30',
              tag: 'Maguro Kaitai Show',
              venue: 'Quầy Chính Hinoki Counter',
              host: 'Itamae Kenji Sato & Đội ngũ Bếp Nhật',
              seatStatus: 'Chỉ còn 04 ghế quầy',
              title: 'Đêm Trình Diễn Xẻ Cá Ngừ Vây Xanh Honmaguro 80kg Trực Tiếp',
              desc: 'Thưởng thức phần thịt Nakaochi cạo trực tiếp từ xương cá ngừ vừa xẻ tươi rói ngay tại quầy.',
              perk: 'Tặng 01 phần Toro Tartare trứng cá tầm cho mọi thực khách đặt Set Kiwami',
              image:
                'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80',
            },
            {
              day: '26',
              month: 'TH12',
              weekday: 'THỨ NĂM',
              time: '19:00 – 22:00',
              tag: 'Sake Brewery Night',
              venue: 'Sake Lounge & Phòng Tatami',
              host: 'Nghệ nhân nấu rượu Toji từ Niigata',
              seatStatus: 'Đang nhận đặt chỗ',
              title: 'Đêm Thưởng Thức 06 Dòng Sake Mùa Đông Hiếm Shiboritate',
              desc: 'Khám phá dòng Sake tươi vừa ép đầu mùa đông kết hợp thực đơn Yakitori nướng than trắng.',
              perk: 'Tặng chén gốm Ochoko thủ công mang về cho khách tham dự',
              image:
                'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80',
            },
          ],
          ctaLabel: 'Giữ Ghế Tham Dự',
          ctaHref: '#booking',
          backgroundColor: '#13151C',
          textColor: '#F4F4F5',
          accentColor: '#DC2626',
          cardBgColor: '#1A1E29',
        },
      },
      {
        type: 'FooterDefault',
        props: {
          sectionId: 'footer',
          copyright:
            '© 2026 {{business.name}} Edomae Sushi Omakase & Sake Bar — {{business.address}} | Concierge: {{business.phone}}',
          backgroundColor: '#07080A',
          textColor: '#A1A1AA',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 07 · LẨU NƯỚNG KHÔNG KHÓI BBQ & HOTPOT GIỚI TRẺ (Tông Khói Than & Đỏ Lửa Gochujang)
  // =========================================================================
  {
    id: 'preset_korean_bbq_hotpot',
    name: 'Mẫu 07 · Lẩu Nướng Không Khói BBQ & Hotpot',
    shortTitle: 'Lẩu Nướng BBQ & Hotpot',
    category: 'BBQ & Lẩu · 11 Khối',
    description:
      'Bố cục giàu năng lượng, kích thích thị giác với độ tương phản cao giữa than hồng đen ấm, kem sáng và đỏ ớt Gochujang — tối ưu chốt bàn nhóm bạn, văn phòng & săn voucher Đi 4 Tính 3.',
    themeMode: 'dark',
    rootBg: '#161210',
    thumbnail:
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#E11D48',
      secondaryColor: '#161210',
      fontFamily: 'Inter',
      themeMode: 'dark',
      introEffect: 'fade-up',
    },
    blocks: [
      {
        type: 'NavDoubleBar',
        props: {
          openHours: '🔥 KHUYẾN MÃI HOT: ĐI 4 TÍNH 3 CẢ TUẦN · Mở cửa 10:30 – 23:30',
          addressText: '{{business.address}}',
          hotline: '{{business.phone}}',
          brandName: '{{business.name}}',
          logoUrl: '{{business.logo_url}}',
          menuItems: [
            { label: 'Không gian', href: '#about' },
            { label: 'Menu Thịt & Lẩu', href: '#menu' },
            { label: 'Giá Buffet', href: '#pricing' },
            { label: 'Review 4.9★', href: '#reviews' },
            { label: 'Chi nhánh', href: '#booking' },
            { label: 'Săn Voucher', href: '#news' },
          ],
          ctaLabel: 'Giữ bàn Đi 4 Tính 3',
          ctaHref: '#booking',
          topBarBg: '#E11D48',
          topBarTextColor: '#FFFFFF',
          backgroundColor: '#161210',
          textColor: '#FAF5F0',
          accentColor: '#E11D48',
        },
      },
      {
        type: 'HeroBanner',
        props: {
          sectionId: 'hero',
          title: 'Xèo Xèo Thịt Nướng Tảng & Lẩu 2 Ngăn Nghi Ngút Khói Tại {{business.name}}',
          subtitle:
            'Thỏa thích gắp 65+ món Dẻ sườn bò Mỹ ướp sốt lê Hàn Quốc, Ba chỉ cuộn nấm, Lẩu Mala – Collagen cùng quầy Panchan 25 món không giới hạn tại {{business.address}}!',
          backgroundImage:
            'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1600&q=80',
          overlayOpacity: 60,
          ctaText: 'Săn vé Buffet chỉ từ 269K',
          ctaUrl: '#pricing',
          ctaColor: '#E11D48',
          accentColor: '#E11D48',
          textColor: '#FFFFFF',
          align: 'left',
          paddingY: 120,
          paddingX: 40,
        },
      },
      {
        type: 'AboutCollageSignature',
        props: {
          sectionId: 'about',
          eyebrow: 'HÚT KHÓI ÂM BÀN HIỆN ĐẠI · ĐI ĂN NƯỚNG KHÔNG LO ÁM MÙI',
          heading: 'Không gian tụ tập cực chất cho hội bạn thân & liên hoan công ty tại {{business.name}}',
          intro:
            'Từ bàn tròn 4–6 người ấm cúng đến dãy bàn dài liên hoan phòng ban 40 người máy lạnh mát rượi, nhân viên thay vỉ nướng liên tục tận bàn.',
          zones: [
            {
              name: 'Khu Bàn Nướng Hút Khói Âm Bàn Chuẩn Seoul',
              capacity: '120 khách · Bàn 4–6 ghế',
              ambience: 'Sôi động · Nhạc K-Indie trẻ trung · Mát lạnh',
              bestFor: 'Nhóm bạn thân, hẹn hò & đồng nghiệp ăn trưa',
              amenities: 'Ống hút khói công suất cao ngay mặt vỉ, không bám mùi lên tóc & áo sơ mi',
              desc: 'Thiết kế ghế nệm da rộng rãi có hộc cất túi xách bên dưới, thoải mái nướng thịt suốt 2 tiếng mà trang phục vẫn thơm tho.',
              image:
                'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=80',
            },
            {
              name: 'Dãy Bàn Dài Party & Liên Hoan Công Ty',
              capacity: '20 – 60 khách / khu',
              ambience: 'Kết nối rộn ràng · Ghép bàn linh hoạt',
              bestFor: 'Tiệc tất niên, sinh nhật team & liên hoan tổng kết tháng',
              amenities: 'Tặng loa kéo/màn chiếu mini & hỗ trợ treo standee chúc mừng miễn phí',
              desc: 'Khu vực riêng biệt dễ dàng nâng ly chúc mừng tập thể mà không ảnh hưởng các bàn xung quanh.',
              image:
                'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80',
            },
            {
              name: 'Quầy Line Panchan, Rau Cuốn & 18 Loại Sốt Chấm',
              capacity: 'Tự chọn không giới hạn',
              ambience: 'Rực rỡ sắc màu · Châm mới liên tục',
              bestFor: 'Tự pha công thức nước chấm thần thánh theo gu riêng',
              amenities: 'Kimchi cải thảo muối mới, tokbokki phô mai, cơm trộn, salad & kem tráng miệng',
              desc: 'Quầy tự chọn mở rộng ngay trung tâm sảnh với bảng hướng dẫn 5 công thức pha sốt chấm thịt nướng và đồ nhúng lẩu cực cuốn.',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1100&q=80',
            },
          ],
          ctaLabel: 'Đặt bàn liên hoan ngay',
          ctaHref: '#booking',
          backgroundColor: '#FFF8F3',
          textColor: '#1C1917',
          accentColor: '#E11D48',
        },
      },
      {
        type: 'MenuCategoryTabs',
        props: {
          sectionId: 'menu',
          heading: 'Thực Đơn Nướng Xèo Xèo & Lẩu 2 Ngăn Bất Tận Tại {{business.name}}',
          tab1Label: 'Thịt Nướng Sốt Độc Quyền',
          startersItems: [
            {
              name: 'Dẻ Sườn Bò Mỹ Rút Xương Sốt Lê Hàn Quốc 48h',
              price: 'Gọi thả ga',
              desc: 'Thịt sườn dày mọng thấm vị ngọt thanh của lê tươi xay nhuyễn, dầu mè rang và tỏi nướng.',
              img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
            },
            {
              name: 'Nạc Vai Heo Iberico & Ba Chỉ Cuộn Nấm Kim Châm Sốt Cay',
              price: 'Gọi thả ga',
              desc: 'Nướng cháy cạnh cuốn lá kê nhíp Perilla, tỏi ớt xanh và tương đậu Ssamjang chuẩn vị Hàn.',
              img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=300&q=80',
            },
          ],
          tab2Label: 'Lẩu 2 Ngăn & Hải Sản Nhúng',
          mainsItems: [
            {
              name: 'Nồi Lẩu Uyên Ương: Mala Tứ Xuyên Cay Tê & Collagen Xương Hầm',
              price: 'Tặng kèm gói VIP',
              desc: 'Một ngăn cay nồng dậy mùi thảo quả, một ngăn trắng sữa ngọt thanh bổ dưỡng đẹp da.',
              img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=300&q=80',
            },
            {
              name: 'Khay Bò Mỹ Bào Cuộn, Tôm Sú, Bạch Tuộc Baby & Viên Phô Mai Tan Chảy',
              price: 'Gọi thả ga',
              desc: 'Nhúng 15 giây trong nước lẩu sôi sục chấm sốt bơ đậu phộng mè rang béo ngậy.',
              img: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=300&q=80',
            },
          ],
          tab3Label: 'Món Nóng Hàn & Tháp Bia / Soju',
          drinksItems: [
            {
              name: 'Miến Trộn Japchae, Gà Rán Sốt Mật Ong & Bánh Xèo Hải Sản',
              price: 'Quầy Line Nóng',
              desc: 'Ăn chơi cực bắt miệng trong lúc chờ vỉ nướng rực hồng.',
              img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80',
            },
            {
              name: 'Soju Hoa Quả Đá Tuyết & Tháp Bia Tươi Lạnh 3 Lít',
              price: 'Từ 69.000đ',
              desc: 'Combo giải nhiệt sảng khoái cho mọi cuộc vui tăng 1 tới bến.',
              img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=300&q=80',
            },
          ],
          ctaNote: 'Nhân viên thay vỉ mới mỗi 15 phút & hỗ trợ cắt nướng thịt ngay tại bàn!',
          backgroundColor: '#161210',
          textColor: '#FAF5F0',
          accentColor: '#E11D48',
          cardBgColor: '#231C19',
        },
      },
      {
        type: 'HighlightBentoGrid',
        props: {
          sectionId: 'highlights',
          eyebrow: '4 VŨ KHÍ KHIẾN GIỚI TRẺ MÊ MẨN',
          heading: 'Ăn Nướng Thả Ga — Thịt Mềm Sốt Đậm — Lên Món Thần Tốc tại {{business.name}}',
          subtitle:
            'Cam kết lên khay thịt đầu tiên chỉ trong 3 phút sau khi gọi món trên iPad tại bàn.',
          tiles: [
            {
              badge: 'SỐT ƯỚP · 48 GIỜ',
              metric: '100% Lê Hàn Quốc & Táo đỏ xay tươi',
              title: 'Thấm mềm tự nhiên không dùng chất làm mềm thịt',
              desc: 'Giúp từng lát sườn bò nướng lên bóng bẩy, thơm ngọt dịu và không bị cháy khét.',
              image:
                'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
            },
            {
              badge: 'KHÔNG KHÓI · 99%',
              metric: 'Hệ thống hút âm bàn công nghệ Hàn',
              title: 'Ăn trưa văn phòng xong quay lại họp vẫn thơm tho',
              desc: 'Toàn bộ khói và mùi dầu mỡ được hút thẳng xuống dưới mặt bàn ngay tức khắc.',
              image:
                'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80',
            },
            {
              badge: 'LẨU KÉP · 24 GIỜ',
              metric: 'Nước cốt xương ống & thảo mộc tự nhiên',
              title: 'Vừa ăn nướng xèo xèo vừa xì xụp lẩu nóng hổi',
              desc: 'Kết hợp hoàn hảo hai trải nghiệm Nướng + Lẩu trên cùng một bàn tiệc.',
              image:
                'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
            },
            {
              badge: 'QUẦY LINE · 25+ MÓN',
              metric: 'Panchan, Rau cuốn, Kem tươi & Chè lạnh',
              title: 'Tự lấy thỏa thích không giới hạn số lần',
              desc: 'Lá kê nhíp tươi xanh, kimchi giòn tan, bắp phô mai đút lò luôn sẵn sàng.',
              image:
                'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
            },
          ],
          backgroundColor: '#211A17',
          textColor: '#FAF5F0',
          accentColor: '#FB7185',
        },
      },
      {
        type: 'PricingBuffetTiers',
        props: {
          sectionId: 'pricing',
          heading: 'Bảng Giá Buffet Nướng & Lẩu Cực Hời Tại {{business.name}}',
          note:
            'Ưu đãi Đi 4 Tính 3 cho bàn đặt trước qua Web hoặc gọi {{business.phone}} · Sinh viên & Học sinh giảm thêm 10% khi xuất trình thẻ!',
          plans: [
            {
              title: 'Buffet Nướng Seoul Chuẩn Vị (40+ Món Thịt & Quầy Panchan)',
              price: '269.000đ',
              unit: '/ khách',
              desc: 'Ba chỉ bò Mỹ, nạc vai heo sốt cay Gochujang, gà sốt phô mai, toàn bộ quầy Panchan 25 món, tokbokki, cơm trộn & kem tươi tráng miệng.',
              vip: false,
            },
            {
              title: 'Combo Thượng Hạng: Nướng Dẻ Sườn Bò + Hải Sản + Lẩu 2 Ngăn (65+ Món)',
              price: '389.000đ',
              unit: '/ khách (Best Seller)',
              desc: 'Ăn không giới hạn Dẻ sườn bò Mỹ sốt lê, Thăn ngoại bò Úc, Bạch tuộc, Tôm sú, Hàu phô mai + Tặng miễn phí Nồi Lẩu 2 Ngăn Mala & Collagen tại bàn!',
              vip: true,
            },
          ],
          backgroundColor: '#FFF8F3',
          textColor: '#1C1917',
          accentColor: '#E11D48',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'Mosaic5',
        props: {
          sectionId: 'gallery',
          heading: 'Bàn Tiệc Đầy Ắp Thịt & Tiếng Cụm Ly Rộn Ràng Tại {{business.name}}',
          subheading: 'Hình ảnh thực tế từ hàng trăm bữa tiệc liên hoan mỗi tối.',
          images: [
            {
              url: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80',
              caption: 'Khay thịt bò Mỹ vân mỡ tươi hồng cắt dày',
            },
            {
              url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
              caption: 'Dẻ sườn nướng xém cạnh thơm lừng sốt lê Hàn',
            },
            {
              url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
              caption: 'Soju Cocktail trái cây mát lạnh',
            },
            {
              url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
              caption: 'Không gian tụ tập rộng rãi ấm cúng',
            },
            {
              url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
              caption: 'Quầy món nóng Hàn Quốc đa dạng',
            },
          ],
          gap: 16,
          borderRadius: 18,
          rowHeight: 210,
          backgroundColor: '#FFFFFF',
          textColor: '#1C1917',
        },
      },
      {
        type: 'TrustReviewSummary',
        props: {
          sectionId: 'reviews',
          eyebrow: 'CỘNG ĐỒNG FOODIE & VĂN PHÒNG BÌNH CHỌN',
          heading: 'Hơn 5.400+ Lượt Khen Ngợi 4.9★ Cho {{business.name}}',
          overallScore: '4.9',
          totalReviewsText: '5.420+ đánh giá xác thực trên Google Maps, TikTok Food & Riviu',
          highlightBadge: 'Top 1 Quán Nướng Lẩu Lên Đồ Nhanh & Không Ám Khói',
          reviews: [
            {
              author: 'Bạn Khánh Vy · GenZ Food Reviewer',
              platform: 'Google Maps · 5.0★',
              dishOrdered: 'Gói 389K Nướng + Lẩu 2 Ngăn',
              comment:
                'Dẻ sườn bò sốt lê ở đây đỉnh thật sự, nướng lên mềm ngọt cuốn lá kê nhíp ăn quài không ngấy. Mê nhất là ngồi 2 tiếng bước ra áo không hề có mùi khói!',
            },
            {
              author: 'Anh Tuấn Kiệt · Team Leader IT',
              platform: 'Facebook Review · 5.0★',
              dishOrdered: 'Đặt bàn liên hoan Team 16 người',
              comment:
                'Áp mã Đi 4 Tính 3 tính ra mỗi anh em chưa tới 300k mà vừa ăn nướng vừa ăn lẩu no căng bụng. Các bạn nhân viên thay vỉ cực nhanh và nhiệt tình.',
            },
            {
              author: 'Chị Ngọc Diệp · Nhân viên Ngân hàng',
              platform: 'Google Maps · 5.0★',
              dishOrdered: 'Buffet Trưa Văn Phòng',
              comment:
                'Quầy panchan sạch sẽ, kimchi và bắp phô mai ngon xuất sắc. Buổi trưa ghé ăn cùng phòng rất tiện vì lên món nhanh và chỗ đỗ xe ngay cửa.',
            },
          ],
          backgroundColor: '#FFF8F3',
          textColor: '#1C1917',
          accentColor: '#E11D48',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'BookingMultiBranchMap',
        props: {
          sectionId: 'booking',
          eyebrow: 'CHỌN CƠ SỞ GẦN NHẤT · ĐỖ XE MIỄN PHÍ',
          heading: 'Hệ thống chi nhánh {{business.name}} luôn sẵn sàng đón hội của bạn',
          subtitle:
            'Cuối tuần quán thường kín bàn từ 18:30 — đặt giữ bàn trước 30 giây để không phải xếp hàng chờ!',
          backgroundColor: '#FFFFFF',
          textColor: '#1C1917',
          accentColor: '#E11D48',
          cardBgColor: '#FFF8F3',
        },
      },
      {
        type: 'NewsPromoCarousel',
        props: {
          sectionId: 'news',
          eyebrow: 'KHO VOUCHER LẨU NƯỚNG CỰC CHÁY',
          heading: 'Lưu Ngay Mã Khuyến Mãi Đang Áp Dụng Tại {{business.name}}',
          subtitle:
            'Bấm sao chép mã và đưa cho thu ngân hoặc điền vào form đặt bàn để giảm trực tiếp trên hóa đơn.',
          promos: [
            {
              discountBig: 'ĐI 4 TÍNH 3',
              stubSub: 'MIỄN PHÍ 1 SUẤT',
              title: 'Đi 4 Tính Tiền 3 — Áp dụng cho cả Gói 269K & Gói Thượng Hạng 389K',
              condition:
                'Dành cho nhóm từ 4 người lớn đặt bàn trước tối thiểu 2 giờ qua Website hoặc Hotline. Lũy tiến Đi 8 Tính 6, Đi 12 Tính 9!',
              expiry: 'Thứ 2 – Thứ 6 cả ngày · Còn 25 suất hôm nay',
              audience: 'Nhóm từ 4 khách',
              locationTag: 'Toàn hệ thống chi nhánh',
              code: 'BBQDI4TINH3',
              image:
                'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80',
            },
            {
              discountBig: 'TẶNG LẨU',
              stubSub: 'TRỊ GIÁ 159K',
              title: 'Miễn Phí Nồi Lẩu Uyên Ương 2 Ngăn Cho Nhóm Nướng Cuối Tuần',
              condition:
                'Nâng cấp trọn vẹn bữa tiệc với nồi lẩu Mala & Collagen miễn phí khi đặt bàn buổi tối Thứ 7 – Chủ Nhật.',
              expiry: 'Thứ 7 & Chủ Nhật · Đặt bàn trước 17:00',
              audience: 'Bàn từ 3 khách trở lên',
              locationTag: 'Toàn hệ thống chi nhánh',
              code: 'TANGNOILAU',
              image:
                'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
            },
            {
              discountBig: 'TẶNG THÁP BIA',
              stubSub: '3 LÍT MÁT LẠNH',
              title: 'Mừng Sinh Nhật Thành Viên Trong Tháng — Tặng Ngay Tháp Bia Tươi 3L',
              condition:
                'Chỉ cần 01 thành viên trong bàn có ngày sinh nhật trong tháng, tặng ngay 01 Tháp Bia Tươi 3L hoặc 04 chai nước trái cây Hàn Quốc.',
              expiry: 'Áp dụng suốt tháng sinh nhật',
              audience: 'Bàn sinh nhật từ 6 khách',
              locationTag: 'Toàn hệ thống chi nhánh',
              code: 'SINHNHAT3L',
              image:
                'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
            },
          ],
          ctaLabel: 'Đặt bàn giữ mã ưu đãi',
          ctaHref: '#booking',
          backgroundColor: '#161210',
          textColor: '#FAF5F0',
          accentColor: '#FB7185',
        },
      },
      {
        type: 'FooterSplitMapCta',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          brandBio:
            'Thiên đường Thịt Nướng Không Khói Hàn Quốc & Lẩu 2 Ngăn — Thịt ngon sốt đậm, giá hời cho mọi cuộc vui.',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          openHours: '10:30 – 23:30 (Đón khách xuyên trưa & đêm muộn cả tuần)',
          qrCardTitle: 'Quét QR Nhận Mã Đi 4 Tính 3 Qua Zalo',
          qrCardSub:
            'Nhận vé giảm giá tự động và tích điểm đổi suất Buffet miễn phí trên điện thoại.',
          qrCodeText: 'VOUCHER · ĐI 4 TÍNH 3',
          qrCtaLabel: 'Giữ bàn ngay 30s',
          qrCtaHref: '#booking',
          copyright: '© 2026 {{business.name}} Smokeless BBQ & Hotpot. Bảo lưu mọi quyền.',
          backgroundColor: '#0E0B0A',
          textColor: '#FAF5F0',
          accentColor: '#E11D48',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 08 · ẨM THỰC CHAY THỰC DƯỠNG & ZEN GARDEN (Tông Sáng Xanh Trà Matcha & Vải Lanh)
  // =========================================================================
  {
    id: 'preset_vegetarian_zen',
    name: 'Mẫu 08 · Ẩm Thực Chay Thực Dưỡng & Zen Garden',
    shortTitle: 'Chay Thực Dưỡng & Zen Garden',
    category: 'Nhà hàng Chay · 11 Khối',
    description:
      'Không gian thanh tịnh, an yên với sắc xanh lá trà Matcha và nền vải lanh sáng tự nhiên — tôn vinh ẩm thực Chay hữu cơ thuần khiết từ nấm quý, hạt dinh dưỡng & trà đạo.',
    themeMode: 'light',
    rootBg: '#FAFBF7',
    thumbnail:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#15803D',
      secondaryColor: '#0D1F16',
      fontFamily: 'Georgia',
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
            { label: 'Triết lý An Yên', href: '#about' },
            { label: 'Thực đơn Chay', href: '#menu' },
            { label: 'Thuần tự nhiên', href: '#highlights' },
            { label: 'Mâm Chay & Tiệc', href: '#pricing' },
            { label: 'Vườn Thiền', href: '#gallery' },
            { label: 'Lịch Buffet Rằm', href: '#news' },
          ],
          ctaLabel: 'Đặt bàn an yên: {{business.phone}}',
          ctaHref: '#booking',
          backgroundColor: '#FAFBF7',
          textColor: '#14261C',
          accentColor: '#15803D',
          sticky: true,
        },
      },
      {
        type: 'HeroSplit',
        props: {
          sectionId: 'hero',
          badgeText: 'PLANT-BASED GASTRONOMY · ORGANIC & MINDFUL DINING',
          title: 'Nuôi dưỡng thân tâm bằng vị ngọt lành thuần khiết từ thiên nhiên tại {{business.name}}',
          subtitle:
            'Ốc đảo vườn thiền xanh mát giữa lòng phố thị — nơi từng món chay thực dưỡng được chế biến từ nấm quý, hạt dinh dưỡng và rau củ hữu cơ thu hoạch mỗi sớm mai tại {{business.address}}.',
          primaryCta: 'Đặt bàn vườn thiền',
          secondaryCta: 'Thưởng lãm thực đơn Chay',
          featureImage:
            'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
          ratingScore: '4.95 / 5.0',
          ratingCaption: 'Điểm hẹn Chay thanh tịnh được yêu mến nhất',
          backgroundColor: '#F0F7F1',
          textColor: '#14261C',
          accentColor: '#15803D',
          paddingY: 76,
        },
      },
      {
        type: 'AboutEditorialCards',
        props: {
          sectionId: 'about',
          eyebrow: 'ĂN CHAY LÀNH · SỐNG TỈNH THỨC',
          heading: 'Trở Về Với Hương Vị Nguyên Bản Của Đất Trời & Thảo Mộc',
          intro:
            'Chúng tôi không dùng thực phẩm giả mặn công nghiệp hay hương liệu nhân tạo. Mỗi món ăn tại {{business.name}} tôn vinh sắc – hương – vị tự nhiên của nông sản sạch bốn mùa, nhẹ bụng và giàu dưỡng chất.',
          heroImage:
            'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=80',
          values: [
            {
              title: '100% Nông Sản Hữu Cơ & Nấm Quý Tươi',
              desc: 'Liên kết trực tiếp cùng nông trại hữu cơ Đà Lạt, nấm mối đen, nấm tùng nhung, hạt sen Huế và gạo lứt huyết rồng.',
            },
            {
              title: 'Nói Không Với Giả Chay Công Nghiệp & Bột Ngọt',
              desc: 'Vị ngọt thanh tao của nước dùng được ninh suốt 10 giờ từ mía lau, củ cải trắng, bắp ngọt, táo đỏ và tảo bẹ Kombu.',
            },
            {
              title: 'Không Gian Vườn Trúc, Hồ Sen & Hương Trầm Dịu',
              desc: 'Tiếng nước chảy róc rách bên hiên gỗ cùng nhạc thiền nhẹ nhàng giúp bạn buông bỏ mọi bộn bề ngay khi bước qua cổng.',
            },
          ],
          ctaLabel: 'Khám phá món chay theo mùa',
          ctaHref: '#menu',
          backgroundColor: '#FAFBF7',
          textColor: '#14261C',
          accentColor: '#15803D',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'MenuGridCards',
        props: {
          sectionId: 'menu',
          eyebrow: 'THỰC ĐƠN CHAY SÁNG TẠO & THỰC DƯỠNG',
          heading: 'Món Chay Thanh Tao Nuôi Dưỡng Sức Khỏe Tại {{business.name}}',
          subheading:
            'Có đánh dấu rõ các món Thuần Chay (100% Vegan — không trứng sữa) và tùy chọn Không Ngũ Vị Tân theo yêu cầu.',
          dishes: [
            {
              name: 'Lẩu Nấm Quý Tùng Nhung & Đông Trùng Hạ Thảo',
              price: '385.000đ',
              badge: 'Signature Thanh Bổ',
              desc: 'Nước dùng kỷ tử táo đỏ thanh ngọt nhúng 8 loại nấm tươi quý hiếm, tàu hũ ky tươi và rau mầm Đà Lạt.',
              image:
                'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Gỏi Bưởi Hồng Cuốn Lá Sen Non & Hạt Điều Rang Củi',
              price: '165.000đ',
              badge: 'Khai vị 100% Vegan',
              desc: 'Tép bưởi Da Xanh mọng nước trộn nấm tuyết giòn, hạt điều Bình Phước và sốt chanh dây mật hoa dừa.',
              image:
                'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Cơm Hạt Sen Tươi & Gạo Lứt Tím Hấp Lá Sen',
              price: '175.000đ',
              badge: 'Thực dưỡng',
              desc: 'Hạt sen bở tơi quyện nấm đông cô Nhật, hạt bạch quả, đậu Hà Lan gói trong lá sen thơm ngát.',
              image:
                'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Đậu Hũ Non Thủ Công Áp Chảo Sốt Nấm Truffle Đen',
              price: '210.000đ',
              badge: 'Chef Choice',
              desc: 'Đậu hũ xay mới mỗi sáng từ đậu nành không biến đổi gen, mềm mịn phủ sốt nấm rừng thơm nồng.',
              image:
                'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Súp Bí Đỏ Nhật Nướng & Sữa Hạt Óc Chó Hạnh Nhân',
              price: '125.000đ',
              badge: 'Tốt cho tim mạch',
              desc: 'Bí đỏ Kabocha xay mịn cùng sữa hạt ép lạnh béo thanh tự nhiên, không dùng kem sữa động vật.',
              image:
                'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
            },
            {
              name: 'Chè Dưỡng Nhan Tuyết Yến, Nhựa Đào & Long Nhãn Tổ Yến Thực Vật',
              price: '95.000đ',
              badge: 'Tráng miệng thanh mát',
              desc: 'Nấu bằng đường phèn mật mía thanh dịu, bồi bổ khí huyết và làm dịu mát cơ thể.',
              image:
                'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
            },
          ],
          backgroundColor: '#F0F7F1',
          textColor: '#14261C',
          accentColor: '#15803D',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'HighlightProcessSteps',
        props: {
          sectionId: 'highlights',
          eyebrow: 'CHUẨN BẾP CHAY TINH KHIẾT',
          heading: 'Sự khác biệt của ẩm thực Chay Thực Dưỡng tại {{business.name}}',
          subtitle:
            'Ăn chay không chỉ vì tâm linh mà còn để thanh lọc cơ thể mỗi ngày bằng nguồn nguyên liệu lành sạch thật sự.',
          ourColumnTitle: 'Bếp Chay Thực Dưỡng {{business.name}}',
          otherColumnTitle: 'Quán chay chế biến sẵn đại trà',
          criteria: [
            {
              topic: 'Nguồn đạm & Nguyên liệu chính',
              ourStandard: '100% Nấm tươi, đậu hũ xay thủ công, các loại hạt & rau củ hữu cơ VietGAP',
              commonPractice: 'Phụ thuộc nhiều đồ giả chay đóng gói đông lạnh nhiều phụ gia bảo quản',
            },
            {
              topic: 'Nước dùng & Vị ngọt nền',
              ourStandard: 'Ninh 10 giờ từ mía lau, củ quả tươi & tảo bẹ Kombu — Không bột ngọt công nghiệp',
              commonPractice: 'Dùng hạt nêm tổng hợp và bột ngọt liều cao gây khát nước sau ăn',
            },
            {
              topic: 'Dầu ăn & Phương pháp chế biến',
              ourStandard: 'Dầu ô-liu, dầu mè ép lạnh & dầu gạo lứt; ưu tiên hấp, tiềm, áp chảo ít dầu',
              commonPractice: 'Nhiều món chiên ngập dầu tinh luyện làm mất tính thanh nhẹ của bữa chay',
            },
            {
              topic: 'Tính tinh khiết của dụng cụ bếp',
              ourStandard: 'Gian bếp thuần chay 100% riêng biệt tuyệt đối, có khu chế biến riêng Không Ngũ Vị Tân',
              commonPractice: 'Không phân tách rõ chế độ Vegan thuần chay và khách kiêng hành tỏi',
            },
          ],
          sealBadge: 'BẢO CHỨNG THUẦN CHAY TỰ NHIÊN',
          sealTitle: 'Đậu hũ & Sữa hạt làm tươi tại bếp lúc 06:00 sáng mỗi ngày',
          sealText:
            'Chúng tôi tự ngâm ủ đậu nành hữu cơ và ép sữa hạt mỗi sáng, tuyệt đối không lưu qua ngày để giữ trọn enzyme tự nhiên.',
          sealMetric: 'Phù hợp cho Phật tử, người ăn thực dưỡng Macrobiotic & người lớn tuổi',
          ctaLabel: 'Đặt bàn thưởng thức bữa chay lành',
          ctaHref: '#booking',
          backgroundColor: '#FAFBF7',
          textColor: '#14261C',
          accentColor: '#15803D',
          featuredCardBgColor: '#0D2618',
        },
      },
      {
        type: 'PricingSetMenu3',
        props: {
          sectionId: 'pricing',
          heading: 'Thực Đơn Mâm Chay Sum Vầy & Tiệc Chay Thanh Tịnh Tại {{business.name}}',
          subheading:
            'Lý tưởng cho bữa trưa tịnh tâm, họp mặt gia đình ngày Rằm – Mùng 1, tiệc Vu Lan hoặc lễ Hằng Thuận.',
          tiers: [
            {
              name: 'Set Trưa An Lạc Cá Nhân',
              price: '235.000đ',
              unit: '/ khách',
              items:
                'Súp bí đỏ sữa hạt óc chó | Cơm gạo lứt lá sen + Đậu hũ non sốt nấm + Rau mùa luộc chấm kho quẹt chay | Trà hoa cúc mật ong rừng',
              featured: false,
            },
            {
              name: 'Mâm Chay Gia Đình Sum Vầy',
              price: '1.190.000đ',
              unit: '/ bàn 4–5 khách',
              items:
                'Gỏi bưởi hồng hạt điều & Chả giò sen nấm | Đậu hũ Truffle & Nấm mối nướng giấy bạc | Lẩu nấm Tùng Nhung Đông Trùng | Ấm trà Ô Long & Chè dưỡng nhan',
              featured: true,
            },
            {
              name: 'Yến Tiệc Chay Liên Hoa VIP',
              price: '450.000đ',
              unit: '/ khách (Đoàn từ 10 khách)',
              items:
                'Thực đơn 7 món chay nghệ thuật cao cấp | Súp tuyết nhĩ hạt sen & Nấm Matsutake | Miễn phí Phòng trà riêng yên tĩnh & Hoa sen tươi bài trí bàn tiệc',
              featured: false,
            },
          ],
          backgroundColor: '#F0F7F1',
          textColor: '#14261C',
          accentColor: '#15803D',
          cardBgColor: '#FFFFFF',
          featuredCardBgColor: '#0D2618',
        },
      },
      {
        type: 'GalleryLightboxGrid',
        props: {
          sectionId: 'gallery',
          eyebrow: 'KHÔNG GIAN VƯỜN THIỀN & TRÀ ĐẠO',
          heading: 'Từng góc xanh tịnh tâm tại {{business.name}}',
          subtitle:
            'Chạm vào ảnh để cảm nhận vẻ đẹp mộc mạc của gỗ mộc, gốm thô, hồ hoa súng và những món chay thanh nhã.',
          photos: [
            {
              title: 'Hiên gỗ nhìn ra vườn trúc xanh và hồ cá Koi tĩnh lặng',
              category: 'Vườn thiền',
              aspect: 'tall',
              image:
                'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Mâm món chay thực dưỡng trình bày từ nông sản tươi theo mùa',
              category: 'Món chay lành',
              aspect: 'normal',
              image:
                'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Góc thưởng trà đạo Shan Tuyết cổ thụ sau bữa ăn',
              category: 'Phòng trà riêng',
              aspect: 'tall',
              image:
                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Rau củ hữu cơ thu hoạch tươi mới mỗi bình minh',
              category: 'Món chay lành',
              aspect: 'normal',
              image:
                'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Súp nấm quý hầm thảo mộc ấm nóng thanh tao',
              category: 'Món chay lành',
              aspect: 'normal',
              image:
                'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80',
            },
            {
              title: 'Bàn tiệc chay gia đình bài trí hoa sen trắng trang nhã',
              category: 'Phòng trà riêng',
              aspect: 'tall',
              image:
                'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
            },
          ],
          backgroundColor: '#FAFBF7',
          textColor: '#14261C',
          accentColor: '#15803D',
        },
      },
      {
        type: 'TrustSplitFaqGuarantee',
        props: {
          sectionId: 'reviews',
          eyebrow: 'SỰ AN TÂM TRỌN VẸN CHO NGƯỜI ĂN CHAY',
          heading: 'Cam kết phụng sự bằng sự chân thật & tâm từ tại {{business.name}}',
          certCode: '100% BẾP THUẦN CHAY · CHỨNG NHẬN NÔNG SẢN VIETGAP & ORGANIC',
          certTitle: 'Minh bạch thành phần dị ứng, chế độ Vegan thuần thực vật & Không Ngũ Vị Tân',
          certDesc:
            'Quý Phật tử ăn chay trường kiêng hành tỏi (ngũ vị tân) hoặc khách hàng ăn kiêng đường tinh luyện, không Gluten đều được bếp trưởng chuẩn bị nồi và gia vị riêng.',
          managerHotlineLabel: 'Tư vấn đặt tiệc Chay & Lễ Hằng Thuận',
          managerHotline: '{{business.phone}}',
          partnersRibbon:
            'Nông trại hữu cơ Đà Lạt | Nấm sạch công nghệ Nhật | Trà Shan Tuyết Hà Giang | Gạo lứt hữu cơ Quế Lâm',
          pledges: [
            {
              code: 'TÂM NGUYỆN 01',
              title: 'Không gian bếp thuần chay 100%',
              desc: 'Toàn bộ nồi chảo, bát đĩa và khu sơ chế chưa từng tiếp xúc nguyên liệu động vật.',
            },
            {
              code: 'TÂM NGUYỆN 02',
              title: 'Tùy chỉnh món Không Ngũ Vị Tân chu đáo',
              desc: 'Phục vụ các món không hành, tỏi, hẹ, kiệu, nén cho quý Sư thầy và Phật tử chay trường.',
            },
            {
              code: 'TÂM NGUYỆN 03',
              title: 'Giữ giá bình ổn vào ngày Rằm & Mùng 1',
              desc: 'Tuyệt đối không tăng giá hay thu phụ phí vào các ngày lễ Phật đản, Vu Lan, Rằm lớn.',
            },
            {
              code: 'TÂM NGUYỆN 04',
              title: 'Trích quỹ thiện nguyện bữa cơm yêu thương',
              desc: 'Mỗi hóa đơn tại nhà hàng đóng góp 5.000đ vào hoạt động nấu cơm chay thiện nguyện hàng tháng.',
            },
          ],
          backgroundColor: '#F0F7F1',
          textColor: '#14261C',
          accentColor: '#15803D',
          featuredCardBgColor: '#0D2618',
        },
      },
      {
        type: 'BookingTableForm',
        props: {
          sectionId: 'booking',
          heading: 'Đặt Bàn Tịnh Tâm Trước Ngày Rằm & Cuối Tuần Tại {{business.name}}',
          subheading:
            'Vào ngày Mùng 1 và Rằm âm lịch lượng khách rất đông, quý khách nên đặt bàn trước qua form hoặc gọi {{business.phone}} để chúng tôi giữ góc vườn yên tĩnh nhất.',
          submitLabel: 'Xác Nhận Đặt Bàn Chay',
          backgroundColor: '#FAFBF7',
          textColor: '#14261C',
          accentColor: '#15803D',
        },
      },
      {
        type: 'NewsEvents3',
        props: {
          sectionId: 'news',
          eyebrow: 'SỰ KIỆN VƯỜN THIỀN & ĐÊM RẰM',
          heading: 'Lịch Buffet Chay Hàng Tháng & Thưởng Trà Tại {{business.name}}',
          subheading:
            'Những buổi tối thưởng trà, nghe đàn bầu – thiền chuông và đại tiệc Buffet Chay 55 món vào Mùng 1 & Rằm.',
          posts: [
            {
              category: 'Buffet Chay Đêm Rằm',
              date: 'Mùng 1 & Ngày 14–15 Âm lịch hàng tháng',
              venue: 'Toàn bộ Sảnh Vườn Trúc & Hiên Sen',
              title: 'Đại Tiệc Buffet Chay Thanh Tịnh 55 Món Quê Hương & Nấm Quý',
              excerpt:
                'Thưởng thức hơn 55 món cuốn, gỏi, bánh dân gian ba miền, súp nấm thực dưỡng và chè thanh mát trong ánh đèn hoa đăng.',
              perk: 'Vé trọn gói chỉ 269.000đ/khách · Giảm 15% khi đặt giữ chỗ trước 2 ngày',
              details:
                'Bao gồm nước sâm thảo mộc, trà lá dứa không giới hạn và nghi thức thả hoa đăng cầu bình an bên hồ sen lúc 20:00.',
              img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
            },
            {
              category: 'Trà Đạo & Thiền Chuông',
              date: 'Sáng Chủ Nhật · 09:00 – 11:00',
              venue: 'Phòng Trà Gỗ Tùng',
              title: 'Buổi Sáng Tỉnh Thức: Thưởng Trà Shan Tuyết Cổ Thụ & Thiền Chuông Xoay',
              excerpt:
                'Dành 2 giờ cuối tuần lắng nghe âm thanh chữa lành của chuông xoay Himalaya và nhâm nhi bánh đậu xanh thủ công.',
              perk: 'Miễn phí tham dự cho thực khách đặt Set Trưa An Lạc Chủ Nhật',
              details:
                'Giới hạn 16 chỗ ngồi chiếu cói mỗi tuần để đảm bảo sự tĩnh lặng tuyệt đối.',
              img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
            },
            {
              category: 'Tiệc Chay Gia Đình',
              date: 'Nhận đặt tiệc mọi ngày trong tuần',
              venue: 'Phòng Riêng Liên Hoa (10–50 khách)',
              title: 'Tổ Chức Tiệc Báo Hiếu Cha Mẹ, Lễ Hằng Thuận & Sinh Nhật Thuần Chay',
              excerpt:
                'Không gian trang nhã ngập tràn hoa sen tươi, thực đơn chay cao cấp ấm cúng sum vầy nhiều thế hệ.',
              perk: 'Tặng bàn trà đón khách & trang trí hoa sen tươi miễn phí cho đoàn từ 15 khách',
              details:
                'Hỗ trợ thiết kế thực đơn riêng và gói mang mâm cỗ chay nóng hổi tận nhà.',
              img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
            },
          ],
          ctaLabel: 'Đăng ký giữ chỗ',
          ctaHref: '#booking',
          backgroundColor: '#F0F7F1',
          textColor: '#14261C',
          accentColor: '#15803D',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'FooterNewsletter',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          tagline:
            'Ẩm thực Chay Thực Dưỡng & Trà Đạo — Gieo mầm sức khỏe và sự bình an trong từng bữa ăn.',
          newsletterTitle: 'Nhận Lịch Nhắc Ngày Rằm – Mùng 1 & Thực Đơn Chay Theo Mùa',
          newsletterDesc:
            'Đăng ký email để nhận thông báo mở đặt chỗ Buffet Chay ngày Rằm sớm nhất và quà tặng trà thảo mộc từ {{business.name}}.',
          buttonLabel: 'Đăng Ký Nhận Lịch',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          copyright: '© 2026 {{business.name}} Mindful Vegetarian & Tea Garden. Bảo lưu mọi quyền.',
          backgroundColor: '#0D1F16',
          accentColor: '#4ADE80',
          textColor: '#E2EFE7',
        },
      },
    ],
  },

  // =========================================================================
  // MẪU 09 · GARDEN BISTRO, BRUNCH LÒ CỦI & SUNSET LOUNGE (Tông Terracotta Địa Trung Hải)
  // =========================================================================
  {
    id: 'preset_garden_brunch',
    name: 'Mẫu 09 · Garden Bistro, Brunch Lò Củi & Sunset',
    shortTitle: 'Garden Bistro & Wood-Fired Brunch',
    category: 'Garden & Brunch · 11 Khối',
    description:
      'Cảm hứng khu vườn Địa Trung Hải ngập nắng với tông kem cát kết hợp cam đất nung Terracotta — phục vụ All-Day Brunch, Pizza lò củi Napoli buổi ngày & Acoustic Cocktail Garden lúc hoàng hôn.',
    themeMode: 'light',
    rootBg: '#FDFBF7',
    thumbnail:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    globalConfig: {
      primaryColor: '#C2410C',
      secondaryColor: '#1F1815',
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
          drawerTriggerLabel: 'Menu Brunch & Sunset',
          statusBadge: 'Brunch 08:00–16:00 · Sunset Tapas & Jazz 16:30–23:00',
          hotline: '{{business.phone}}',
          address: '{{business.address}}',
          featuredDishTag: 'Ra lò củi nóng hổi 450°C',
          featuredDishName: 'Pizza Burrata Tươi, Đùi Heo Muối Parma & Lá Rocket',
          featuredDishPrice: '325.000đ',
          featuredDishImage:
            'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80',
          ctaLabel: 'Giữ bàn sân vườn',
          ctaHref: '#booking',
          backgroundColor: '#FDFBF7',
          textColor: '#29201B',
          accentColor: '#C2410C',
        },
      },
      {
        type: 'HeroBentoShowcase',
        props: {
          sectionId: 'hero',
          eyebrow: 'MEDITERRANEAN GARDEN · WOOD-FIRED PIZZA & SUNSET COCKTAILS',
          heading: 'Sớm mai ngập nắng bên tách cà phê Brunch, chiều buông lãng mạn dưới ánh đèn vườn {{business.name}}',
          subheading:
            'Khu vườn cây ô-liu và giàn hoa giấy thoáng đãng ngay {{business.address}} — nơi mùi bánh Sourdough, Pizza lò củi Napoli hòa quyện cùng giai điệu Indie Acoustic và rượu Sangria mát lạnh.',
          ribbonItems:
            'Lò nướng củi sồi 450°C chuẩn Napoli | All-Day Brunch & Specialty Coffee | Sân vườn Pet-Friendly | Tiệc Sinh nhật & Intimate Wedding',
          primaryLabel: 'Đặt bàn dưới tán cây',
          primaryHref: '#booking',
          secondaryLabel: 'Xem Menu Brunch & Dinner',
          secondaryHref: '#menu',
          panoramaImage:
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80',
          strip1Label: 'Khung giờ Sáng & Trưa (08:00 – 16:00)',
          strip1Value: 'Sourdough Brunch · Eggs Benedict · Cold Brew Cam Quế',
          strip2Label: 'Golden Hour Hoàng Hôn (16:30 – 19:00)',
          strip2Value: 'Mua 1 Tặng 1 Aperol Spritz, Sangria & Tapas Địa Trung Hải',
          strip3Label: 'Đêm Sân Vườn (19:00 – 23:00)',
          strip3Value: 'Pizza Lò Củi · Handmade Pasta · Acoustic Dưới Ánh Đèn Dây',
          backgroundColor: '#FAF1E8',
          textColor: '#29201B',
          accentColor: '#C2410C',
        },
      },
      {
        type: 'AboutFullBleedStory',
        props: {
          sectionId: 'about',
          eyebrow: 'KHU VƯỜN CỦA NHỮNG CUỘC GẶP GỠ THƯ THÁI',
          heading: 'Sống Chậm Lại Một Nhịp Giữa Hương Bánh Nướng Củi & Làn Gió Xanh',
          quote:
            'Chúng tôi tạo nên {{business.name}} như một ngôi nhà vườn ven biển Địa Trung Hải — nơi bạn có thể ngồi hàng giờ bên bữa sáng muộn Chủ Nhật, hay nâng ly vang tự nhiên cùng người thương dưới bầu trời đầy sao.',
          founderName: 'Elena Thảo & Chef Marco',
          founderRole: 'Sáng lập & Bếp trưởng Lò củi Artesanal',
          backgroundImage:
            'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=80',
          primaryCtaLabel: 'Khám phá thực đơn cả ngày',
          primaryCtaHref: '#menu',
          secondaryCtaLabel: 'Tư vấn tiệc cưới sân vườn nhỏ',
          secondaryCtaHref: '#pricing',
          stats: [
            { value: '450°C', label: 'Lò Gạch Củi Sồi Napoli' },
            { value: '72 Giờ', label: 'Ủ Bột Chua Sourdough Tự Nhiên' },
            { value: '180 Chỗ', label: 'Khu Vườn Xanh & Nhà Kính' },
          ],
          backgroundColor: '#221A16',
          textColor: '#FDFBF7',
          accentColor: '#EA580C',
        },
      },
      {
        type: 'MenuClassicList',
        props: {
          sectionId: 'menu',
          heading: 'Thực Đơn All-Day Brunch, Pizza Lò Củi & Sunset Dinner — {{business.name}}',
          subheading:
            'Bột bánh Sourdough và mỳ tươi Pasta được nhào cán thủ công mỗi sáng từ bột lúa mì Ý Caputo.',
          leftGroupTitle: 'All-Day Brunch & Pizza Nướng Lò Củi 90 Giây',
          leftItems: [
            {
              name: 'Smoked Salmon & Avocado Sourdough Benedict',
              price: '235.000đ',
              detail: 'Bánh mì men tự nhiên nướng giòn, cá hồi xông khói, trứng chần lòng đào & sốt Hollandaise',
            },
            {
              name: 'Pizza Burrata Parma Ham & Dầu Truffle Trắng',
              price: '325.000đ',
              detail: 'Viền bánh phồng xốp xém lửa củi, nguyên quả phô mai tươi Burrata béo mịn ở tâm',
            },
            {
              name: 'Pizza Nấm Rừng, Phô Mai 4 Loại & Mật Ong Hoa Nhãn',
              price: '285.000đ',
              detail: 'Gorgonzola, Mozzarella tươi, Parmigiano 24 tháng và quả óc chó nướng',
            },
            {
              name: 'Brioche French Toast Trái Cây Rừng & Kem Mascarpone',
              price: '185.000đ',
              detail: 'Dâu tây tươi Đà Lạt, việt quất, si-rô lá phong Canada & hạt dẻ cười',
            },
          ],
          rightGroupTitle: 'Handmade Pasta, Món Nướng & Sunset Drinks',
          rightItems: [
            {
              name: 'Tagliatelle Tươi Hải Sản & Cà Chua Cherry Nướng Lò Củi',
              price: '295.000đ',
              detail: 'Sợi mỳ cán tay tươi dai mềm quyện tôm sú biển, nghêu lụa & rượu vang trắng',
            },
            {
              name: 'Bạch Tuộc Địa Trung Hải Nướng Than & Khoai Tây Baby Thảo Mộc',
              price: '380.000đ',
              detail: 'Xốt ớt chuông đỏ Romesco Tây Ban Nha, ô-liu Kalamata & chanh vàng nướng',
            },
            {
              name: 'Khay Tapas Hoàng Hôn: Cold Cuts, Olives & Bánh Mì Focaccia Nóng',
              price: '450.000đ',
              detail: 'Hoàn hảo để nhâm nhi cho 2–4 người cùng rượu vang tự nhiên hoặc Sangria',
            },
            {
              name: 'Bình Sangria Trái Cây Tươi Nhiệt Đới / Aperol Spritz Thảo Mộc',
              price: '145.000đ / Ly',
              detail: 'Pha chế từ rượu vang Tây Ban Nha, cam vàng, đào tươi, quế hồi & hương thảo vườn nhà',
            },
          ],
          backgroundColor: '#FDFBF7',
          textColor: '#29201B',
          accentColor: '#C2410C',
        },
      },
      {
        type: 'HighlightFeatures3',
        props: {
          sectionId: 'highlights',
          heading: 'Điều Khiến Thực Khách Yêu Mê Mẩn Khu Vườn {{business.name}}',
          cards: [
            {
              title: 'Lò Nướng Củi Sồi Thủ Công Giữa Vườn',
              desc: 'Nhiệt độ vòm gạch 450°C nướng chín chiếc Pizza trong đúng 90 giây với lớp viền Leopard-spotted giòn rụm thơm hương khói gỗ sồi.',
            },
            {
              title: 'Nhà Kính Máy Lạnh & Sân Vườn Ngoài Trời',
              desc: 'Dù trời nắng trưa hay chiều gió mát, bạn đều có góc ngồi ngập ánh sáng tự nhiên bên hàng cây ô-liu và hồ nước.',
            },
            {
              title: 'Địa Điểm Lý Tưởng Tiệc Cưới Nhỏ & Cầu Hôn',
              desc: 'Không gian lãng mạn dưới hàng ngàn bóng đèn dây vàng ấm, thiết kế riêng kịch bản Bridal Shower, Sinh nhật & Intimate Wedding.',
            },
          ],
          backgroundColor: '#FAF1E8',
          textColor: '#29201B',
          accentColor: '#C2410C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'PricingComboComparison',
        props: {
          sectionId: 'pricing',
          eyebrow: 'TÍNH CHI PHÍ TIỆC SÂN VƯỜN · SINH NHẬT · INTIMATE WEDDING',
          heading: 'Dự toán ngân sách bao trọn góc vườn hoặc nhà kính cho buổi tiệc thân mật',
          subtitle:
            'Chọn số khách mời (10 – 80 khách) để xem chi phí trọn gói đồ ăn, đồ uống và trang trí hoa tươi phong cách Rustic Địa Trung Hải.',
          tier1Name: 'Brunch & Tea Party',
          tier1PricePerGuest: 390000,
          tier2Name: 'Sunset Tapas & Wood-Fired',
          tier2PricePerGuest: 590000,
          tier3Name: 'Intimate Garden Gala',
          tier3PricePerGuest: 890000,
          bonusThresholdNote:
            'Đoàn từ 15 khách: Tặng bảng Welcome gỗ thiết kế riêng, nến bàn tiệc dài & ưu đãi 15% gói Acoustic Band.',
          rows: [
            {
              feature: 'Khai vị & Bánh nướng lò củi',
              tier1: 'Salad vườn hữu cơ & Focaccia nướng nóng',
              tier2: 'Khay Tapas Địa Trung Hải & 3 vị Pizza Lò Củi',
              tier3: 'Quầy Canapé đón khách & Burrata Parma Ham'
            },
            {
              feature: 'Món chính phục vụ tại bàn',
              tier1: 'Tùy chọn 1 món Brunch + Pasta thủ công',
              tier2: 'Cá hồi nướng chanh vàng & Sườn nướng thảo mộc',
              tier3: 'Thăn bò Úc nướng củi sồi & Bạch tuộc Địa Trung Hải'
            },
            {
              feature: 'Tráng miệng & Bánh tiệc',
              tier1: 'Bánh Tiramisu & Trái cây tươi theo mùa',
              tier2: 'Bánh Tiramisu + Panna Cotta chanh dây',
              tier3: 'Tặng Bánh Kem Rustic 2 Tầng & Quầy Dessert Bar'
            },
            {
              feature: 'Không gian & Trang trí bàn dài',
              tier1: 'Khu Nhà kính sáng nắng + Hoa tươi nhỏ trên bàn',
              tier2: 'Khu Vườn Đèn Dây riêng + Bàn dài Rustic lá Olive',
              tier3: 'Bao trọn Sân Vườn + Cổng hoa tươi & Hệ thống âm thanh'
            },
            {
              feature: 'Đồ uống đi kèm',
              tier1: 'Specialty Coffee, Trà trái cây & Nước ép tươi',
              tier2: 'Tặng 01 ly Sangria / Cocktail hoàng hôn mỗi khách',
              tier3: 'Free-flow Sangria, Vang Ý & Craft Beer trong 2 giờ'
            },
          ],
          ctaLabel: 'Nhận kịch bản tiệc sân vườn',
          ctaHref: '#booking',
          backgroundColor: '#FDFBF7',
          textColor: '#29201B',
          accentColor: '#C2410C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'MediaStoryReel',
        props: {
          sectionId: 'gallery',
          eyebrow: 'BỐN KHUNG GIỜ TRONG KHU VƯỜN {{business.name}}',
          heading: 'Từ nắng sớm cà phê Brunch đến đêm nhạc Acoustic lung linh ánh đèn',
          subtitle:
            'Mỗi thời điểm trong ngày tại khu vườn lại mang một sắc thái quyến rũ hoàn toàn khác biệt.',
          chapters: [
            {
              episode: 'Khung 01 · 08:30 AM',
              duration: '01:20',
              title: 'Nắng sớm xuyên qua tán lá & mẻ bánh Sourdough vừa ra lò',
              story:
                'Hương cà phê Arabica rang mộc quyện cùng mùi bơ Pháp nướng giòn mở đầu một buổi sáng thư thái trên hiên vườn.',
              videoUrl: '',
              posterImage:
                'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1300&q=80',
            },
            {
              episode: 'Khung 02 · 12:15 PM',
              duration: '01:50',
              title: 'Ngọn lửa củi sồi 450°C và chiếc Pizza Burrata phồng giòn trong 90 giây',
              story:
                'Chiêm ngưỡng nghệ nhân xoay bột điệu nghệ và đưa bánh vào vòm lò gạch nóng rực ngay trước khu bàn sân vườn.',
              videoUrl: '',
              posterImage:
                'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1300&q=80',
            },
            {
              episode: 'Khung 03 · 05:15 PM',
              duration: '01:35',
              title: 'Golden Hour — Khi hoàng hôn nhuộm cam khu vườn & tiếng chạm ly Sangria',
              story:
                'Khung giờ đẹp nhất để chụp ảnh dưới nắng chiều vàng óng và tận hưởng ưu đãi Mua 1 Tặng 1 Cocktail thảo mộc.',
              videoUrl: '',
              posterImage:
                'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1300&q=80',
            },
            {
              episode: 'Khung 04 · 08:00 PM',
              duration: '02:15',
              title: 'Hàng ngàn ánh đèn dây thắp sáng & giai điệu Indie Acoustic mộc mạc',
              story:
                'Không gian biến thành ốc đảo hẹn hò lãng mạn bậc nhất thành phố cho những lời tỏ tình và tiệc kỷ niệm ấm áp.',
              videoUrl: '',
              posterImage:
                'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1300&q=80',
            },
          ],
          backgroundColor: '#221A16',
          textColor: '#FDFBF7',
          accentColor: '#FB923C',
        },
      },
      {
        type: 'TrustTestimonials',
        props: {
          sectionId: 'reviews',
          heading: 'Những Khoảnh Khắc Đáng Nhớ Của Thực Khách Tại Khu Vườn {{business.name}}',
          reviews: [
            {
              name: 'Chị Bảo Ngọc & Anh Minh Khôi — Intimate Wedding 45 khách',
              text: 'Tụi mình đã tổ chức tiệc báo hỷ tối Chủ Nhật dưới giàn đèn dây sân vườn của quán. Đẹp như một bộ phim Ý, đồ ăn nóng hổi ai cũng khen Pizza Burrata ngon xuất sắc!',
            },
            {
              name: 'Chị Claire Nguyễn — Art Director',
              text: 'Quán Brunch ruột của mình mỗi sáng cuối tuần! Ngồi trong nhà kính ngập nắng cây xanh, gọi đĩa Eggs Benedict với ly Cold Brew cam quế là nạp đầy cảm hứng.',
            },
            {
              name: 'Anh Gia Huy — Khách đặt bàn cầu hôn',
              text: 'Cảm ơn team {{business.name}} đã bí mật hỗ trợ mình chuẩn bị bàn góc vườn riêng, hoa tươi và nhờ ban nhạc Acoustic hát đúng bài kỷ niệm của hai đứa.',
            },
          ],
          backgroundColor: '#FAF1E8',
          textColor: '#29201B',
          accentColor: '#C2410C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'BookingSplitMap',
        props: {
          sectionId: 'booking',
          heading: 'Ghé Thăm Ốc Đảo Khu Vườn {{business.name}}',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          weekdayHours: 'Thứ 2 – Thứ 6: 08:00 – 22:30 (Brunch · Lunch · Sunset Dinner)',
          weekendHours: 'Thứ 7 – Chủ Nhật: 07:30 – 23:30 (Live Acoustic 19:30 – 21:45)',
          mapEmbedUrl:
            'https://www.openstreetmap.org/export/embed.html?bbox=106.698%2C10.771%2C106.708%2C10.778&layer=mapnik',
          backgroundColor: '#FDFBF7',
          textColor: '#29201B',
          accentColor: '#C2410C',
        },
      },
      {
        type: 'NewsFeaturedSplit',
        props: {
          sectionId: 'news',
          eyebrow: 'NHỊP SỐNG KHU VƯỜN & SỰ KIỆN CUỐI TUẦN',
          heading: 'Lịch Nhạc Acoustic, Sunset Hour & Workshop Tại {{business.name}}',
          subheading:
            'Theo dõi các hoạt động cuối tuần đầy cảm hứng dành cho cặp đôi, hội bạn và gia đình nhỏ.',
          featuredBadge: 'Tối Thứ Bảy & Chủ Nhật Tuần Này',
          featuredDate: '19:30 – 21:45 · Không phụ thu vé nhạc',
          featuredVenue: 'Sân Vườn Cây Ô-liu Ngoài Trời',
          featuredQuota: 'Bàn sân vườn thường kín sớm — Hãy giữ chỗ trước',
          featuredTitle: 'Đêm Nhạc Indie & Bossa Nova Dưới Ánh Đèn Vườn Cùng Sangria Tươi',
          featuredExcerpt:
            'Thả mình trong làn gió mát buổi tối, thưởng thức Pizza vừa ra khỏi lò củi thơm lừng và nhận ưu đãi Mua 2 Tặng 1 toàn bộ danh mục Sangria & Craft Cocktail cho bàn đặt trước.',
          featuredHighlights:
            'Không thu phụ phí âm nhạc Live Band | Miễn phí mang thú cưng nhỏ (Pet-friendly khu vườn ngoài trời) | Tặng bánh Tiramisu cho bàn kỷ niệm đặt trước qua {{business.phone}}',
          featuredImage:
            'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
          ctaLabel: 'Giữ Bàn Đêm Acoustic',
          ctaHref: '#booking',
          backgroundColor: '#FAF1E8',
          textColor: '#29201B',
          accentColor: '#C2410C',
          cardBgColor: '#FFFFFF',
        },
      },
      {
        type: 'FooterMultiColumn',
        props: {
          sectionId: 'footer',
          brandName: '{{business.name}}',
          aboutText:
            'Mediterranean Garden Bistro — All-Day Artisanal Brunch, Wood-Fired Napoli Pizza & Sunset Acoustic Cocktails.',
          address: '{{business.address}}',
          phone: '{{business.phone}}',
          email: '{{business.email}}',
          openHours: '08:00 – 23:00 Hàng ngày (Sunset Happy Hour 16:30 – 19:00)',
          copyright: '© 2026 {{business.name}} Garden Bistro & Lounge. Bảo lưu mọi quyền.',
          backgroundColor: '#1C1512',
          accentColor: '#FB923C',
          textColor: '#F5ECE6',
        },
      },
    ],
  },
];
