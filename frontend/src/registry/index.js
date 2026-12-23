// 01 · Điều hướng
import NavClassic from './blocks/navigation/NavClassic.jsx';
import { NavClassicConfig } from './blocks/navigation/NavClassic.config.js';
import NavDoubleBar, { NavDoubleBarConfig } from './blocks/navigation/NavDoubleBar.jsx';
import NavFloatingPill, { NavFloatingPillConfig } from './blocks/navigation/NavFloatingPill.jsx';
import NavGlassMinimal, { NavGlassMinimalConfig } from './blocks/navigation/NavGlassMinimal.jsx';
import NavEditorialSplit, { NavEditorialSplitConfig } from './blocks/navigation/NavEditorialSplit.jsx';

// 02 · Banner đầu (12 hệ thống chuyển động ẩm thực chuyên biệt)
import BannerFineDining, { BannerFineDiningConfig } from './blocks/banners/BannerFineDining.jsx';
import BannerItalian, { BannerItalianConfig } from './blocks/banners/BannerItalian.jsx';
import BannerJapanese, { BannerJapaneseConfig } from './blocks/banners/BannerJapanese.jsx';
import BannerBurger, { BannerBurgerConfig } from './blocks/banners/BannerBurger.jsx';
import BannerOrganic, { BannerOrganicConfig } from './blocks/banners/BannerOrganic.jsx';
import BannerSeafood, { BannerSeafoodConfig } from './blocks/banners/BannerSeafood.jsx';
import BannerWoodFire, { BannerWoodFireConfig } from './blocks/banners/BannerWoodFire.jsx';
import BannerRooftopLounge, { BannerRooftopLoungeConfig } from './blocks/banners/BannerRooftopLounge.jsx';
import BannerArtisanBakery, { BannerArtisanBakeryConfig } from './blocks/banners/BannerArtisanBakery.jsx';
import BannerAsianFusion, { BannerAsianFusionConfig } from './blocks/banners/BannerAsianFusion.jsx';
import BannerIzakaya, { BannerIzakayaConfig } from './blocks/banners/BannerIzakaya.jsx';
import BannerZenTea, { BannerZenTeaConfig } from './blocks/banners/BannerZenTea.jsx';

// Legacy Banner (giữ tương thích ngược cho các trang đã lưu trong DB / preset cũ)
import HeroBanner from './blocks/banners/HeroBanner.jsx';
import { HeroBannerConfig } from './blocks/banners/HeroBanner.config.js';
import HeroSplit, { HeroSplitConfig } from './blocks/banners/HeroSplit.jsx';
import HeroLuxuryBooking, { HeroLuxuryBookingConfig } from './blocks/banners/HeroLuxuryBooking.jsx';
import HeroEditorialArch, { HeroEditorialArchConfig } from './blocks/banners/HeroEditorialArch.jsx';
import HeroBentoShowcase, { HeroBentoShowcaseConfig } from './blocks/banners/HeroBentoShowcase.jsx';

// 03 · Giới thiệu nhà hàng (About)
import AboutSplitStory, { AboutSplitStoryConfig } from './blocks/about/AboutSplitStory.jsx';
import AboutEditorialCards, { AboutEditorialCardsConfig } from './blocks/about/AboutEditorialCards.jsx';
import AboutFullBleedStory, { AboutFullBleedStoryConfig } from './blocks/about/AboutFullBleedStory.jsx';
import AboutTimelineHeritage, { AboutTimelineHeritageConfig } from './blocks/about/AboutTimelineHeritage.jsx';
import AboutCollageSignature, { AboutCollageSignatureConfig } from './blocks/about/AboutCollageSignature.jsx';

// 04 · Thực đơn & Cửa hàng (12 hệ thống thực đơn & animation độc lập)
import MenuFineDining, { MenuFineDiningConfig } from './blocks/menu/MenuFineDining.jsx';
import MenuItalian, { MenuItalianConfig } from './blocks/menu/MenuItalian.jsx';
import MenuJapanese, { MenuJapaneseConfig } from './blocks/menu/MenuJapanese.jsx';
import MenuBurger, { MenuBurgerConfig } from './blocks/menu/MenuBurger.jsx';
import MenuOrganic, { MenuOrganicConfig } from './blocks/menu/MenuOrganic.jsx';
import MenuSeafood, { MenuSeafoodConfig } from './blocks/menu/MenuSeafood.jsx';
import MenuWoodFire, { MenuWoodFireConfig } from './blocks/menu/MenuWoodFire.jsx';
import MenuRooftopLounge, { MenuRooftopLoungeConfig } from './blocks/menu/MenuRooftopLounge.jsx';
import MenuArtisanBakery, { MenuArtisanBakeryConfig } from './blocks/menu/MenuArtisanBakery.jsx';
import MenuAsianFusion, { MenuAsianFusionConfig } from './blocks/menu/MenuAsianFusion.jsx';
import MenuIzakaya, { MenuIzakayaConfig } from './blocks/menu/MenuIzakaya.jsx';
import MenuZenTea, { MenuZenTeaConfig } from './blocks/menu/MenuZenTea.jsx';

// 05 · Điểm nhấn
import HighlightFeatures3, { HighlightFeatures3Config } from './blocks/highlights/HighlightFeatures3.jsx';
import HighlightChefStory, { HighlightChefStoryConfig } from './blocks/highlights/HighlightChefStory.jsx';
import HighlightStatsCounter, { HighlightStatsCounterConfig } from './blocks/highlights/HighlightStatsCounter.jsx';
import HighlightBentoGrid, { HighlightBentoGridConfig } from './blocks/highlights/HighlightBentoGrid.jsx';
import HighlightProcessSteps, { HighlightProcessStepsConfig } from './blocks/highlights/HighlightProcessSteps.jsx';

// 06 · Bảng giá
import PricingSetMenu3, { PricingSetMenu3Config } from './blocks/pricing/PricingSetMenu3.jsx';
import PricingBuffetTiers, { PricingBuffetTiersConfig } from './blocks/pricing/PricingBuffetTiers.jsx';
import PricingPrivateEvent, { PricingPrivateEventConfig } from './blocks/pricing/PricingPrivateEvent.jsx';
import PricingOmakaseTasting, { PricingOmakaseTastingConfig } from './blocks/pricing/PricingOmakaseTasting.jsx';
import PricingComboComparison, { PricingComboComparisonConfig } from './blocks/pricing/PricingComboComparison.jsx';

// 07 · Ảnh & Video
import Mosaic5 from './blocks/gallery/Mosaic5.jsx';
import { Mosaic5Config } from './blocks/gallery/Mosaic5.config.js';
import VideoEmbed from './blocks/media/VideoEmbed.jsx';
import { VideoEmbedConfig } from './blocks/media/VideoEmbed.config.js';
import GalleryFilmstrip, { GalleryFilmstripConfig } from './blocks/gallery/GalleryFilmstrip.jsx';
import GalleryLightboxGrid, { GalleryLightboxGridConfig } from './blocks/gallery/GalleryLightboxGrid.jsx';
import MediaStoryReel, { MediaStoryReelConfig } from './blocks/media/MediaStoryReel.jsx';

// 08 · Uy tín & FAQ
import TrustTestimonials, { TrustTestimonialsConfig } from './blocks/trust/TrustTestimonials.jsx';
import TrustFaqAccordion, { TrustFaqAccordionConfig } from './blocks/trust/TrustFaqAccordion.jsx';
import TrustAwardsPress, { TrustAwardsPressConfig } from './blocks/trust/TrustAwardsPress.jsx';
import TrustReviewSummary, { TrustReviewSummaryConfig } from './blocks/trust/TrustReviewSummary.jsx';
import TrustSplitFaqGuarantee, { TrustSplitFaqGuaranteeConfig } from './blocks/trust/TrustSplitFaqGuarantee.jsx';

// 09 · Đặt lịch & Map
import BookingTableForm, { BookingTableFormConfig } from './blocks/booking/BookingTableForm.jsx';
import BookingSplitMap, { BookingSplitMapConfig } from './blocks/booking/BookingSplitMap.jsx';
import BookingVipBanner, { BookingVipBannerConfig } from './blocks/booking/BookingVipBanner.jsx';
import BookingConciergeSplit, { BookingConciergeSplitConfig } from './blocks/booking/BookingConciergeSplit.jsx';
import BookingMultiBranchMap, { BookingMultiBranchMapConfig } from './blocks/booking/BookingMultiBranchMap.jsx';

// 10 · Tin tức & Sự kiện
import NewsEvents3, { NewsEvents3Config } from './blocks/footer/NewsEvents3.jsx';
import NewsFeaturedSplit, { NewsFeaturedSplitConfig } from './blocks/news/NewsFeaturedSplit.jsx';
import NewsEventSchedule, { NewsEventScheduleConfig } from './blocks/news/NewsEventSchedule.jsx';
import NewsMagazineEditorial, { NewsMagazineEditorialConfig } from './blocks/news/NewsMagazineEditorial.jsx';
import NewsPromoCarousel, { NewsPromoCarouselConfig } from './blocks/news/NewsPromoCarousel.jsx';

// 11 · Footer
import FooterMultiColumn, { FooterMultiColumnConfig } from './blocks/footer/FooterMultiColumn.jsx';
import FooterNewsletter, { FooterNewsletterConfig } from './blocks/footer/FooterNewsletter.jsx';
import FooterDefault from './blocks/footer/FooterDefault.jsx';
import { FooterDefaultConfig } from './blocks/footer/FooterDefault.config.js';
import FooterLuxuryCentered, { FooterLuxuryCenteredConfig } from './blocks/footer/FooterLuxuryCentered.jsx';
import FooterSplitMapCta, { FooterSplitMapCtaConfig } from './blocks/footer/FooterSplitMapCta.jsx';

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
  // 01 · ĐIỀU HƯỚNG (5 MẪU)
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
  NavGlassMinimal: createRegistryItem(NavGlassMinimalConfig, NavGlassMinimal, {
    category: '01_navigation',
  }),
  NavEditorialSplit: createRegistryItem(NavEditorialSplitConfig, NavEditorialSplit, {
    category: '01_navigation',
  }),

  // =========================================================================
  // 02 · BANNER ĐẦU (12 MẪU)
  // =========================================================================
  BannerFineDining: createRegistryItem(BannerFineDiningConfig, BannerFineDining, {
    category: '02_banners',
  }),
  BannerItalian: createRegistryItem(BannerItalianConfig, BannerItalian, {
    category: '02_banners',
  }),
  BannerJapanese: createRegistryItem(BannerJapaneseConfig, BannerJapanese, {
    category: '02_banners',
  }),
  BannerBurger: createRegistryItem(BannerBurgerConfig, BannerBurger, {
    category: '02_banners',
  }),
  BannerOrganic: createRegistryItem(BannerOrganicConfig, BannerOrganic, {
    category: '02_banners',
  }),
  BannerSeafood: createRegistryItem(BannerSeafoodConfig, BannerSeafood, {
    category: '02_banners',
  }),
  BannerWoodFire: createRegistryItem(BannerWoodFireConfig, BannerWoodFire, {
    category: '02_banners',
  }),
  BannerRooftopLounge: createRegistryItem(BannerRooftopLoungeConfig, BannerRooftopLounge, {
    category: '02_banners',
  }),
  BannerArtisanBakery: createRegistryItem(BannerArtisanBakeryConfig, BannerArtisanBakery, {
    category: '02_banners',
  }),
  BannerAsianFusion: createRegistryItem(BannerAsianFusionConfig, BannerAsianFusion, {
    category: '02_banners',
  }),
  BannerIzakaya: createRegistryItem(BannerIzakayaConfig, BannerIzakaya, {
    category: '02_banners',
  }),
  BannerZenTea: createRegistryItem(BannerZenTeaConfig, BannerZenTea, {
    category: '02_banners',
  }),

  // =========================================================================
  // 03 · GIỚI THIỆU NHÀ HÀNG (5 MẪU)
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
  AboutTimelineHeritage: createRegistryItem(AboutTimelineHeritageConfig, AboutTimelineHeritage, {
    category: '03_about',
  }),
  AboutCollageSignature: createRegistryItem(AboutCollageSignatureConfig, AboutCollageSignature, {
    category: '03_about',
  }),

  // =========================================================================
  // 04 · THỰC ĐƠN & CỬA HÀNG (12 MẪU)
  // =========================================================================
  MenuFineDining: createRegistryItem(MenuFineDiningConfig, MenuFineDining, {
    category: '04_menu',
  }),
  MenuItalian: createRegistryItem(MenuItalianConfig, MenuItalian, {
    category: '04_menu',
  }),
  MenuJapanese: createRegistryItem(MenuJapaneseConfig, MenuJapanese, {
    category: '04_menu',
  }),
  MenuBurger: createRegistryItem(MenuBurgerConfig, MenuBurger, {
    category: '04_menu',
  }),
  MenuOrganic: createRegistryItem(MenuOrganicConfig, MenuOrganic, {
    category: '04_menu',
  }),
  MenuSeafood: createRegistryItem(MenuSeafoodConfig, MenuSeafood, {
    category: '04_menu',
  }),
  MenuWoodFire: createRegistryItem(MenuWoodFireConfig, MenuWoodFire, {
    category: '04_menu',
  }),
  MenuRooftopLounge: createRegistryItem(MenuRooftopLoungeConfig, MenuRooftopLounge, {
    category: '04_menu',
  }),
  MenuArtisanBakery: createRegistryItem(MenuArtisanBakeryConfig, MenuArtisanBakery, {
    category: '04_menu',
  }),
  MenuAsianFusion: createRegistryItem(MenuAsianFusionConfig, MenuAsianFusion, {
    category: '04_menu',
  }),
  MenuIzakaya: createRegistryItem(MenuIzakayaConfig, MenuIzakaya, {
    category: '04_menu',
  }),
  MenuZenTea: createRegistryItem(MenuZenTeaConfig, MenuZenTea, {
    category: '04_menu',
  }),

  // =========================================================================
  // 05 · ĐIỂM NHẤN (5 MẪU)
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
  HighlightBentoGrid: createRegistryItem(HighlightBentoGridConfig, HighlightBentoGrid, {
    category: '05_highlights',
  }),
  HighlightProcessSteps: createRegistryItem(HighlightProcessStepsConfig, HighlightProcessSteps, {
    category: '05_highlights',
  }),

  // =========================================================================
  // 06 · BẢNG GIÁ (5 MẪU)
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
  PricingOmakaseTasting: createRegistryItem(PricingOmakaseTastingConfig, PricingOmakaseTasting, {
    category: '06_pricing',
  }),
  PricingComboComparison: createRegistryItem(PricingComboComparisonConfig, PricingComboComparison, {
    category: '06_pricing',
  }),

  // =========================================================================
  // 07 · ẢNH & VIDEO (5 MẪU)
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
  GalleryLightboxGrid: createRegistryItem(GalleryLightboxGridConfig, GalleryLightboxGrid, {
    category: '07_media',
  }),
  MediaStoryReel: createRegistryItem(MediaStoryReelConfig, MediaStoryReel, {
    category: '07_media',
  }),

  // =========================================================================
  // 08 · UY TÍN & FAQ (5 MẪU)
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
  TrustReviewSummary: createRegistryItem(TrustReviewSummaryConfig, TrustReviewSummary, {
    category: '08_trust',
  }),
  TrustSplitFaqGuarantee: createRegistryItem(TrustSplitFaqGuaranteeConfig, TrustSplitFaqGuarantee, {
    category: '08_trust',
  }),

  // =========================================================================
  // 09 · ĐẶT LỊCH & MAP (5 MẪU)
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
  BookingConciergeSplit: createRegistryItem(BookingConciergeSplitConfig, BookingConciergeSplit, {
    category: '09_booking',
  }),
  BookingMultiBranchMap: createRegistryItem(BookingMultiBranchMapConfig, BookingMultiBranchMap, {
    category: '09_booking',
  }),

  // =========================================================================
  // 10 · TIN TỨC & SỰ KIỆN (5 MẪU)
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
  NewsMagazineEditorial: createRegistryItem(NewsMagazineEditorialConfig, NewsMagazineEditorial, {
    category: '10_news',
  }),
  NewsPromoCarousel: createRegistryItem(NewsPromoCarouselConfig, NewsPromoCarousel, {
    category: '10_news',
  }),

  // =========================================================================
  // 11 · FOOTER (5 MẪU)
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
  FooterLuxuryCentered: createRegistryItem(FooterLuxuryCenteredConfig, FooterLuxuryCentered, {
    category: '11_footer',
  }),
  FooterSplitMapCta: createRegistryItem(FooterSplitMapCtaConfig, FooterSplitMapCta, {
    category: '11_footer',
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

/**
 * Registry dự phòng cho các trang/mẫu cũ đã lưu trong DB nhưng không hiển thị trong Khối sẵn
 */
const LEGACY_COMPONENT_REGISTRY = {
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
  HeroEditorialArch: createRegistryItem(HeroEditorialArchConfig, HeroEditorialArch, {
    category: '02_banners',
  }),
  HeroBentoShowcase: createRegistryItem(HeroBentoShowcaseConfig, HeroBentoShowcase, {
    category: '02_banners',
  }),
};

export const HERO_BANNER_TYPES = [
  'BannerFineDining',
  'BannerItalian',
  'BannerJapanese',
  'BannerBurger',
  'BannerOrganic',
  'BannerSeafood',
  'BannerWoodFire',
  'BannerRooftopLounge',
  'BannerArtisanBakery',
  'BannerAsianFusion',
  'BannerIzakaya',
  'BannerZenTea',
];

export const LEGACY_HERO_BANNER_TYPES = [
  'HeroBanner',
  'HeroSplit',
  'HeroLuxuryBooking',
  'HeroEditorialArch',
  'HeroBentoShowcase',
];

export const ALL_BANNER_BLOCK_TYPES = [...HERO_BANNER_TYPES, ...LEGACY_HERO_BANNER_TYPES];

export function isBannerBlockType(type) {
  return ALL_BANNER_BLOCK_TYPES.includes(type);
}

export function getBlockDefinition(type) {
  return COMPONENT_REGISTRY[type] || LEGACY_COMPONENT_REGISTRY[type] || null;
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
