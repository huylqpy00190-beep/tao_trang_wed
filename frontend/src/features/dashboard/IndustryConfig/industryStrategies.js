/**
 * Strategy Pattern cho Cấu hình Ngành nghề (Industry Strategy)
 * Mỗi Strategy đóng gói độc lập:
 * - Thông tin hiển thị ngành nghề (label, badgeColor, description)
 * - Danh sách Menu gợi ý trên Sidebar (suggestedSidebarMenus)
 * - Danh sách liên kết thanh điều hướng website (defaultNavItems & ctaLabel)
 * - Nội dung HeroBanner gợi ý theo đặc thù ngành
 */

const restaurantStrategy = {
  id: 'restaurant',
  label: 'Nhà hàng & Ẩm thực',
  shortLabel: 'Nhà hàng',
  badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  accentColor: '#d97706',
  description: 'Tối ưu cho nhà hàng, quán cafe, bistro với thực đơn món ăn, đặt bàn và không gian ẩm thực.',
  ctaLabel: 'Đặt bàn: {{business.phone}}',
  ctaHref: '#booking',
  suggestedSidebarMenus: [
    { id: 'menu-dishes', label: 'Thực đơn & Món đặc trưng', slug: '/menu', tag: 'F&B Core' },
    { id: 'table-booking', label: 'Đặt bàn trực tuyến', slug: '/booking', tag: 'Booking' },
    { id: 'ambiance-gallery', label: 'Không gian & Bếp trưởng', slug: '/gallery', tag: 'Gallery' },
    { id: 'food-vouchers', label: 'Ưu đãi & Combo Tiệc', slug: '/promotions', tag: 'Promo' },
  ],
  defaultNavItems: [
    { label: 'Trang chủ', href: '/' },
    { label: 'Thực đơn', href: '/menu' },
    { label: 'Đặt bàn', href: '/booking' },
    { label: 'Không gian', href: '/gallery' },
  ],
  heroPreset: {
    title: 'Trải nghiệm ẩm thực tinh tế tại {{business.name}}',
    subtitle: 'Hương vị độc bản trong không gian ấm cúng tại {{business.address}}.',
    backgroundImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Xem thực đơn & Đặt bàn',
  },
};

const salonStrategy = {
  id: 'salon',
  label: 'Salon & Spa Làm đẹp',
  shortLabel: 'Salon & Spa',
  badgeClass: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
  accentColor: '#db2777',
  description: 'Thiết kế riêng cho Hair Salon, Nail, Spa chăm sóc da với bảng giá liệu trình và đặt lịch chuyên viên.',
  ctaLabel: 'Đặt lịch hẹn: {{business.phone}}',
  ctaHref: '#booking',
  suggestedSidebarMenus: [
    { id: 'spa-services', label: 'Bảng giá Dịch vụ & Liệu trình', slug: '/services', tag: 'Services' },
    { id: 'stylist-booking', label: 'Đặt lịch hẹn Chuyên viên', slug: '/booking', tag: 'Booking' },
    { id: 'beauty-lookbook', label: 'Lookbook & Kết quả khách hàng', slug: '/lookbook', tag: 'Gallery' },
    { id: 'vip-membership', label: 'Thẻ thành viên & Ưu đãi Spa', slug: '/membership', tag: 'Loyalty' },
  ],
  defaultNavItems: [
    { label: 'Trang chủ', href: '/' },
    { label: 'Liệu trình & Giá', href: '/services' },
    { label: 'Đặt lịch hẹn', href: '/booking' },
    { label: 'Lookbook', href: '/lookbook' },
  ],
  heroPreset: {
    title: 'Đánh thức vẻ đẹp rạng rỡ tại {{business.name}}',
    subtitle: 'Liệu trình chăm sóc chuyên sâu chuẩn quốc tế — {{business.address}}.',
    backgroundImage:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Đặt lịch chăm sóc ngay',
  },
};

const corporateBusinessStrategy = {
  id: 'business',
  label: 'Doanh nghiệp & Dịch vụ',
  shortLabel: 'Doanh nghiệp',
  badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  accentColor: '#2563eb',
  description: 'Phù hợp cho công ty, agency, văn phòng tư vấn B2B với hồ sơ năng lực, dự án và nhận báo giá.',
  ctaLabel: 'Liên hệ tư vấn: {{business.phone}}',
  ctaHref: '#contact',
  suggestedSidebarMenus: [
    { id: 'corp-solutions', label: 'Giải pháp & Dịch vụ trọng tâm', slug: '/solutions', tag: 'Solutions' },
    { id: 'case-studies', label: 'Dự án tiêu biểu (Case Studies)', slug: '/projects', tag: 'Portfolio' },
    { id: 'about-team', label: 'Hồ sơ năng lực & Đội ngũ', slug: '/about', tag: 'Company' },
    { id: 'quote-contact', label: 'Yêu cầu Báo giá & Hợp tác', slug: '/contact', tag: 'Lead' },
  ],
  defaultNavItems: [
    { label: 'Trang chủ', href: '/' },
    { label: 'Giải pháp', href: '/solutions' },
    { label: 'Dự án', href: '/projects' },
    { label: 'Liên hệ', href: '/contact' },
  ],
  heroPreset: {
    title: 'Đồng hành nâng tầm tăng trưởng cùng {{business.name}}',
    subtitle: 'Giải pháp chuyên nghiệp, tận tâm cho đối tác — Trụ sở: {{business.address}}.',
    backgroundImage:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
    ctaText: 'Nhận tư vấn giải pháp',
  },
};

/**
 * Context Map tra cứu Strategy theo mã ngành nghề O(1)
 */
export const INDUSTRY_STRATEGIES = {
  restaurant: restaurantStrategy,
  salon: salonStrategy,
  business: corporateBusinessStrategy,
};

export const INDUSTRY_OPTIONS = Object.values(INDUSTRY_STRATEGIES);

/**
 * Resolver trả về Strategy tương ứng với mã ngành nghề (mặc định fallback về `restaurant`)
 */
export function getIndustryStrategy(industryCode) {
  return INDUSTRY_STRATEGIES[industryCode] || INDUSTRY_STRATEGIES.restaurant;
}
