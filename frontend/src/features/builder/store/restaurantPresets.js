import { getBlockDefinition } from '../../../registry/index.js';

function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Xây dựng cây Normalized JSON AST hoàn chỉnh từ danh sách các mã khối Section (Header -> Footer)
 */
export function buildPageAstFromBlockTypes(blockTypes = []) {
  const nodes = {
    root: {
      id: 'root',
      type: 'Container',
      parentId: null,
      props: {
        paddingY: 0,
        paddingX: 0,
        backgroundColor: '#ffffff',
        maxWidth: '100%',
      },
      childrenIds: [],
    },
  };

  blockTypes.forEach((type, idx) => {
    const def = getBlockDefinition(type);
    if (!def) return;
    const nodeId = `node_${type.toLowerCase()}_${idx + 1}`;
    nodes[nodeId] = {
      id: nodeId,
      type,
      parentId: 'root',
      props: cloneDeep(def.defaultProps || {}),
      childrenIds: [],
    };
    nodes.root.childrenIds.push(nodeId);
  });

  return nodes;
}

/**
 * 3 Bộ Mẫu Trang Web Nhà Hàng Hoàn Chỉnh từ Header (01) đến Footer (10)
 * Giúp người dùng xem ngay sự kết hợp của cả 30 khối giao diện!
 */
export const RESTAURANT_FULL_PRESETS = [
  {
    id: 'preset_bistro_classic',
    name: 'Mẫu 1 · Bistro & Steakhouse (Đầy đủ 01→10)',
    blocks: [
      'NavDoubleBar',        // 01 · Điều hướng (Mẫu 2 Tầng)
      'HeroSplit',           // 02 · Banner đầu (Mẫu Chia đôi 50/50)
      'MenuGridCards',       // 03 · Thực đơn (Mẫu Lưới thẻ món ăn)
      'HighlightFeatures3',  // 04 · Điểm nhấn (Mẫu 3 Giá trị cốt lõi)
      'PricingSetMenu3',     // 05 · Bảng giá (Mẫu 3 Gói Set Menu)
      'Mosaic5',             // 06 · Ảnh & Video (Mẫu Lưới 5 ảnh Mosaik)
      'TrustTestimonials',   // 07 · Uy tín & FAQ (Mẫu Cảm nhận 5 sao)
      'TrustFaqAccordion',   // 07 · Uy tín & FAQ (Mẫu Hỏi đáp đặt bàn)
      'BookingTableForm',    // 08 · Đặt lịch & Map (Mẫu Form đặt bàn)
      'BookingSplitMap',     // 08 · Đặt lịch & Map (Mẫu Giờ mở cửa & Map)
      'NewsEvents3',         // 09 · Tin tức & Sự kiện (Mẫu Lưới 3 tin)
      'FooterMultiColumn',   // 10 · Footer (Mẫu Footer 4 cột)
    ],
  },
  {
    id: 'preset_fine_dining',
    name: 'Mẫu 2 · Fine Dining & Wine Bar Luxury',
    blocks: [
      'NavFloatingPill',      // 01 · Điều hướng (Mẫu Viên nổi Luxury)
      'HeroLuxuryBooking',    // 02 · Banner đầu (Mẫu Fine Dining + Thanh đặt bàn)
      'MenuCategoryTabs',     // 03 · Thực đơn (Mẫu Phân nhóm theo Tab)
      'HighlightChefStory',   // 04 · Điểm nhấn (Mẫu Câu chuyện Bếp trưởng)
      'HighlightStatsCounter',// 04 · Điểm nhấn (Mẫu Dải con số ấn tượng)
      'PricingPrivateEvent',  // 05 · Bảng giá (Mẫu Gói tiệc VIP & Sự kiện)
      'GalleryFilmstrip',     // 06 · Ảnh & Video (Mẫu 3 Khung vòm kiến trúc)
      'TrustAwardsPress',     // 07 · Uy tín & FAQ (Mẫu Giải thưởng Michelin)
      'BookingVipBanner',     // 08 · Đặt lịch & Map (Mẫu Hotline ưu đãi VIP)
      'NewsEventSchedule',    // 09 · Tin tức & Sự kiện (Mẫu Lịch sự kiện đêm nhạc)
      'FooterDefault',        // 10 · Footer (Mẫu Tối giản sang trọng)
    ],
  },
  {
    id: 'preset_family_buffet',
    name: 'Mẫu 3 · Nhà Hàng Gia Đình & Buffet Hải Sản',
    blocks: [
      'NavClassic',           // 01 · Điều hướng (Mẫu Cổ điển Sticky)
      'HeroBanner',           // 02 · Banner đầu (Mẫu Toàn cảnh Fullscreen)
      'MenuClassicList',      // 03 · Thực đơn (Mẫu Âu 2 cột chấm dòng)
      'HighlightFeatures3',   // 04 · Điểm nhấn (Mẫu 3 Giá trị cốt lõi)
      'PricingBuffetTiers',   // 05 · Bảng giá (Mẫu Vé Buffet ngang so sánh)
      'VideoEmbed',           // 06 · Ảnh & Video (Mẫu Video không gian bếp)
      'TrustTestimonials',    // 07 · Uy tín & FAQ (Mẫu Đánh giá thực khách)
      'BookingTableForm',     // 08 · Đặt lịch & Map (Mẫu Form đặt bàn)
      'NewsFeaturedSplit',    // 09 · Tin tức & Sự kiện (Mẫu Tin tiêu điểm)
      'FooterNewsletter',     // 10 · Footer (Mẫu Bản tin & MXH)
    ],
  },
];
