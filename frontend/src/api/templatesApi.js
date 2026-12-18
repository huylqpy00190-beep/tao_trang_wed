import axiosClient from './axiosClient.js';
import {
  RESTAURANT_FULL_PRESETS,
  buildPresetPageAst,
} from '../features/builder/store/restaurantPresets.js';

export const TEMPLATE_FILTER_TABS = [
  { id: 'all', label: 'Tất cả', industry: 'all', type: 'all' },
  { id: 'restaurant', label: 'Nhà hàng', industry: 'restaurant', type: 'all' },
  { id: 'salon', label: 'Salon & Spa', industry: 'salon', type: 'all' },
  { id: 'business', label: 'Doanh nghiệp', industry: 'business', type: 'all' },
  { id: 'custom', label: 'Mẫu của tôi', industry: 'all', type: 'custom' },
];

export const INDUSTRY_BADGES = {
  restaurant: {
    label: 'Nhà hàng',
    className: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  },
  salon: {
    label: 'Salon & Spa',
    className: 'border-pink-500/40 bg-pink-500/15 text-pink-300',
  },
  business: {
    label: 'Doanh nghiệp',
    className: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
  },
};

const RESTAURANT_FALLBACK_TEMPLATES = RESTAURANT_FULL_PRESETS.map((preset) => ({
  id: preset.id,
  name: preset.name,
  description: preset.description,
  industry: 'restaurant',
  theme_mode: preset.themeMode || 'light',
  thumbnail_url: preset.thumbnail,
  is_system: true,
  global_config: preset.globalConfig,
  pages_json: [
    {
      name: 'Home',
      slug: '/',
      root_node_id: 'root',
      nodes_json: buildPresetPageAst(preset),
    },
  ],
}));

const OTHER_FALLBACK_TEMPLATES = [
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
              brandName: '{{business.name}}',
              logoUrl: '{{business.logo_url}}',
              menuItems: [
                { label: 'Trang chủ', href: '/' },
                { label: 'Liệu trình', href: '#pricing' },
                { label: 'Lookbook', href: '#gallery' },
                { label: 'Khách hàng', href: '#reviews' },
              ],
              ctaLabel: 'Đặt lịch: {{business.phone}}',
              ctaHref: '#pricing',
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
              accentColor: '#db2777',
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
              sectionId: 'highlights',
              heading: 'Trải Nghiệm Chăm Sóc Độc Bản Tại {{business.name}}',
              cards: [
                {
                  title: 'Mỹ Phẩm Hữu Cơ Thuần Chay',
                  desc: '100% tinh chất thảo mộc thiên nhiên nhập khẩu châu Âu, an toàn cho cả làn da nhạy cảm nhất.',
                },
                {
                  title: 'Chuyên Viên Tay Nghề Cao',
                  desc: 'Đội ngũ Stylist & Therapist trên 8 năm kinh nghiệm, tư vấn phác đồ cá nhân hóa 1:1.',
                },
                {
                  title: 'Phòng Trị Liệu Hương Tinh Dầu',
                  desc: 'Không gian yên tĩnh tuyệt đối với âm nhạc thiền định và trà hoa cúc thảo mộc chào đón.',
                },
              ],
              accentColor: '#db2777',
              backgroundColor: '#fdf2f8',
              textColor: '#1e293b',
              cardBgColor: '#ffffff',
            },
            childrenIds: [],
          },
          pricing_1: {
            id: 'pricing_1',
            parentId: 'root',
            type: 'PricingSetMenu3',
            props: {
              sectionId: 'pricing',
              heading: 'Bảng Giá Gói Liệu Trình Nổi Bật Tại {{business.name}}',
              subheading: 'Ưu đãi giảm 15% cho khách hàng lần đầu đặt lịch trực tuyến.',
              tiers: [
                {
                  name: 'Gội Đầu Dưỡng Sinh Thảo Dược',
                  price: '290.000đ',
                  unit: '/ buổi',
                  items: 'Gội canh thảo mộc 12 vị nấu tươi | Massage cổ vai gáy đá nóng 45 phút | Ngâm chân muối hồng Himalaya',
                  featured: false,
                },
                {
                  name: 'Combo Tái Tạo Da & Thư Giãn Toàn Thân',
                  price: '890.000đ',
                  unit: '/ gói',
                  items: 'Soi da chuyên sâu & Cấp ẩm Collagen tươi | Massage Body tinh dầu hoa hồng 60 phút | Đắp mặt nạ vàng 24K | Tặng trà dưỡng nhan',
                  featured: true,
                },
                {
                  name: 'Tạo Kiểu & Phục Hồi Tóc Keratin',
                  price: '1.350.000đ',
                  unit: '/ gói',
                  items: 'Thiết kế kiểu tóc cùng Master Stylist | Hấp phục hồi Keratin chuyên sâu | Tinh dầu dưỡng bóng mượt chuẩn Salon',
                  featured: false,
                },
              ],
              accentColor: '#db2777',
              backgroundColor: '#ffffff',
              textColor: '#1e293b',
              cardBgColor: '#fdf2f8',
              featuredCardBgColor: '#500724',
            },
            childrenIds: [],
          },
          mosaic_1: {
            id: 'mosaic_1',
            parentId: 'root',
            type: 'Mosaic5',
            props: {
              sectionId: 'gallery',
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
              textColor: '#1e293b',
            },
            childrenIds: [],
          },
          reviews_1: {
            id: 'reviews_1',
            parentId: 'root',
            type: 'TrustTestimonials',
            props: {
              sectionId: 'reviews',
              heading: 'Khách Hàng Yêu Mến {{business.name}}',
              reviews: [
                {
                  name: 'Chị Minh Anh — Khách hàng VIP',
                  text: 'Không gian thơm dịu nhẹ bước vào đã thấy thư thái. Liệu trình cổ vai gáy và chăm sóc da làm xong da căng bóng rõ rệt.',
                },
                {
                  name: 'Chị Bảo Trân — Beauty Blogger',
                  text: 'Stylist tư vấn kiểu tóc rất hợp khuôn mặt, thuốc uốn nhuộm xịn không hề có mùi hắc và tóc cực kỳ mềm mượt.',
                },
                {
                  name: 'Chị Thanh Thảo — Nhân viên ngân hàng',
                  text: 'Cuối tuần nào mình cũng đặt lịch qua hotline {{business.phone}}, nhân viên chu đáo và đúng giờ tuyệt đối.',
                },
              ],
              accentColor: '#db2777',
              backgroundColor: '#ffffff',
              textColor: '#1e293b',
              cardBgColor: '#fdf2f8',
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
              brandName: '{{business.name}}',
              logoUrl: '{{business.logo_url}}',
              menuItems: [
                { label: 'Trang chủ', href: '/' },
                { label: 'Giải pháp', href: '#highlights' },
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
              ctaUrl: '#highlights',
              ctaColor: '#2563eb',
              accentColor: '#2563eb',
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
              stats: [
                { num: '10+ Năm', label: 'Kinh Nghiệm Tư Vấn B2B' },
                { num: '380+', label: 'Dự Án Triển Khai Thành Công' },
                { num: '98.5%', label: 'Đối Tác Hài Lòng & Tái Ký' },
                { num: '24/7', label: 'Đội Ngũ Chuyên Gia Hỗ Trợ' },
              ],
              backgroundColor: '#1e293b',
              accentColor: '#38bdf8',
              textColor: '#f8fafc',
            },
            childrenIds: [],
          },
          features_1: {
            id: 'features_1',
            parentId: 'root',
            type: 'HighlightFeatures3',
            props: {
              sectionId: 'highlights',
              heading: 'Năng Lực Cốt Lõi Của {{business.name}}',
              cards: [
                {
                  title: 'Tư Vấn Chiến Lược & Quy Trình',
                  desc: 'Phân tích dữ liệu chuyên sâu, thiết kế lộ trình tối ưu hóa hiệu suất vận hành cho doanh nghiệp.',
                },
                {
                  title: 'Giải Pháp Công Nghệ Tùy Biến',
                  desc: 'Xây dựng nền tảng số tốc độ cao, bảo mật chuẩn quốc tế và dễ dàng mở rộng quy mô.',
                },
                {
                  title: 'Đồng Hành Tăng Trưởng Dài Hạn',
                  desc: 'Cam kết KPI minh bạch, đào tạo chuyển giao và hỗ trợ kỹ thuật trực tiếp tận nơi.',
                },
              ],
              accentColor: '#38bdf8',
              backgroundColor: '#0b1120',
              textColor: '#f8fafc',
              cardBgColor: '#1e293b',
            },
            childrenIds: [],
          },
          mosaic_1: {
            id: 'mosaic_1',
            parentId: 'root',
            type: 'Mosaic5',
            props: {
              sectionId: 'gallery',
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
              textColor: '#f8fafc',
            },
            childrenIds: [],
          },
          footer_1: {
            id: 'footer_1',
            parentId: 'root',
            type: 'FooterMultiColumn',
            props: {
              sectionId: 'contact',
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

/**
 * 11 Mẫu dự phòng phía Client (9 Mẫu Nhà Hàng 11 Khối + 2 Mẫu Đa Ngành) khi chạy Frontend độc lập chưa kết nối MySQL
 */
export const FALLBACK_TEMPLATES = [
  ...RESTAURANT_FALLBACK_TEMPLATES,
  ...OTHER_FALLBACK_TEMPLATES,
];

export const templatesApi = {
  list: ({ industry = 'all', type = 'all' } = {}) => {
    const params = new URLSearchParams();
    if (industry && industry !== 'all') params.set('industry', industry);
    if (type && type !== 'all') params.set('type', type);
    const qs = params.toString();
    return axiosClient.get(`/templates${qs ? `?${qs}` : ''}`);
  },

  saveAsTemplate: (payload) => axiosClient.post('/templates', payload),

  applyTemplate: (templateId, payload) =>
    axiosClient.post(`/templates/${encodeURIComponent(templateId)}/apply`, payload),

  remove: (templateId) => axiosClient.delete(`/templates/${encodeURIComponent(templateId)}`),
};
