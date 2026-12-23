import { useMemo } from 'react';

/**
 * blockTheme.js — Hệ thống màu 2 cấp + Anchor dùng chung cho toàn bộ 30 mẫu khối.
 *
 * Cấp 1 (tổng thể): accentColor / bgColor (alias backgroundColor) / textColor
 * Cấp 2 (chi tiết, ghi đè tùy chọn): titleColor, subtitleColor, badge*,
 *   card*, priceColor, featuredCard*, button*, secondaryButton*
 *
 * Quy tắc chống mất chữ (CRITICAL):
 * - Chữ trên nền khối suy từ bgColor/textColor.
 * - Chữ TRONG thẻ suy từ cardBgColor (getReadableTextColor), TUYỆT ĐỐI không
 *   lấy thẳng textColor của nền tối đè lên thẻ nền trắng.
 */

export const SECTION_SCROLL_MARGIN_TOP = 88;

export const DEFAULT_SECTION_ID_BY_CATEGORY = {
  '02_banners': 'hero',
  '03_about': 'about',
  '04_menu': 'menu',
  '05_highlights': 'highlights',
  '06_pricing': 'pricing',
  '07_media': 'gallery',
  '08_trust': 'reviews',
  '09_booking': 'booking',
  '10_news': 'news',
  '11_footer': 'footer',
};

export const DEFAULT_SECTION_ID_BY_TYPE = {
  BannerFineDining: 'hero',
  BannerItalian: 'hero',
  BannerJapanese: 'hero',
  BannerBurger: 'hero',
  BannerOrganic: 'hero',
  BannerSeafood: 'hero',
  BannerWoodFire: 'hero',
  BannerRooftopLounge: 'hero',
  BannerArtisanBakery: 'hero',
  BannerAsianFusion: 'hero',
  BannerIzakaya: 'hero',
  BannerZenTea: 'hero',
  HeroBanner: 'hero',
  HeroSplit: 'hero',
  HeroLuxuryBooking: 'hero',
  HeroEditorialArch: 'hero',
  HeroBentoShowcase: 'hero',
  AboutSplitStory: 'about',
  AboutEditorialCards: 'about',
  AboutFullBleedStory: 'about',
  AboutTimelineHeritage: 'about',
  AboutCollageSignature: 'about',
  MenuFineDining: 'menu',
  MenuItalian: 'menu',
  MenuJapanese: 'menu',
  MenuBurger: 'menu',
  MenuOrganic: 'menu',
  MenuSeafood: 'menu',
  MenuWoodFire: 'menu',
  MenuRooftopLounge: 'menu',
  MenuArtisanBakery: 'menu',
  MenuAsianFusion: 'menu',
  MenuIzakaya: 'menu',
  MenuZenTea: 'menu',
  HighlightFeatures3: 'highlights',
  HighlightChefStory: 'highlights',
  HighlightStatsCounter: 'highlights',
  HighlightBentoGrid: 'highlights',
  HighlightProcessSteps: 'highlights',
  PricingSetMenu3: 'pricing',
  PricingBuffetTiers: 'pricing',
  PricingPrivateEvent: 'pricing',
  PricingOmakaseTasting: 'pricing',
  PricingComboComparison: 'pricing',
  Mosaic5: 'gallery',
  VideoEmbed: 'gallery',
  GalleryFilmstrip: 'gallery',
  GalleryLightboxGrid: 'gallery',
  MediaStoryReel: 'gallery',
  TrustTestimonials: 'reviews',
  TrustFaqAccordion: 'reviews',
  TrustAwardsPress: 'reviews',
  TrustReviewSummary: 'reviews',
  TrustSplitFaqGuarantee: 'reviews',
  BookingTableForm: 'booking',
  BookingSplitMap: 'booking',
  BookingVipBanner: 'booking',
  BookingConciergeSplit: 'booking',
  BookingMultiBranchMap: 'booking',
  NewsEvents3: 'news',
  NewsFeaturedSplit: 'news',
  NewsEventSchedule: 'news',
  NewsMagazineEditorial: 'news',
  NewsPromoCarousel: 'news',
  FooterMultiColumn: 'footer',
  FooterNewsletter: 'footer',
  FooterDefault: 'footer',
  FooterLuxuryCentered: 'footer',
  FooterSplitMapCta: 'footer',
};

export const GLOBAL_COLOR_KEYS = ['accentColor', 'primaryColor', 'bgColor', 'backgroundColor', 'textColor'];

export const GRANULAR_COLOR_KEYS = [
  'titleColor',
  'subtitleColor',
  'badgeBgColor',
  'badgeTextColor',
  'cardBgColor',
  'cardBorderColor',
  'cardTitleColor',
  'cardTextColor',
  'priceColor',
  'featuredCardBgColor',
  'featuredCardTitleColor',
  'featuredCardTextColor',
  'featuredPriceColor',
  'buttonBgColor',
  'buttonTextColor',
  'secondaryButtonBgColor',
  'secondaryButtonTextColor',
];

export const COLOR_PRESETS = [
  {
    name: 'Sáng thanh lịch',
    accentColor: '#d97706',
    bgColor: '#ffffff',
    textColor: '#0f172a',
  },
  {
    name: 'Tối sang trọng Bistro',
    accentColor: '#f59e0b',
    bgColor: '#0f172a',
    textColor: '#f8fafc',
  },
  {
    name: 'Ấm cổ điển',
    accentColor: '#b45309',
    bgColor: '#fffbeb',
    textColor: '#292524',
  },
];

export const QUICK_COLORS = [
  { hex: '#0f172a', name: 'Đen than' },
  { hex: '#f8fafc', name: 'Trắng khói' },
  { hex: '#ffffff', name: 'Trắng' },
  { hex: '#d97706', name: 'Vàng hổ phách' },
  { hex: '#f59e0b', name: 'Vàng mật ong' },
  { hex: '#eab308', name: 'Vàng gold' },
  { hex: '#b45309', name: 'Nâu đồng' },
  { hex: '#b91c1c', name: 'Đỏ rượu vang' },
  { hex: '#166534', name: 'Xanh lá đậm' },
  { hex: '#0f766e', name: 'Xanh teal' },
  { hex: '#2563eb', name: 'Xanh dương' },
  { hex: '#292524', name: 'Nâu đá' },
];

function pick(...values) {
  for (const value of values) {
    if (value === undefined || value === null) continue;
    const str = String(value).trim();
    if (str) return str;
  }
  return '';
}

export function parseHexColor(value) {
  if (typeof value !== 'string') return null;
  let hex = value.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    hex = hex
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return null;
  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }) {
  const to2 = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${to2(r)}${to2(g)}${to2(b)}`;
}

export function normalizeHex(value, fallback = '') {
  const rgb = parseHexColor(value);
  return rgb ? rgbToHex(rgb) : fallback;
}

function channelLuminance(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function relativeLuminance(value) {
  const rgb = parseHexColor(value);
  if (!rgb) return 1;
  return 0.2126 * channelLuminance(rgb.r) + 0.7152 * channelLuminance(rgb.g) + 0.0722 * channelLuminance(rgb.b);
}

export function contrastRatio(colorA, colorB) {
  const lumA = relativeLuminance(colorA);
  const lumB = relativeLuminance(colorB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function isDarkHex(value) {
  const rgb = parseHexColor(value);
  if (!rgb) return false;
  const yiq = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
  return yiq < 128;
}

export function getReadableTextColor(bgHex, darkText = '#0f172a', lightText = '#f8fafc') {
  return contrastRatio(darkText, bgHex) >= contrastRatio(lightText, bgHex) ? darkText : lightText;
}

export function blendHex(colorA, colorB, weightA = 0.7) {
  const a = parseHexColor(colorA);
  const b = parseHexColor(colorB);
  if (!a) return colorA;
  if (!b) return colorA;
  return rgbToHex({
    r: a.r * weightA + b.r * (1 - weightA),
    g: a.g * weightA + b.g * (1 - weightA),
    b: a.b * weightA + b.b * (1 - weightA),
  });
}

function deriveMutedColor(baseColor, bgHex) {
  return blendHex(baseColor, bgHex, 0.68);
}

function ensureContrast(color, bgHex, minRatio, fallbackColor) {
  if (!color || contrastRatio(color, bgHex) >= minRatio) return color;
  return fallbackColor || getReadableTextColor(bgHex);
}

export function resolveBlockColors(props = {}, defaults = {}) {
  const accentColor = pick(
    props.accentColor,
    props.primaryColor,
    props.ctaColor,
    props.goldAccent,
    defaults.accentColor,
    defaults.primaryColor,
    defaults.ctaColor,
    defaults.goldAccent,
    '#d97706'
  );

  const bgColor = pick(props.bgColor, props.backgroundColor, defaults.bgColor, defaults.backgroundColor, '#ffffff');

  const userTextColor = pick(props.textColor);
  const defaultTextColor = pick(defaults.textColor);
  let textColor = pick(userTextColor, defaultTextColor);
  if (!textColor) textColor = getReadableTextColor(bgColor);

  // Phân biệt "người dùng tự chọn màu chữ" với "màu mặc định của preset":
  // chỉ khi màu chữ vẫn bằng giá trị mặc định (hoặc chưa chọn) và bị chìm trên nền
  // thì mới ép về màu đọc được. Ngược lại phải tôn trọng lựa chọn của user
  // (vd chọn đen cho chữ trên nền tối thì chữ phải ra đen, không tự đổi thành trắng).
  const hasUserTextColor =
    Boolean(userTextColor) && normalizeHex(userTextColor) !== normalizeHex(defaultTextColor);

  const hasExplicitTitle = Boolean(pick(props.titleColor));
  let titleColor = pick(props.titleColor, textColor);
  if (!hasExplicitTitle && !hasUserTextColor && contrastRatio(titleColor, bgColor) < 3) {
    titleColor = getReadableTextColor(bgColor);
    textColor = titleColor;
  }

  const subtitleColor = pick(props.subtitleColor, deriveMutedColor(titleColor, bgColor));

  const badgeBgColor = pick(props.badgeBgColor, accentColor);
  const badgeTextColor = pick(props.badgeTextColor, getReadableTextColor(badgeBgColor));

  const cardBgColor = pick(
    props.cardBgColor,
    defaults.cardBgColor,
    isDarkHex(bgColor) ? defaults.darkCardBgColor || '#ffffff' : '#ffffff'
  );
  const cardBorderColor = pick(
    props.cardBorderColor,
    defaults.cardBorderColor,
    isDarkHex(cardBgColor) ? 'rgba(248, 250, 252, 0.18)' : '#e2e8f0'
  );
  const cardTitleColor = pick(props.cardTitleColor, getReadableTextColor(cardBgColor));
  const cardTextColor = pick(
    props.cardTextColor,
    deriveMutedColor(getReadableTextColor(cardBgColor), cardBgColor)
  );

  let priceColor = pick(props.priceColor, accentColor);
  if (!pick(props.priceColor) && contrastRatio(priceColor, cardBgColor) < 2.2) {
    priceColor = ensureContrast(accentColor, cardBgColor, 2.2, getReadableTextColor(cardBgColor));
  }

  const featuredCardBgColor = pick(props.featuredCardBgColor, defaults.featuredCardBgColor, '#0f172a');
  const featuredCardTitleColor = pick(
    props.featuredCardTitleColor,
    getReadableTextColor(featuredCardBgColor)
  );
  const featuredCardTextColor = pick(
    props.featuredCardTextColor,
    deriveMutedColor(getReadableTextColor(featuredCardBgColor), featuredCardBgColor)
  );
  let featuredPriceColor = pick(props.featuredPriceColor, defaults.featuredPriceColor);
  if (!featuredPriceColor) {
    featuredPriceColor =
      contrastRatio(accentColor, featuredCardBgColor) >= 2.5
        ? accentColor
        : isDarkHex(featuredCardBgColor)
          ? '#fbbf24'
          : getReadableTextColor(featuredCardBgColor);
  }

  const buttonBgColor = pick(props.buttonBgColor, accentColor);
  const buttonTextColor = pick(props.buttonTextColor, getReadableTextColor(buttonBgColor));

  const secondaryButtonBgColor = pick(
    props.secondaryButtonBgColor,
    defaults.secondaryButtonBgColor,
    'transparent'
  );
  const secondaryButtonTextColor = pick(
    props.secondaryButtonTextColor,
    defaults.secondaryButtonTextColor,
    secondaryButtonBgColor === 'transparent' ? titleColor : getReadableTextColor(secondaryButtonBgColor)
  );

  return {
    accentColor,
    primaryColor: accentColor,
    bgColor,
    backgroundColor: bgColor,
    textColor,
    titleColor,
    subtitleColor,
    badgeBgColor,
    badgeTextColor,
    cardBgColor,
    cardBorderColor,
    cardTitleColor,
    cardTextColor,
    priceColor,
    featuredCardBgColor,
    featuredCardTitleColor,
    featuredCardTextColor,
    featuredPriceColor,
    buttonBgColor,
    buttonTextColor,
    secondaryButtonBgColor,
    secondaryButtonTextColor,
    isDarkBg: isDarkHex(bgColor),
    isDarkCardBg: isDarkHex(cardBgColor),
  };
}

export function useBlockTheme(props = {}, defaults = {}) {
  return useMemo(() => resolveBlockColors(props, defaults), [props, defaults]);
}

export function slugifyAnchor(value) {
  return String(value ?? '')
    .trim()
    .replace(/^#+/, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function resolveSectionId(propsOrValue, fallback = '') {
  const raw =
    propsOrValue && typeof propsOrValue === 'object' ? propsOrValue.sectionId : propsOrValue;
  return slugifyAnchor(raw) || slugifyAnchor(fallback);
}

export function getEffectiveSectionId(node) {
  if (!node) return '';
  return (
    slugifyAnchor(node.props?.sectionId) ||
    slugifyAnchor(DEFAULT_SECTION_ID_BY_TYPE[node.type] || '')
  );
}

export const ANCHOR_ALIASES = {
  story: 'about',
  'cau-chuyen': 'about',
  'gioi-thieu': 'about',
  'about-us': 'about',
  events: 'news',
  services: 'highlights',
  contact: 'booking',
};

export function resolveAnchorTargetId(targetId) {
  const slug = slugifyAnchor(targetId);
  if (!slug || typeof document === 'undefined') return { slug, el: null };
  const direct = document.getElementById(slug);
  if (direct) return { slug, el: direct };
  const alias = ANCHOR_ALIASES[slug];
  if (alias) {
    const el = document.getElementById(alias);
    if (el) return { slug: alias, el };
  }
  return { slug, el: null };
}

export function scrollToSectionId(targetId, { highlight = true } = {}) {
  const { slug, el } = resolveAnchorTargetId(targetId);
  if (!slug || !el) return false;

  el.scrollIntoView({ behavior: 'smooth', block: 'start' });


  window.dispatchEvent(new CustomEvent('builder:anchor-navigate', { detail: { sectionId: slug } }));
  return true;
}

export function handleAnchorClick(event, hrefOverride) {
  const href = hrefOverride || event?.currentTarget?.getAttribute?.('href') || '';
  if (typeof href === 'string' && href.startsWith('#') && href.length > 1) {
    event.preventDefault?.();
    return scrollToSectionId(href.slice(1));
  }
  return false;
}
