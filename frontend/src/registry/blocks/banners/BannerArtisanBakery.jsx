import React from 'react';
import { ArrowRight, Coffee, Sparkles, Wheat } from 'lucide-react';
import { resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  BANNER_TRIPTYCH_POSITION_FIELD,
  COMMON_BANNER_ACTION_SCHEMA,
  createMenuPreviewSchemaField,
  resolveBannerPalette,
  useBannerAction,
  useBannerMotionStage,
} from './bannerShared.jsx';

const DEFAULT_MENU_PREVIEW = [
  {
    name: '27-Layer AOP Cultured Butter Croissant',
    price: '$7.50',
    desc: 'Laminated with Normandy Charentes-Poitou butter, baked fresh every two hours from 06:30 AM',
  },
  {
    name: '72h Country Levain & Whipped Ricotta Tartine',
    price: '$18.50',
    desc: 'Stone-milled heirloom wheat sourdough, roasted figs, wildflower honeycomb, pistachio dukkah',
  },
  {
    name: 'Single-Origin Ethiopian Yirgacheffe Pour-Over',
    price: '$8.00',
    desc: 'Light-roasted floral bergamot & white peach notes, hand-brewed to order at 93°C',
  },
];

export const BannerArtisanBakeryConfig = {
  type: 'BannerArtisanBakery',
  category: '02_banners',
  variantCode: '09 · Bakery & Coffee',
  iconName: 'ChefHat',
  label: '09 · Artisan Bakery, Brunch & Specialty Coffee (Editorial Ribbon)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'center',
    eyebrow: 'BOULANGERIE ARTISANALE & SPECIALTY ROASTERY',
    titleLine1: 'Golden Layers,',
    titleAccent: 'Slow-Fermented',
    titleLine3: '& Morning Pour.',
    subtitle:
      '72-hour wild levain sourdough, warm butter viennoiserie, and small-batch specialty coffee.',
    primaryCtaLabel: 'View Menu',
    secondaryCtaLabel: 'Book a Table',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    leftImage:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
    leftCaption: '06:30 AM • Stone-Deck Oven Pull',
    featureImage:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
    rightCaption: 'Single-Origin Pour-Over & All-Day Brunch',
    marqueeItemsText:
      '✦ NORMANDY AOP CULTURED BUTTER | ✦ 72-HOUR WILD SOURDOUGH LEVAIN | ✦ STONE-MILLED ORGANIC FLOUR | ✦ SINGLE-ORIGIN ETHIOPIAN ARABICA | ✦ ALL-DAY ARTISAN TARTINE BRUNCH',
    backgroundColor: '#FBF6EE',
    textColor: '#2B1E17',
    accentColor: '#B86B35',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_TRIPTYCH_POSITION_FIELD,
    { key: 'eyebrow', label: 'Nhãn tiệm bánh & cà phê (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng Caramel)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (View Menu)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (Book a Table)', type: 'text' },
    { key: 'leftImage', label: 'Ảnh Khung vòm Trái (Bánh nướng thủ công)', type: 'image' },
    { key: 'leftCaption', label: 'Chú thích dưới khung ảnh trái', type: 'text' },
    { key: 'featureImage', label: 'Ảnh Khung vòm Phải (Specialty Coffee & Brunch)', type: 'image' },
    { key: 'rightCaption', label: 'Chú thích dưới khung ảnh phải', type: 'text' },
    { key: 'marqueeItemsText', label: 'Dải Marquee nguyên liệu chân Banner (ngăn cách bằng |)', type: 'textarea' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Kem bơ ấm (Pastry Cream)', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Nâu hạt rang (Espresso Brown)', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Vỏ bánh nướng (Caramel Amber)', type: 'color' },
  ],
};

export default function BannerArtisanBakery(props) {
  const {
    sectionId,
    brandName = 'Artisan Bakery & Roastery',
    eyebrow = 'BOULANGERIE ARTISANALE & SPECIALTY ROASTERY',
    titleLine1 = 'Golden Layers,',
    titleAccent = 'Slow-Fermented',
    titleLine3 = '& Morning Pour.',
    subtitle = '',
    primaryCtaLabel = 'View Menu',
    secondaryCtaLabel = 'Book a Table',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    leftImage = '',
    leftCaption = '06:30 AM • Stone-Deck Oven Pull',
    featureImage = '',
    backgroundImage = '',
    rightCaption = 'Single-Origin Pour-Over & All-Day Brunch',
    marqueeItemsText =
      '✦ NORMANDY AOP CULTURED BUTTER | ✦ 72-HOUR WILD SOURDOUGH LEVAIN | ✦ STONE-MILLED ORGANIC FLOUR | ✦ SINGLE-ORIGIN ETHIOPIAN ARABICA | ✦ ALL-DAY ARTISAN TARTINE BRUNCH',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#FBF6EE',
    textColor: '#2B1E17',
    accentColor: '#B86B35',
  });
  const {
    bgCol,
    txtCol: espressoCol,
    accCol: caramelCol,
    titleCol,
    subtitleCol,
    primaryBtnBg,
    primaryBtnText,
    secondaryBtnBg,
    secondaryBtnText,
  } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Artisan Bakery, Brunch & Specialty Coffee',
    accentColor: caramelCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const pastryImg = leftImage || BannerArtisanBakeryConfig.defaultProps.leftImage;
  const coffeeImg = featureImage || backgroundImage || BannerArtisanBakeryConfig.defaultProps.featureImage;
  const marqueeList = String(marqueeItemsText || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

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
          color: espressoCol,
        }}
        className="culinary-banner select-none"
      >
        {/* 1. Slow Morning Sunlight Gradient Shift & Soft Architectural Ribbon Arcs (Strictly z-0) */}
        <div
          className="ribbon-dawn-glow pointer-events-none absolute -top-24 left-[18%] z-0 h-[420px] w-[620px] rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, rgba(245, 189, 108, 0.34) 0%, ${caramelCol}18 48%, transparent 74%)`,
          }}
        />
        <div
          className="ribbon-dawn-glow pointer-events-none absolute right-[10%] -bottom-24 z-0 h-[340px] w-[460px] rounded-full blur-3xl"
          style={{
            animationDelay: '-5.5s',
            background: `radial-gradient(circle, ${caramelCol}22 0%, rgba(235, 198, 148, 0.16) 52%, transparent 76%)`,
          }}
        />
        <svg
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.06]"
          viewBox="0 0 1320 760"
          fill="none"
        >
          <path d="M -40 620 C 320 490, 980 710, 1360 540" stroke={caramelCol} strokeWidth="1.5" />
          <path d="M -40 160 C 360 280, 940 60, 1360 210" stroke={espressoCol} strokeWidth="1" strokeDasharray="5 7" />
        </svg>

        {/* 2. Main Editorial 3-Column Magazine Stage */}
        <div key={motionKey} className="relative z-20 flex flex-1 flex-col justify-between">
          <div className="banner-stage-inner banner-stage-pad my-auto">
            <div className="layout-ribbon-triptych" data-content-pos={props.contentPosition || 'center'}>
              {/* Column 1 (Left): Top-to-Bottom Arch Mask Reveal (Pastry & Viennoiserie) */}
              <div className="layout-ribbon-left flex flex-col items-center">
                <div className="banner-parallax-ribbon-l ribbon-arch-card w-full max-w-[305px]">
                  <div className="relative">
                    <div
                      className="pointer-events-none absolute -inset-2 rounded-t-[999px] rounded-b-3xl border border-dashed"
                      style={{ borderColor: `${caramelCol}50` }}
                    />
                    <div
                      className="ribbon-arch-down relative aspect-[3/3.8] w-full overflow-hidden rounded-t-[999px] rounded-b-3xl border-4 shadow-xl"
                      style={{ borderColor: '#FFFFFF', backgroundColor: '#EFE5D5' }}
                    >
                      <img
                        src={pastryImg}
                        alt={leftCaption || 'Artisan Laminated Croissant'}
                        className="ribbon-arch-img h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  {leftCaption && (
                    <div className="mt-3 flex items-center justify-center gap-1.5 text-center">
                      <Wheat className="h-3.5 w-3.5 shrink-0" style={{ color: caramelCol }} />
                      <span
                        className="font-jakarta text-[10.5px] font-semibold uppercase tracking-[0.16em] opacity-80"
                        style={{ color: espressoCol }}
                      >
                        {leftCaption}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Column 2 (Center): Editorial Story, Masked Slide Headline with Italic Accent & Dual CTAs */}
              <div className="layout-ribbon-center relative z-20 mx-auto flex max-w-xl flex-col items-center space-y-4 pb-2 text-center">
                {eyebrow && (
                  <div className="banner-block-mask">
                    <div
                      className="ribbon-mask-slide font-jakarta inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em]"
                      style={{
                        animationDelay: '0.1s',
                        backgroundColor: 'rgba(255, 255, 255, 0.78)',
                        borderColor: `${caramelCol}45`,
                        color: caramelCol,
                      }}
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{eyebrow}</span>
                    </div>
                  </div>
                )}

                <h1 className="font-dm-serif heading-ribbon" style={{ color: titleCol }}>
                  {titleLine1 && (
                    <span className="banner-line-mask">
                      <span className="ribbon-mask-slide" style={{ animationDelay: '0.22s' }}>
                        {titleLine1}
                      </span>
                    </span>
                  )}
                  {titleAccent && (
                    <span className="banner-line-mask">
                      <span
                        className="ribbon-mask-slide relative inline-block font-fraunces font-normal italic"
                        style={{ animationDelay: '0.38s', color: caramelCol }}
                      >
                        <span>{titleAccent}</span>
                        <span
                          aria-hidden="true"
                          className="ribbon-italic-underline pointer-events-none absolute right-1 -bottom-0.5 left-1 h-[2px] rounded-full opacity-45"
                          style={{ backgroundColor: caramelCol }}
                        />
                      </span>
                    </span>
                  )}
                  {titleLine3 && (
                    <span className="banner-line-mask">
                      <span className="ribbon-mask-slide" style={{ animationDelay: '0.54s' }}>
                        {titleLine3}
                      </span>
                    </span>
                  )}
                </h1>

                {subtitle && (
                  <div className="py-0.5">
                    <p
                      className="ribbon-mask-slide font-jakarta max-w-md text-xs leading-relaxed sm:text-sm"
                      style={{
                        animationDelay: '0.42s',
                        color: subtitleCol || espressoCol,
                        opacity: subtitleCol ? 1 : 0.84,
                      }}
                    >
                      {subtitle}
                    </p>
                  </div>
                )}

                <div className="pt-1.5">
                  <div
                    className="ribbon-mask-slide flex flex-wrap items-center justify-center gap-3"
                    style={{ animationDelay: '0.52s' }}
                  >
                    {primaryCtaLabel && (
                      <button
                        type="button"
                        onClick={(e) => triggerAction(primaryCtaLabel, null, e)}
                        className="ribbon-cta-pill font-jakarta group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] shadow-md"
                        style={{
                          backgroundColor: primaryBtnBg || espressoCol,
                          color: primaryBtnText || bgCol,
                        }}
                      >
                        <span>{primaryCtaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    )}

                    {secondaryCtaLabel && (
                      <button
                        type="button"
                        onClick={(e) => triggerAction(secondaryCtaLabel, null, e)}
                        className="ribbon-cta-pill font-jakarta cursor-pointer rounded-full border-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em]"
                        style={{
                          borderColor: caramelCol,
                          backgroundColor: secondaryBtnBg || 'rgba(255, 255, 255, 0.6)',
                          color: secondaryBtnText || caramelCol,
                        }}
                      >
                        {secondaryCtaLabel}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Column 3 (Right): Counter-Direction Bottom-to-Top Capsule Arch Reveal (Coffee & Brunch) */}
              <div className="layout-ribbon-right flex flex-col items-center">
                <div className="banner-parallax-ribbon-r ribbon-arch-card w-full max-w-[305px]">
                  <div className="relative">
                    <div
                      className="pointer-events-none absolute -inset-2 rounded-t-3xl rounded-b-[999px] border border-dashed"
                      style={{ borderColor: `${espressoCol}28` }}
                    />
                    <div
                      className="ribbon-arch-up relative aspect-[3/3.8] w-full overflow-hidden rounded-t-3xl rounded-b-[999px] border-4 shadow-xl"
                      style={{ borderColor: '#FFFFFF', backgroundColor: '#EFE5D5' }}
                    >
                      <img
                        src={coffeeImg}
                        alt={rightCaption || 'Specialty Pour-Over Coffee & Brunch'}
                        className="ribbon-arch-img h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  {rightCaption && (
                    <div className="mt-3 flex items-center justify-center gap-1.5 text-center">
                      <Coffee className="h-3.5 w-3.5 shrink-0" style={{ color: caramelCol }} />
                      <span
                        className="font-jakarta text-[10.5px] font-semibold uppercase tracking-[0.16em] opacity-80"
                        style={{ color: espressoCol }}
                      >
                        {rightCaption}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Ingredient Ribbon Marquee (Smooth Glide + Pauses on Hover) */}
          {marqueeList.length > 0 && (
            <div
              className="ribbon-marquee-wrap relative z-20 overflow-hidden border-t py-3"
              style={{
                borderColor: `${espressoCol}18`,
                backgroundColor: `${caramelCol}14`,
              }}
            >
              <div
                className="ribbon-marquee-track font-jakarta text-[10.5px] font-bold uppercase tracking-[0.24em]"
                style={{ color: espressoCol }}
              >
                {[0, 1].map((dupIdx) => (
                  <div key={dupIdx} className="flex items-center gap-8 px-4">
                    {marqueeList.map((item, idx) => (
                      <span key={`${dupIdx}-${idx}`} className="whitespace-nowrap opacity-85">
                        {item}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {modalElement}
      </section>
    </div>
  );
}
