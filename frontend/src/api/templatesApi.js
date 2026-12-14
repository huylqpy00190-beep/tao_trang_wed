import axiosClient from './axiosClient.js';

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

/**
 * 4 Mẫu dự phòng phía Client khi chạy Frontend độc lập chưa kết nối MySQL
 */
export const FALLBACK_TEMPLATES = [
  {
    id: 'tpl-restaurant-bistro-dark',
    name: 'Nhà hàng Bistro (Tông tối)',
    description:
      'Phong cách Fine Dining & Wine Bistro huyền bí với tông nền đen-xanh than kết hợp điểm nhấn vàng hổ phách sang trọng.',
    industry: 'restaurant',
    theme_mode: 'dark',
    thumbnail_url:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: { primaryColor: '#f59e0b', fontFamily: 'Georgia', themeMode: 'dark' },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: { id: 'root', type: 'Container', props: { backgroundColor: '#0f172a' }, childrenIds: ['nav_1', 'hero_1', 'mosaic_1', 'footer_1'] },
          nav_1: { id: 'nav_1', parentId: 'root', type: 'NavClassic', props: { brandName: '{{business.name}}', logoUrl: '{{business.logo_url}}', ctaLabel: 'Đặt bàn: {{business.phone}}', backgroundColor: '#0f172a', textColor: '#f8fafc', accentColor: '#f59e0b' }, childrenIds: [] },
          hero_1: { id: 'hero_1', parentId: 'root', type: 'HeroBanner', props: { title: 'Đêm Tiệc Ánh Nến & Rượu Vang Tinh Tuyển Tại {{business.name}}', subtitle: 'Không gian Fine Dining sang trọng tại {{business.address}}.', backgroundImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80', overlayOpacity: 65, ctaText: 'Giữ bàn tối nay', ctaColor: '#f59e0b', paddingY: 120 }, childrenIds: [] },
          mosaic_1: { id: 'mosaic_1', parentId: 'root', type: 'Mosaic5', props: { heading: 'Không Gian & Món Đặc Sản {{business.name}}', backgroundColor: '#111827', gap: 16, borderRadius: 18 }, childrenIds: [] },
          footer_1: { id: 'footer_1', parentId: 'root', type: 'FooterMultiColumn', props: { brandName: '{{business.name}}', address: '{{business.address}}', phone: '{{business.phone}}', backgroundColor: '#020617', accentColor: '#f59e0b' }, childrenIds: [] },
        },
      },
    ],
  },
  {
    id: 'tpl-restaurant-culinary-light',
    name: 'Nhà hàng Ẩm thực (Tông sáng)',
    description:
      'Giao diện tươi sáng, ấm áp với nền kem thanh lịch, làm nổi bật hình ảnh món ăn rực rỡ và thực đơn gia đình.',
    industry: 'restaurant',
    theme_mode: 'light',
    thumbnail_url:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: { primaryColor: '#d97706', fontFamily: 'Inter', themeMode: 'light' },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: { id: 'root', type: 'Container', props: { backgroundColor: '#ffffff' }, childrenIds: ['nav_1', 'hero_1', 'mosaic_1', 'footer_1'] },
          nav_1: { id: 'nav_1', parentId: 'root', type: 'NavClassic', props: { brandName: '{{business.name}}', logoUrl: '{{business.logo_url}}', ctaLabel: 'Gọi {{business.phone}}', backgroundColor: '#ffffff', textColor: '#0f172a', accentColor: '#d97706' }, childrenIds: [] },
          hero_1: { id: 'hero_1', parentId: 'root', type: 'HeroBanner', props: { title: 'Bữa Ngon Sum Họp Đậm Đà Hương Vị Tại {{business.name}}', subtitle: 'Nguyên liệu tươi sạch mỗi sớm mai tại {{business.address}}.', backgroundImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80', overlayOpacity: 45, ctaText: 'Xem thực đơn & Đặt bàn', ctaColor: '#d97706', paddingY: 112 }, childrenIds: [] },
          mosaic_1: { id: 'mosaic_1', parentId: 'root', type: 'Mosaic5', props: { heading: 'Góc Sáng Xanh Mát & Bàn Tiệc {{business.name}}', backgroundColor: '#ffffff', gap: 16, borderRadius: 16 }, childrenIds: [] },
          footer_1: { id: 'footer_1', parentId: 'root', type: 'FooterDefault', props: { copyright: '© 2026 {{business.name}} — {{business.address}} | {{business.phone}}', backgroundColor: '#0f172a' }, childrenIds: [] },
        },
      },
    ],
  },
  {
    id: 'tpl-salon-spa-luxury',
    name: 'Salon & Spa Cao cấp',
    description:
      'Thiết kế thanh nhã với sắc hồng phấn – trắng tinh khôi cho Hair Salon, Clinic & Wellness Spa.',
    industry: 'salon',
    theme_mode: 'light',
    thumbnail_url:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: { primaryColor: '#db2777', fontFamily: 'Inter', themeMode: 'light' },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: { id: 'root', type: 'Container', props: { backgroundColor: '#ffffff' }, childrenIds: ['nav_1', 'hero_1', 'mosaic_1', 'footer_1'] },
          nav_1: { id: 'nav_1', parentId: 'root', type: 'NavClassic', props: { brandName: '{{business.name}}', logoUrl: '{{business.logo_url}}', ctaLabel: 'Đặt lịch: {{business.phone}}', backgroundColor: '#ffffff', textColor: '#1e293b', accentColor: '#db2777' }, childrenIds: [] },
          hero_1: { id: 'hero_1', parentId: 'root', type: 'HeroBanner', props: { title: 'Đánh Thức Vẻ Đẹp Tự Nhiên Tại {{business.name}}', subtitle: 'Liệu trình chăm sóc da, tóc & thảo mộc chuẩn quốc tế tại {{business.address}}.', backgroundImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80', overlayOpacity: 50, ctaText: 'Đặt lịch hẹn chuyên viên', ctaColor: '#db2777', paddingY: 120 }, childrenIds: [] },
          mosaic_1: { id: 'mosaic_1', parentId: 'root', type: 'Mosaic5', props: { heading: 'Không Gian Thư Giãn & Lookbook {{business.name}}', backgroundColor: '#fdf2f8', gap: 16, borderRadius: 20 }, childrenIds: [] },
          footer_1: { id: 'footer_1', parentId: 'root', type: 'FooterDefault', props: { copyright: '© 2026 {{business.name}} Spa & Salon — {{business.address}} | {{business.phone}}', backgroundColor: '#1e1b4b' }, childrenIds: [] },
        },
      },
    ],
  },
  {
    id: 'tpl-business-agency-modern',
    name: 'Doanh nghiệp & Agency Hiện đại',
    description:
      'Bố cục chuẩn B2B Corporate & Creative Agency với tông màu xanh Navy công nghệ, trình bày giải pháp và dự án.',
    industry: 'business',
    theme_mode: 'dark',
    thumbnail_url:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    is_system: true,
    global_config: { primaryColor: '#2563eb', fontFamily: 'Inter', themeMode: 'dark' },
    pages_json: [
      {
        name: 'Home',
        slug: '/',
        root_node_id: 'root',
        nodes_json: {
          root: { id: 'root', type: 'Container', props: { backgroundColor: '#0f172a' }, childrenIds: ['nav_1', 'hero_1', 'mosaic_1', 'footer_1'] },
          nav_1: { id: 'nav_1', parentId: 'root', type: 'NavClassic', props: { brandName: '{{business.name}}', logoUrl: '{{business.logo_url}}', ctaLabel: 'Tư vấn: {{business.phone}}', backgroundColor: '#0f172a', textColor: '#f8fafc', accentColor: '#2563eb' }, childrenIds: [] },
          hero_1: { id: 'hero_1', parentId: 'root', type: 'HeroBanner', props: { title: 'Kiến Tạo Chuyển Đổi Số & Tăng Trưởng Bền Vững Cùng {{business.name}}', subtitle: 'Đối tác chiến lược cung cấp giải pháp toàn diện — Trụ sở: {{business.address}}.', backgroundImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80', overlayOpacity: 68, ctaText: 'Nhận hồ sơ năng lực & Báo giá', ctaColor: '#2563eb', align: 'left', paddingY: 124 }, childrenIds: [] },
          mosaic_1: { id: 'mosaic_1', parentId: 'root', type: 'Mosaic5', props: { heading: 'Môi Trường Làm Việc & Dự Án Tiêu Biểu {{business.name}}', backgroundColor: '#0f172a', gap: 16, borderRadius: 16 }, childrenIds: [] },
          footer_1: { id: 'footer_1', parentId: 'root', type: 'FooterMultiColumn', props: { brandName: '{{business.name}}', address: '{{business.address}}', phone: '{{business.phone}}', backgroundColor: '#020617', accentColor: '#38bdf8' }, childrenIds: [] },
        },
      },
    ],
  },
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
