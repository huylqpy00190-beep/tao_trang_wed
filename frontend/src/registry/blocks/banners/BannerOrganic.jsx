import React from 'react';
import { Sprout, Sun } from 'lucide-react';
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
  { name: 'Dawn Heirloom Harvest Bowl', price: '$26', desc: 'Morning-picked greens, ember-roasted heirloom carrots, sprouted grains, tahini silk' },
  { name: 'Oak-Roasted Wild Maitake', price: '$32', desc: 'Foraged forest mushrooms, smoked pine nut emulsion, cold-pressed thyme oil' },
  { name: 'Raw Honeycomb & Black Fig Tart', price: '$15', desc: 'Estate apiary wildflower honey, wood-roasted figs, stone-milled buckwheat pastry' },
];

export const BannerOrganicConfig = {
  type: 'BannerOrganic',
  category: '02_banners',
  variantCode: '05 · Organic Farm',
  iconName: 'Leaf',
  label: '05 · Organic Farm (Botanical Sanctuary)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'right',
    eyebrow: 'REGENERATIVE FARM-TO-TABLE KITCHEN',
    titleLine1: 'Rooted in Soil,',
    titleAccent: 'Plated with Grace.',
    subtitle:
      'Dawn-harvested heirloom produce from 4km away, wild botanicals, and warm wood-hearth cooking.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85',
    provenanceBadge: 'Harvested 4km Away • 100% Certified Organic',
    stat1Val: '05:30 AM',
    stat1Label: 'Dawn Garden Harvest',
    stat2Val: '100%',
    stat2Label: 'Heirloom & Zero-Pesticide',
    stat3Val: '4.0 KM',
    stat3Label: 'Field-to-Kitchen Radius',
    backgroundColor: '#F3EFE6',
    textColor: '#1D3729',
    accentColor: '#D49A42',
    earthColor: '#8C583A',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'eyebrow', label: 'Nhãn triết lý nông trại (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng màu đất Terracotta)', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Book a Table)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh món ăn khung Blob hữu cơ bên trái', type: 'image' },
    { key: 'provenanceBadge', label: 'Nhãn chứng nhận thu hoạch dưới ảnh', type: 'text' },
    { key: 'stat1Val', label: 'Chỉ số nông trại 1 (Giá trị)', type: 'text' },
    { key: 'stat1Label', label: 'Chỉ số nông trại 1 (Nhãn)', type: 'text' },
    { key: 'stat2Val', label: 'Chỉ số nông trại 2 (Giá trị)', type: 'text' },
    { key: 'stat2Label', label: 'Chỉ số nông trại 2 (Nhãn)', type: 'text' },
    { key: 'stat3Val', label: 'Chỉ số nông trại 3 (Giá trị)', type: 'text' },
    { key: 'stat3Label', label: 'Chỉ số nông trại 3 (Nhãn)', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Linen tự nhiên', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Xanh rừng Sage', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Vàng lúa mạch', type: 'color' },
  ],
};

export default function BannerOrganic(props) {
  const {
    sectionId,
    brandName = 'Organic Farm Kitchen',
    eyebrow = 'REGENERATIVE FARM-TO-TABLE KITCHEN',
    titleLine1 = 'Rooted in Soil,',
    titleAccent = 'Plated with Grace.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    provenanceBadge = 'Harvested 4km Away • 100% Certified Organic',
    stat1Val = '05:30 AM',
    stat1Label = 'Dawn Garden Harvest',
    stat2Val = '100%',
    stat2Label = 'Heirloom & Zero-Pesticide',
    stat3Val = '4.0 KM',
    stat3Label = 'Field-to-Kitchen Radius',
    earthColor = '#8C583A',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#F3EFE6',
    textColor: '#1D3729',
    accentColor: '#D49A42',
  });
  const { bgCol, txtCol: forestCol, accCol: wheatCol, titleCol, subtitleCol, primaryBtnBg, primaryBtnText, secondaryBtnBg, secondaryBtnText } = palette;
  const terracottaCol = earthColor || '#8C583A';

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Organic Farm Restaurant',
    accentColor: wheatCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const bowlImg = featureImage || backgroundImage || BannerOrganicConfig.defaultProps.featureImage;
  const farmStats = [
    { val: stat1Val, label: stat1Label },
    { val: stat2Val, label: stat2Label },
    { val: stat3Val, label: stat3Label },
  ].filter((s) => s.val || s.label);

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
          color: forestCol,
        }}
        className="culinary-banner select-none"
      >
        {/* 1. Sun Ray Sweep: Morning Greenhouse Sunbeams Fanning Across Background (z-0) */}
        <div
          className="verdure-sunray-sweep pointer-events-none absolute -inset-y-28 left-[14%] z-0 w-[400px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${wheatCol}32, rgba(255,250,235,0.22), transparent)`,
          }}
        />
        <div
          className="pointer-events-none absolute -top-24 -left-24 z-0 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: `${forestCol}14` }}
        />

        {/* 2. Growing Leaf Animation: Subtle Corner SVG Vine strictly at z-0 behind foreground text */}
        <svg
          key={`vine-${motionKey}`}
          className="pointer-events-none absolute -right-4 -bottom-4 z-0 h-52 w-52 opacity-[0.13]"
          style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0px) * -0.4), 0)' }}
          viewBox="0 0 260 260"
          fill="none"
        >
          <path
            d="M 250 260 C 200 200, 180 120, 110 70 C 80 48, 50 40, 20 35"
            stroke={forestCol}
            strokeWidth="2.2"
            strokeLinecap="round"
            className="verdure-leaf-grow"
          />
          <path
            d="M 165 130 C 195 100, 225 105, 235 80 C 200 80, 175 95, 165 130 Z"
            fill={`${forestCol}1F`}
            stroke={forestCol}
            strokeWidth="1.6"
            className="verdure-leaf-unfurl"
          />
          <path
            d="M 120 82 C 95 105, 70 100, 58 125 C 92 120, 110 108, 120 82 Z"
            fill={`${terracottaCol}20`}
            stroke={terracottaCol}
            strokeWidth="1.6"
            className="verdure-leaf-unfurl"
            style={{ animationDelay: '0.98s' }}
          />
        </svg>

        {/* 3. Multi-Trajectory Botanical Particle Motion (Placed in outer corners at z-1, away from headline) */}
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          className="verdure-botanical-orbit-a banner-decor-layer cq-tablet-up absolute top-8 left-8"
        >
          <path d="M6 26 C6 12, 18 6, 26 6 C26 16, 20 26, 6 26 Z" fill={forestCol} fillOpacity="0.26" />
          <path d="M7 25 L23 9" stroke={bgCol} strokeWidth="1.1" strokeOpacity="0.6" />
        </svg>
        <svg
          width="22"
          height="22"
          viewBox="0 0 32 32"
          className="verdure-botanical-orbit-b banner-decor-layer cq-particle-extra absolute bottom-8 left-12"
        >
          <path d="M6 26 C6 12, 18 6, 26 6 C26 16, 20 26, 6 26 Z" fill={terracottaCol} fillOpacity="0.28" />
        </svg>
        <span
          className="verdure-botanical-orbit-a banner-decor-layer cq-particle-extra absolute top-10 right-12 h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: wheatCol, animationDelay: '-3s' }}
        />

        {/* 4. Main Sanctuary Container (Centered max-w-1300px Stage, No Header, No Logo) */}
        <div key={motionKey} className="banner-stage-inner banner-stage-pad flex max-w-[1300px] flex-1 flex-col justify-center">
          <div className="layout-verdure-sanctuary" data-content-pos={props.contentPosition || 'right'}>
            {/* Left Visual Zone: Enlarged Focal Harvest Dish + Organic Shape Morphing + Foliage Canopy Opening */}
            <div className="layout-verdure-visual flex flex-col items-center justify-center">
              <div className="banner-parallax-verdure verdure-blob-stage flex w-full max-w-[495px] flex-col items-center">
                <div className="relative aspect-[11/10] w-full max-w-[475px]">
                  <div
                    className="verdure-blob-morph pointer-events-none absolute -inset-3 border-2 border-dashed opacity-45"
                    style={{ borderColor: terracottaCol, animationDelay: '-2.5s' }}
                  />
                  <div
                    className="verdure-blob-morph group relative h-full w-full overflow-hidden border-4 shadow-xl"
                    style={{ borderColor: '#FFFFFF' }}
                  >
                    <img
                      src={bowlImg}
                      alt="Organic Harvest Bowl"
                      className="verdure-dish-img h-full w-full object-cover"
                    />

                    {/* Nature Image Reveal: Dual Sculpted Botanical Leaf Canopies Opening */}
                    <div
                      className="verdure-foliage-left absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-end pr-3"
                      style={{
                        background: `linear-gradient(135deg, #14281D 0%, ${forestCol} 85%, #2D533E 100%)`,
                      }}
                    >
                      <svg width="56" height="120" viewBox="0 0 60 120" fill="none" className="opacity-35">
                        <path d="M58 60 L10 20 M58 60 L14 60 M58 60 L10 100" stroke={bgCol} strokeWidth="1.5" />
                      </svg>
                    </div>
                    <div
                      className="verdure-foliage-right absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-start pl-3"
                      style={{
                        background: `linear-gradient(225deg, #14281D 0%, #274836 85%, ${forestCol} 100%)`,
                      }}
                    >
                      <svg width="56" height="120" viewBox="0 0 60 120" fill="none" className="opacity-35">
                        <path d="M2 60 L50 20 M2 60 L46 60 M2 60 L50 100" stroke={bgCol} strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* 3D Floating Harvest Provenance Pill cleanly docked below dish */}
                {provenanceBadge && (
                  <div
                    className="verdure-harvest-3d mt-4 inline-flex items-center gap-2 rounded-full border bg-white/92 px-4 py-2 shadow-sm backdrop-blur-md"
                    style={{ animationDelay: '0.78s', borderColor: `${forestCol}22` }}
                  >
                    <Sprout className="h-3.5 w-3.5 shrink-0" style={{ color: forestCol }} />
                    <span className="font-jakarta text-[11px] font-semibold" style={{ color: forestCol }}>
                      {provenanceBadge}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Story Zone: Anti-Clipping Soil-to-Table Layered Typography + Organic CTA Morph + 3D Harvest Telemetry */}
            <div className="layout-verdure-story space-y-4">
              {eyebrow && (
                <div className="banner-block-mask">
                  <div className="verdure-soil-rise inline-flex items-center gap-2" style={{ animationDelay: '0.12s' }}>
                    <Sun className="h-3.5 w-3.5 shrink-0" style={{ color: wheatCol }} />
                    <span
                      className="font-jakarta text-[10px] font-bold uppercase tracking-[0.15em] text-balance sm:text-[10.5px] sm:tracking-[0.24em]"
                      style={{ color: terracottaCol }}
                    >
                      {eyebrow}
                    </span>
                  </div>
                </div>
              )}

              <h1
                className="font-dm-serif heading-verdure"
                style={{ color: titleCol }}
              >
                {titleLine1 && (
                  <span className="banner-line-mask">
                    <span className="verdure-soil-rise" style={{ animationDelay: '0.26s' }}>
                      {titleLine1}
                    </span>
                  </span>
                )}
                {titleAccent && (
                  <span className="banner-line-mask">
                    <span
                      className="verdure-soil-rise font-fraunces font-normal italic"
                      style={{ animationDelay: '0.44s', color: terracottaCol }}
                    >
                      {titleAccent}
                    </span>
                  </span>
                )}
              </h1>

              {subtitle && (
                <div className="banner-block-mask">
                  <p
                    className="verdure-soil-rise font-jakarta max-w-lg text-xs leading-relaxed sm:text-sm"
                    style={{
                      animationDelay: '0.6s',
                      color: subtitleCol || forestCol,
                      opacity: subtitleCol ? 1 : 0.82,
                    }}
                  >
                    {subtitle}
                  </p>
                </div>
              )}

              {/* Organic CTA Morph Buttons */}
              <div className="verdure-harvest-3d flex flex-wrap items-center gap-3.5 pt-1.5" style={{ animationDelay: '0.72s' }}>
                {primaryCtaLabel && (
                  <button
                    type="button"
                    onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                    className="verdure-cta-morph font-jakarta cursor-pointer px-6 py-3.5 text-xs font-semibold tracking-wide"
                    style={{
                      backgroundColor: primaryBtnBg || forestCol,
                      color: primaryBtnText || bgCol,
                    }}
                  >
                    {primaryCtaLabel}
                  </button>
                )}

                {secondaryCtaLabel && (
                  <button
                    type="button"
                    onClick={(e) => triggerAction(secondaryCtaLabel, 'menu', e)}
                    className="verdure-cta-morph font-jakarta cursor-pointer border-2 px-6 py-3 text-xs font-semibold tracking-wide"
                    style={{
                      borderColor: `${forestCol}55`,
                      backgroundColor: secondaryBtnBg || 'rgba(255,255,255,0.45)',
                      color: secondaryBtnText || forestCol,
                    }}
                  >
                    {secondaryCtaLabel}
                  </button>
                )}
              </div>

              {/* 3D Floating Harvest Telemetry Strip */}
              {farmStats.length > 0 && (
                <div
                  className="grid grid-cols-3 gap-3 border-t pt-4 sm:gap-5"
                  style={{ borderColor: `${forestCol}24` }}
                >
                  {farmStats.map((st, idx) => (
                    <div
                      key={idx}
                      className="verdure-harvest-3d min-w-0"
                      style={{ animationDelay: `${0.68 + idx * 0.1}s` }}
                    >
                      <span className="font-dm-serif block whitespace-nowrap text-base sm:text-lg" style={{ color: forestCol }}>
                        {st.val}
                      </span>
                      <span className="font-jakarta block text-[11px] font-medium leading-snug opacity-85" style={{ color: forestCol }}>
                        {st.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {modalElement}
      </section>
    </div>
  );
}
