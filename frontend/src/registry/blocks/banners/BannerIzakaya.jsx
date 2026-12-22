import React, { useCallback } from 'react';
import { ArrowRight, Flame, Star } from 'lucide-react';
import { resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  BANNER_SPLIT_POSITION_FIELD,
  COMMON_BANNER_ACTION_SCHEMA,
  createMenuPreviewSchemaField,
  resolveBannerPalette,
  useBannerAction,
  useBannerMotionStage,
} from './bannerShared.jsx';

const DEFAULT_MENU_PREVIEW = [
  {
    name: 'Binchotan Tare Chicken Thigh & Tsukune Set',
    price: '$19',
    desc: 'Free-range yakitori glazed in 12-year master tare, cured organic egg yolk, sansho pepper',
  },
  {
    name: 'Crispy Wagyu Katsu Sando & Mustard Slaw',
    price: '$28',
    desc: 'Panko-crusted A4 ribeye, toasted Hokkaido milk shokupan, house tonkatsu reduction',
  },
  {
    name: 'Yuzu Kosho Highball & Junmai Draft Flight',
    price: '$16',
    desc: 'Ultra-carbonated Japanese whisky highball + seasonal unpasteurized nama-zake pour',
  },
];

export const BannerIzakayaConfig = {
  type: 'BannerIzakaya',
  category: '02_banners',
  variantCode: '11 · Izakaya & Craft',
  iconName: 'Ticket',
  label: '11 · Izakaya & Street Craft Kitchen (Kinetic Split)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    bgWatermark: 'YAKITORI • CRAFT SAKE • HIGHBALL',
    eyebrow: 'TOKYO ALLEY GASTROPUB • BINCHOTAN & JUNMAI',
    titleLine1: 'CHARCOAL SMOKE,',
    titleAccent: 'ELECTRIC NIGHTS',
    titleLine3: '& CRAFT BITES.',
    subtitle:
      'Sizzling Binchotan skewers, blistered gyoza, icy whisky highballs, and late-night vinyl.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1000&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=700&q=80',
    ratingScore: '4.9 ★ LATE-NIGHT PICK',
    ratingCaption: '1,650+ Craft Diner Reviews',
    dishTag: 'Binchotan Skewers • Served Till 01:30 AM',
    backgroundColor: '#131118',
    textColor: '#FAF5EC',
    accentColor: '#FF5A36',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'bgWatermark', label: 'Chữ nền siêu lớn chuyển động phía sau', type: 'text' },
    { key: 'eyebrow', label: 'Nhãn phong cách Izakaya (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1 (Crisp Staggered Slam)', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (Nhấn Đỏ cam đèn lồng)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Magnetic + Press Impact)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh món ăn chính (Khung nghiêng lớp trước)', type: 'image' },
    { key: 'secondaryImage', label: 'Ảnh đồ uống / món phụ (Khung nghiêng lớp sau)', type: 'image' },
    { key: 'ratingScore', label: 'Sticker đánh giá nổi (Điểm số)', type: 'text' },
    { key: 'ratingCaption', label: 'Sticker đánh giá nổi (Số lượng review)', type: 'text' },
    { key: 'dishTag', label: 'Nhãn chú thích dưới khung ảnh món ăn', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Đêm Tokyo (Night Slate)', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Kem lồng đèn (Lantern Cream)', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Đỏ cam Izakaya (Vermilion)', type: 'color' },
  ],
};

export default function BannerIzakaya(props) {
  const {
    sectionId,
    brandName = 'Izakaya Craft Kitchen',
    bgWatermark = 'YAKITORI • CRAFT SAKE • HIGHBALL',
    eyebrow = 'TOKYO ALLEY GASTROPUB • BINCHOTAN & JUNMAI',
    titleLine1 = 'CHARCOAL SMOKE,',
    titleAccent = 'ELECTRIC NIGHTS',
    titleLine3 = '& CRAFT BITES.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    secondaryImage = '',
    ratingScore = '4.9 ★ LATE-NIGHT PICK',
    ratingCaption = '1,650+ Craft Diner Reviews',
    dishTag = 'Binchotan Skewers • Served Till 01:30 AM',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#131118',
    textColor: '#FAF5EC',
    accentColor: '#FF5A36',
  });
  const {
    bgCol,
    txtCol,
    accCol: vermilionCol,
    titleCol,
    subtitleCol,
    primaryBtnBg,
    primaryBtnText,
    secondaryBtnBg,
    secondaryBtnText,
  } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Izakaya & Street Craft Kitchen',
    accentColor: vermilionCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  // Magnetic Hover handler for CTA buttons (0 React re-renders via CSS custom properties)
  const handleMagneticMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 9;
    e.currentTarget.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
    e.currentTarget.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
  }, []);

  const handleMagneticLeave = useCallback((e) => {
    e.currentTarget.style.setProperty('--mag-x', '0px');
    e.currentTarget.style.setProperty('--mag-y', '0px');
  }, []);

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const mainDishImg = featureImage || backgroundImage || BannerIzakayaConfig.defaultProps.featureImage;
  const subDrinkImg = secondaryImage || BannerIzakayaConfig.defaultProps.secondaryImage;

  return (
    <div className="cq-banner-wrapper">
      <section
        ref={sectionRef}
        id={resolvedSectionId}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          '--mx': 0,
          '--my': 0,
          '--scroll-y': '0px',
          scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
          backgroundColor: bgCol,
          color: txtCol,
        }}
        className="culinary-banner select-none"
      >
        {/* 1. Giant Kinetic Parallax Background Typography + Warm Lantern Radial Glow (Strictly z-0) */}
        <div
          className="pointer-events-none absolute top-1/2 right-[8%] z-0 h-[420px] w-[420px] -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${vermilionCol}2E 0%, rgba(244, 196, 78, 0.12) 52%, transparent 74%)`,
          }}
        />
        {bgWatermark && (
          <div
            aria-hidden="true"
            className="banner-parallax-izakaya-bg pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 flex-col items-center justify-center gap-6 overflow-hidden select-none"
          >
            <span
              className="izakaya-bg-kinetic font-anton text-[clamp(4rem,11.5cqi,9.5rem)] uppercase leading-none tracking-tight whitespace-nowrap opacity-[0.045]"
              style={{
                WebkitTextStroke: `1.75px ${txtCol}`,
                color: 'transparent',
              }}
            >
              {bgWatermark}
            </span>
            <span
              className="izakaya-bg-kinetic font-anton text-[clamp(3.6rem,10cqi,8.5rem)] uppercase leading-none tracking-tight whitespace-nowrap opacity-[0.032]"
              style={{
                animationDelay: '-6s',
                WebkitTextStroke: `1.5px ${vermilionCol}`,
                color: 'transparent',
              }}
            >
              {bgWatermark}
            </span>
          </div>
        )}

        {/* 2. High-Energy Kinetic Split Poster Grid (Centered max-w-1300px) */}
        <div key={motionKey} className="banner-stage-inner banner-stage-pad flex max-w-[1300px] flex-1 flex-col justify-center">
          <div className="layout-izakaya-poster" data-content-pos={props.contentPosition || 'left'}>
            {/* Left Kinetic Slam Headline & Magnetic CTAs */}
            <div className="space-y-4">
              {eyebrow && (
                <div className="banner-block-mask">
                  <div
                    className="izakaya-crisp-slam font-space inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.18em]"
                    style={{
                      animationDelay: '0.08s',
                      backgroundColor: `${vermilionCol}1A`,
                      borderColor: `${vermilionCol}59`,
                      color: vermilionCol,
                    }}
                  >
                    <Flame className="h-3.5 w-3.5 shrink-0" />
                    <span>{eyebrow}</span>
                  </div>
                </div>
              )}

              <h1 className="font-space heading-izakaya font-bold uppercase tracking-tight" style={{ color: titleCol }}>
                {titleLine1 && (
                  <span className="banner-line-mask">
                    <span className="izakaya-crisp-slam" style={{ animationDelay: '0.18s' }}>
                      {titleLine1}
                    </span>
                  </span>
                )}
                {titleAccent && (
                  <span className="banner-line-mask">
                    <span
                      className="izakaya-crisp-slam"
                      style={{ animationDelay: '0.32s', color: vermilionCol }}
                    >
                      {titleAccent}
                    </span>
                  </span>
                )}
                {titleLine3 && (
                  <span className="banner-line-mask">
                    <span className="izakaya-crisp-slam" style={{ animationDelay: '0.46s' }}>
                      {titleLine3}
                    </span>
                  </span>
                )}
              </h1>

              {subtitle && (
                <div className="banner-block-mask">
                  <p
                    className="izakaya-crisp-slam font-jakarta max-w-lg text-xs leading-relaxed sm:text-sm"
                    style={{
                      animationDelay: '0.6s',
                      color: subtitleCol || txtCol,
                      opacity: subtitleCol ? 1 : 0.84,
                    }}
                  >
                    {subtitle}
                  </p>
                </div>
              )}

              {/* Magnetic Hover + Press Impact CTAs */}
              <div className="pt-2">
                <div className="izakaya-crisp-slam flex flex-wrap items-center gap-3.5" style={{ animationDelay: '0.72s' }}>
                  {primaryCtaLabel && (
                    <button
                      type="button"
                      onMouseMove={handleMagneticMove}
                      onMouseLeave={handleMagneticLeave}
                      onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                      className="izakaya-magnetic-cta font-space group inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em]"
                      style={{
                        backgroundColor: primaryBtnBg || vermilionCol,
                        color: primaryBtnText || '#131118',
                      }}
                    >
                      <span>{primaryCtaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  )}

                  {secondaryCtaLabel && (
                    <button
                      type="button"
                      onMouseMove={handleMagneticMove}
                      onMouseLeave={handleMagneticLeave}
                      onClick={(e) => triggerAction(secondaryCtaLabel, 'menu', e)}
                      className="izakaya-magnetic-cta font-space cursor-pointer rounded-xl border-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] hover:bg-white/10"
                      style={{
                        borderColor: `${txtCol}45`,
                        backgroundColor: secondaryBtnBg || 'rgba(255, 255, 255, 0.04)',
                        color: secondaryBtnText || txtCol,
                      }}
                    >
                      {secondaryCtaLabel}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Layered Angled Dish Collage + Elastic Pop-In & Floating Rating Sticker */}
            <div className="flex items-center justify-center">
              <div className="banner-parallax-izakaya-fg izakaya-collage-stage relative flex min-h-[360px] w-full max-w-[490px] items-center justify-center pt-5 pb-12 sm:min-h-[410px] sm:pt-2 sm:pb-6">
                {/* Secondary Tilted Craft Drink / Small Plate Card (Back Layer) */}
                {subDrinkImg && (
                  <div
                    className="izakaya-photo-sub absolute top-0 left-0 z-10 h-40 w-32 overflow-hidden rounded-2xl border-2 p-1.5 shadow-xl sm:top-2 sm:h-52 sm:w-44"
                    style={{
                      backgroundColor: '#1E1B26',
                      borderColor: 'rgba(255, 255, 255, 0.22)',
                    }}
                  >
                    <img
                      src={subDrinkImg}
                      alt="Craft Highball & Small Plates"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </div>
                )}

                {/* Main Tilted Hero Skewer Photo Frame (Front Layer) */}
                <div
                  className="izakaya-photo-main relative z-20 ml-12 w-full max-w-[350px] overflow-hidden rounded-2xl border-2 p-2 shadow-[0_28px_65px_rgba(0,0,0,0.75)] sm:ml-14 sm:max-w-[360px]"
                  style={{
                    backgroundColor: '#FAF5EC',
                    borderColor: '#FAF5EC',
                  }}
                >
                  <div className="aspect-[4/3.6] w-full overflow-hidden rounded-xl bg-[#1A1721]">
                    <img
                      src={mainDishImg}
                      alt={dishTag || 'Izakaya Signature Dish'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {dishTag && (
                    <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-0.5 text-[#131118]">
                      <span className="font-space text-[10.5px] font-bold uppercase tracking-wider">{dishTag}</span>
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: vermilionCol }}
                      />
                    </div>
                  )}
                </div>

                {/* Elastic Overshoot Floating Review Sticker — Đặt dưới khung Polaroid để không che chữ dishTag */}
                {(ratingScore || ratingCaption) && (
                  <div
                    className="izakaya-rating-sticker absolute bottom-0 left-1 z-30 rounded-2xl border-2 px-3.5 py-2 shadow-2xl sm:-bottom-1 sm:left-4 sm:px-4 sm:py-2.5"
                    style={{
                      backgroundColor: '#F4C44E',
                      borderColor: '#131118',
                      color: '#131118',
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span className="font-space text-xs font-extrabold uppercase tracking-wide">{ratingScore}</span>
                    </div>
                    {ratingCaption && (
                      <p className="font-jakarta mt-0.5 text-[10px] font-bold opacity-80">{ratingCaption}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {modalElement}
      </section>
    </div>
  );
}
