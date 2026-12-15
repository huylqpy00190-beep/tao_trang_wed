// 01 · Điều hướng
import NavClassic from './blocks/navigation/NavClassic.jsx';
import { NavClassicConfig } from './blocks/navigation/NavClassic.config.js';
import NavDoubleBar, { NavDoubleBarConfig } from './blocks/navigation/NavDoubleBar.jsx';
import NavFloatingPill, { NavFloatingPillConfig } from './blocks/navigation/NavFloatingPill.jsx';

// 02 · Banner đầu
import HeroBanner from './blocks/banners/HeroBanner.jsx';
import { HeroBannerConfig } from './blocks/banners/HeroBanner.config.js';
import HeroSplit, { HeroSplitConfig } from './blocks/banners/HeroSplit.jsx';
import HeroLuxuryBooking, { HeroLuxuryBookingConfig } from './blocks/banners/HeroLuxuryBooking.jsx';

// 03 · Giới thiệu nhà hàng (About)
import AboutSplitStory, { AboutSplitStoryConfig } from './blocks/about/AboutSplitStory.jsx';
import AboutEditorialCards, { AboutEditorialCardsConfig } from './blocks/about/AboutEditorialCards.jsx';
import AboutFullBleedStory, { AboutFullBleedStoryConfig } from './blocks/about/AboutFullBleedStory.jsx';

// 04 · Thực đơn & Cửa hàng
import MenuGridCards, { MenuGridCardsConfig } from './blocks/menu/MenuGridCards.jsx';
import MenuClassicList, { MenuClassicListConfig } from './blocks/menu/MenuClassicList.jsx';
import MenuCategoryTabs, { MenuCategoryTabsConfig } from './blocks/menu/MenuCategoryTabs.jsx';

// 05 · Điểm nhấn
import HighlightFeatures3, { HighlightFeatures3Config } from './blocks/highlights/HighlightFeatures3.jsx';
import HighlightChefStory, { HighlightChefStoryConfig } from './blocks/highlights/HighlightChefStory.jsx';
import HighlightStatsCounter, { HighlightStatsCounterConfig } from './blocks/highlights/HighlightStatsCounter.jsx';

// 06 · Bảng giá
import PricingSetMenu3, { PricingSetMenu3Config } from './blocks/pricing/PricingSetMenu3.jsx';
import PricingBuffetTiers, { PricingBuffetTiersConfig } from './blocks/pricing/PricingBuffetTiers.jsx';
import PricingPrivateEvent, { PricingPrivateEventConfig } from './blocks/pricing/PricingPrivateEvent.jsx';

// 07 · Ảnh & Video
import Mosaic5 from './blocks/gallery/Mosaic5.jsx';
import { Mosaic5Config } from './blocks/gallery/Mosaic5.config.js';
import VideoEmbed from './blocks/media/VideoEmbed.jsx';
import { VideoEmbedConfig } from './blocks/media/VideoEmbed.config.js';
import GalleryFilmstrip, { GalleryFilmstripConfig } from './blocks/gallery/GalleryFilmstrip.jsx';

// 08 · Uy tín & FAQ
import TrustTestimonials, { TrustTestimonialsConfig } from './blocks/trust/TrustTestimonials.jsx';
import TrustFaqAccordion, { TrustFaqAccordionConfig } from './blocks/trust/TrustFaqAccordion.jsx';
import TrustAwardsPress, { TrustAwardsPressConfig } from './blocks/trust/TrustAwardsPress.jsx';

// 09 · Đặt lịch & Map
import BookingTableForm, { BookingTableFormConfig } from './blocks/booking/BookingTableForm.jsx';
import BookingSplitMap, { BookingSplitMapConfig } from './blocks/booking/BookingSplitMap.jsx';
import BookingVipBanner, { BookingVipBannerConfig } from './blocks/booking/BookingVipBanner.jsx';

// 10 · Tin tức & Sự kiện
import NewsEvents3, { NewsEvents3Config } from './blocks/footer/NewsEvents3.jsx';
import NewsFeaturedSplit, { NewsFeaturedSplitConfig } from './blocks/news/NewsFeaturedSplit.jsx';
import NewsEventSchedule, { NewsEventScheduleConfig } from './blocks/news/NewsEventSchedule.jsx';

// 11 · Footer
import FooterMultiColumn, { FooterMultiColumnConfig } from './blocks/footer/FooterMultiColumn.jsx';
import FooterNewsletter, { FooterNewsletterConfig } from './blocks/footer/FooterNewsletter.jsx';
import FooterDefault from './blocks/footer/FooterDefault.jsx';
import { FooterDefaultConfig } from './blocks/footer/FooterDefault.config.js';

// Chia cột & Thành phần cơ bản (Primitives)
import Container, { ContainerConfig } from './primitives/Container.jsx';
import Columns, { ColumnsConfig } from './primitives/Columns.jsx';
import Text, { TextConfig } from './primitives/Text.jsx';
import Button, { ButtonConfig } from './primitives/Button.jsx';
import Image, { ImageConfig } from './primitives/Image.jsx';

/**
 * 11 Danh mục Section chuẩn từ Header (01) đến Footer (11) cho trang web Nhà hàng
 */
export const SECTION_CATEGORIES = [
  { id: '01_navigation', label: '01 · Điều hướng' },
  { id: '02_banners', label: '02 · Banner đầu' },
  { id: '03_about', label: '03 · Giới thiệu nhà hàng' },
  { id: '04_menu', label: '04 · Thực đơn & Cửa hàng' },
  { id: '05_highlights', label: '05 · Điểm nhấn' },
  { id: '06_pricing', label: '06 · Bảng giá' },
  { id: '07_media', label: '07 · Ảnh & Video' },
  { id: '08_trust', label: '08 · Uy tín & FAQ' },
  { id: '09_booking', label: '09 · Đặt lịch & Map' },
  { id: '10_news', label: '10 · Tin tức & Sự kiện' },
  { id: '11_footer', label: '11 · Footer' },
];

export const PRIMITIVE_CATEGORIES = [
  { id: 'columns_layout', label: 'Khung & Chia cột' },
  { id: 'primitives', label: 'Thành phần cơ bản' },
];

export const REGISTRY_CATEGORIES = [...SECTION_CATEGORIES, ...PRIMITIVE_CATEGORIES];

function createRegistryItem(config, Component, meta = {}) {
  const categoryId = meta.category || config.category || 'primitives';
  const categoryObj = REGISTRY_CATEGORIES.find((c) => c.id === categoryId) || {
    id: categoryId,
    label: categoryId,
  };

  return {
    type: config.type,
    category: categoryId,
    categoryLabel: categoryObj.label,
    variantCode: meta.variantCode || config.variantCode || config.label,
    iconName: meta.iconName || config.iconName || 'Box',
    label: meta.label || config.label,
    isContainer: Boolean(config.isContainer),
    Component,
    defaultProps: config.defaultProps || {},
    inspectorSchema: config.inspectorSchema || [],
  };
}

export const COMPONENT_REGISTRY = {
  // =========================================================================
  // 01 · ĐIỀU HƯỚNG (3 MẪU)
  // =========================================================================
  NavClassic: createRegistryItem(NavClassicConfig, NavClassic, {
    category: '01_navigation',
    variantCode: '01 · Cổ điển',
    iconName: 'Menu',
    label: '01 · Điều Hướng Cổ Điển',
  }),
  NavDoubleBar: createRegistryItem(NavDoubleBarConfig, NavDoubleBar, {
    category: '01_navigation',
  }),
  NavFloatingPill: createRegistryItem(NavFloatingPillConfig, NavFloatingPill, {
    category: '01_navigation',
  }),

  // =========================================================================
  // 02 · BANNER ĐẦU (3 MẪU)
  // =========================================================================
  HeroBanner: createRegistryItem(HeroBannerConfig, HeroBanner, {
    category: '02_banners',
    variantCode: '01 · Toàn cảnh',
    iconName: 'Sparkles',
    label: '01 · Hero Banner Toàn Cảnh',
  }),
  HeroSplit: createRegistryItem(HeroSplitConfig, HeroSplit, {
    category: '02_banners',
  }),
  HeroLuxuryBooking: createRegistryItem(HeroLuxuryBookingConfig, HeroLuxuryBooking, {
    category: '02_banners',
  }),

  // =========================================================================
  // 03 · GIỚI THIỆU NHÀ HÀNG (3 MẪU)
  // =========================================================================
  AboutSplitStory: createRegistryItem(AboutSplitStoryConfig, AboutSplitStory, {
    category: '03_about',
    variantCode: '01 · Ảnh & Câu chuyện',
    iconName: 'BookOpen',
    label: '01 · Giới thiệu Ảnh & Câu chuyện',
  }),
  AboutEditorialCards: createRegistryItem(AboutEditorialCardsConfig, AboutEditorialCards, {
    category: '03_about',
    variantCode: '02 · Editorial 3 Giá trị',
    iconName: 'ChefHat',
    label: '02 · Giới thiệu Editorial 3 Giá trị',
  }),
  AboutFullBleedStory: createRegistryItem(AboutFullBleedStoryConfig, AboutFullBleedStory, {
    category: '03_about',
    variantCode: '03 · Full-bleed Tuyên ngôn',
    iconName: 'Sparkles',
    label: '03 · Giới thiệu Full-bleed Tuyên ngôn',
  }),

  // =========================================================================
  // 04 · THỰC ĐƠN & CỬA HÀNG (3 MẪU)
  // =========================================================================
  MenuGridCards: createRegistryItem(MenuGridCardsConfig, MenuGridCards, {
    category: '04_menu',
  }),
  MenuClassicList: createRegistryItem(MenuClassicListConfig, MenuClassicList, {
    category: '04_menu',
  }),
  MenuCategoryTabs: createRegistryItem(MenuCategoryTabsConfig, MenuCategoryTabs, {
    category: '04_menu',
  }),

  // =========================================================================
  // 05 · ĐIỂM NHẤN (3 MẪU)
  // =========================================================================
  HighlightFeatures3: createRegistryItem(HighlightFeatures3Config, HighlightFeatures3, {
    category: '05_highlights',
  }),
  HighlightChefStory: createRegistryItem(HighlightChefStoryConfig, HighlightChefStory, {
    category: '05_highlights',
  }),
  HighlightStatsCounter: createRegistryItem(HighlightStatsCounterConfig, HighlightStatsCounter, {
    category: '05_highlights',
  }),

  // =========================================================================
  // 06 · BẢNG GIÁ (3 MẪU)
  // =========================================================================
  PricingSetMenu3: createRegistryItem(PricingSetMenu3Config, PricingSetMenu3, {
    category: '06_pricing',
  }),
  PricingBuffetTiers: createRegistryItem(PricingBuffetTiersConfig, PricingBuffetTiers, {
    category: '06_pricing',
  }),
  PricingPrivateEvent: createRegistryItem(PricingPrivateEventConfig, PricingPrivateEvent, {
    category: '06_pricing',
  }),

  // =========================================================================
  // 07 · ẢNH & VIDEO (3 MẪU)
  // =========================================================================
  Mosaic5: createRegistryItem(Mosaic5Config, Mosaic5, {
    category: '07_media',
    variantCode: '01 · Mosaik 5 Ảnh',
    iconName: 'LayoutGrid',
    label: '01 · Thư Viện 5 Ảnh Mosaik',
  }),
  VideoEmbed: createRegistryItem(VideoEmbedConfig, VideoEmbed, {
    category: '07_media',
    variantCode: '02 · Video Nhúng',
    iconName: 'PlayCircle',
    label: '02 · Video Không Gian Nhà Hàng',
  }),
  GalleryFilmstrip: createRegistryItem(GalleryFilmstripConfig, GalleryFilmstrip, {
    category: '07_media',
  }),

  // =========================================================================
  // 08 · UY TÍN & FAQ (3 MẪU)
  // =========================================================================
  TrustTestimonials: createRegistryItem(TrustTestimonialsConfig, TrustTestimonials, {
    category: '08_trust',
  }),
  TrustFaqAccordion: createRegistryItem(TrustFaqAccordionConfig, TrustFaqAccordion, {
    category: '08_trust',
  }),
  TrustAwardsPress: createRegistryItem(TrustAwardsPressConfig, TrustAwardsPress, {
    category: '08_trust',
  }),

  // =========================================================================
  // 09 · ĐẶT LỊCH & MAP (3 MẪU)
  // =========================================================================
  BookingTableForm: createRegistryItem(BookingTableFormConfig, BookingTableForm, {
    category: '09_booking',
  }),
  BookingSplitMap: createRegistryItem(BookingSplitMapConfig, BookingSplitMap, {
    category: '09_booking',
  }),
  BookingVipBanner: createRegistryItem(BookingVipBannerConfig, BookingVipBanner, {
    category: '09_booking',
  }),

  // =========================================================================
  // 10 · TIN TỨC & SỰ KIỆN (3 MẪU)
  // =========================================================================
  NewsEvents3: createRegistryItem(NewsEvents3Config, NewsEvents3, {
    category: '10_news',
  }),
  NewsFeaturedSplit: createRegistryItem(NewsFeaturedSplitConfig, NewsFeaturedSplit, {
    category: '10_news',
  }),
  NewsEventSchedule: createRegistryItem(NewsEventScheduleConfig, NewsEventSchedule, {
    category: '10_news',
  }),

  // =========================================================================
  // 11 · FOOTER (3 MẪU)
  // =========================================================================
  FooterMultiColumn: createRegistryItem(FooterMultiColumnConfig, FooterMultiColumn, {
    category: '11_footer',
  }),
  FooterNewsletter: createRegistryItem(FooterNewsletterConfig, FooterNewsletter, {
    category: '11_footer',
  }),
  FooterDefault: createRegistryItem(FooterDefaultConfig, FooterDefault, {
    category: '11_footer',
    variantCode: '03 · Tối giản',
    iconName: 'PanelBottom',
    label: '03 · Footer Tối Giản Sang Trọng',
  }),

  // =========================================================================
  // CHIA CỘT & THÀNH PHẦN CƠ BẢN
  // =========================================================================
  Container: createRegistryItem(ContainerConfig, Container, {
    category: 'columns_layout',
    variantCode: 'Khung chứa',
    iconName: 'Square',
  }),
  Columns: createRegistryItem(ColumnsConfig, Columns, {
    category: 'columns_layout',
    variantCode: 'Chia 2–4 Cột',
    iconName: 'Columns2',
  }),
  Text: createRegistryItem(TextConfig, Text, {
    category: 'primitives',
    variantCode: 'Văn bản',
    iconName: 'Type',
  }),
  Button: createRegistryItem(ButtonConfig, Button, {
    category: 'primitives',
    variantCode: 'Nút bấm',
    iconName: 'MousePointerClick',
  }),
  Image: createRegistryItem(ImageConfig, Image, {
    category: 'primitives',
    variantCode: 'Ảnh đơn',
    iconName: 'Image',
  }),
};

export function getBlockDefinition(type) {
  return COMPONENT_REGISTRY[type] || null;
}

/**
 * Lấy danh sách nhóm khối cho Drawer `Khối sẵn` (9 Section từ 01 -> 09)
 */
export function getCategorizedBlocks(searchKeyword = '', mode = 'sections') {
  const query = searchKeyword.trim().toLowerCase();
  const targetCategories =
    mode === 'columns'
      ? PRIMITIVE_CATEGORIES.filter((c) => c.id === 'columns_layout')
      : mode === 'primitives'
        ? PRIMITIVE_CATEGORIES.filter((c) => c.id === 'primitives')
        : SECTION_CATEGORIES;

  return targetCategories
    .map((cat) => {
      const blocks = Object.values(COMPONENT_REGISTRY).filter((item) => {
        if (item.category !== cat.id) return false;
        if (!query) return true;
        return (
          item.label.toLowerCase().includes(query) ||
          item.variantCode.toLowerCase().includes(query) ||
          item.type.toLowerCase().includes(query) ||
          cat.label.toLowerCase().includes(query)
        );
      });

      return { ...cat, blocks };
    })
    .filter((group) => group.blocks.length > 0);
}

export function getBlocksByCategory() {
  return Object.values(COMPONENT_REGISTRY).reduce((acc, item) => {
    const key = item.categoryLabel;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
}
