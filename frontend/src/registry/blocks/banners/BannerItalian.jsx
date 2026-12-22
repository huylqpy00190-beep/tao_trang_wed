import React from 'react';
import { ArrowRight, Flame, UtensilsCrossed } from 'lucide-react';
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
  { name: 'Tagliolini al Tartufo Bianco', price: '€38', desc: '40-yolk hand-cut pasta, cultured Alpine butter, Alba white truffle' },
  { name: 'Pizza Burrata & Prosciutto 24M', price: '€27', desc: '72-hour sourdough crust, San Marzano DOP, creamy Puglia burrata' },
  { name: 'Tiramisù Classico della Nonna', price: '€16', desc: 'Espresso-steeped savoiardi, organic mascarpone zabaglione, cacao' },
];

export const BannerItalianConfig = {
  type: 'BannerItalian',
  category: '02_banners',
  variantCode: '02 · Modern Italian',
  iconName: 'Utensils',
  label: '02 · Modern Italian (3-Col Editorial Arch)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    eyebrow: 'FATTO A MANO • DAL 1988',
    titleLine1: 'Sun-Kissed',
    titleAccent: 'Artisanal Pasta',
    titleLine3: '& Wood Fire.',
    subtitle:
      'Hand-rolled organic pasta, volcanic San Marzano tomatoes, and Tuscan natural cellar wines.',
    primaryCtaLabel: 'View Menu',
    secondaryCtaLabel: 'Book a Table',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=85',
    insetImage:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
    insetTitle: 'Neapolitan Wood-Oven',
    insetSub: '485°C Oak-Fired Sourdough',
    spineMetricTop: '40-YOLK',
    spineMetricLabel: 'Fresh Semolina Batch',
    stampText: 'FATTO A MANO • CUCINA ARTIGIANALE •',
    footerLeft: '{{business.address}}',
    footerCenter: 'Ẩm Thực Tươi Ngon • Quầy Nướng & Hải Sản',
    footerRight: 'Phục Vụ Trưa & Tối • 10:30 – 22:30',
    backgroundColor: '#FAF4E8',
    textColor: '#243E32',
    accentColor: '#C84B31',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'eyebrow', label: 'Nhãn truyền thống (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng Terracotta)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Trái (View Menu)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phải (Book a Table)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh vòm kiến trúc Pasta chính', type: 'image' },
    { key: 'insetImage', label: 'Ảnh món lò củi phụ bên dưới vòm', type: 'image' },
    { key: 'insetTitle', label: 'Tiêu đề thẻ món phụ', type: 'text' },
    { key: 'insetSub', label: 'Mô tả thẻ món phụ', type: 'text' },
    { key: 'stampText', label: 'Chữ vòng con dấu xoay giữa trang', type: 'text' },
    { key: 'spineMetricTop', label: 'Chỉ số cột giữa (vd: 40-YOLK)', type: 'text' },
    { key: 'spineMetricLabel', label: 'Nhãn chỉ số cột giữa', type: 'text' },
    { key: 'footerLeft', label: 'Thông tin chân Banner (Trái)', type: 'text' },
    { key: 'footerCenter', label: 'Điểm nhấn chân Banner (Giữa)', type: 'text' },
    { key: 'footerRight', label: 'Khung giờ chân Banner (Phải)', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Kem Travertine', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Xanh Olive', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Đỏ Terracotta', type: 'color' },
  ],
};

export default function BannerItalian(props) {
  const {
    sectionId,
    brandName = 'Cucina Artigianale',
    eyebrow = 'FATTO A MANO • DAL 1988',
    titleLine1 = 'Sun-Kissed',
    titleAccent = 'Artisanal Pasta',
    titleLine3 = '& Wood Fire.',
    subtitle = '',
    primaryCtaLabel = 'View Menu',
    secondaryCtaLabel = 'Book a Table',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    insetImage = '',
    insetTitle = 'Neapolitan Wood-Oven',
    insetSub = '485°C Oak-Fired Sourdough',
    spineMetricTop = '40-YOLK',
    spineMetricLabel = 'Fresh Semolina Batch',
    stampText = 'FATTO A MANO • CUCINA ARTIGIANALE •',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const idSuffix = React.useId().replace(/:/g, '');
  const stampPathId = `soleStampPath-${idSuffix}`;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#FAF4E8',
    textColor: '#243E32',
    accentColor: '#C84B31',
  });
  const { bgCol, txtCol, accCol, titleCol, subtitleCol, primaryBtnBg, primaryBtnText, secondaryBtnBg, secondaryBtnText } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Modern Italian Restaurant',
    accentColor: accCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const mainImg = featureImage || backgroundImage || BannerItalianConfig.defaultProps.featureImage;
  const subImg = insetImage || BannerItalianConfig.defaultProps.insetImage;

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
        {/* 1. Architectural Roman Arch Watermark Lines (Background z-0, low contrast clear of text) */}
        <svg
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.055]"
          style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0px) * -0.4), 0)' }}
          viewBox="0 0 1280 720"
          fill="none"
        >
          <path d="M860 720V250C860 132 955 38 1072 38C1188 38 1280 132 1280 250V720" stroke={accCol} strokeWidth="1.4" />
          <circle cx="64" cy="672" r="145" stroke={txtCol} strokeWidth="1" strokeDasharray="6 6" />
        </svg>

        {/* 2. Sunlight Sweep: Diagonal Warm Mediterranean Sunbeam (Background z-0 shifted away from left headline) */}
        <div
          className="sole-sunlight-sweep pointer-events-none absolute -inset-y-32 left-[44%] z-0 w-[420px]"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(229,169,60,0.2), rgba(200,75,49,0.08), transparent)',
          }}
        />

        {/* 3. Orbital Floating Ingredient Elements (Strictly z-1 in safe outer margins away from text) */}
        <svg
          width="38"
          height="38"
          viewBox="0 0 48 48"
          className="sole-orbit-basil banner-decor-layer cq-particle-extra absolute bottom-7 left-7 opacity-35"
        >
          <path d="M10 38 C10 15, 26 7, 39 10 C37 26, 28 38, 10 38 Z" fill={txtCol} />
          <path d="M11 37 L34 14" stroke={bgCol} strokeWidth="1.5" strokeOpacity="0.65" />
        </svg>
        <svg
          width="32"
          height="32"
          viewBox="0 0 36 36"
          className="sole-orbit-olive banner-decor-layer cq-particle-extra absolute top-7 right-8 opacity-45"
        >
          <ellipse cx="18" cy="20" rx="8" ry="11" transform="rotate(-22 18 20)" fill="#E5A93C" />
          <path d="M15 9 C17 4, 23 4, 25 8" stroke={txtCol} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>

        {/* 4. Main Content Frame (Full-Screen Vertical Balance, No Header, No Logo) */}
        <div key={motionKey} className="banner-stage-inner banner-stage-pad flex flex-1 flex-col justify-between gap-6">
          {/* Multi-Directional Split-Screen 3-Column Editorial Body */}
          <div className="layout-sole-triptych my-auto py-3" data-content-pos={props.contentPosition || 'left'}>
            {/* Column 1 — Split from Left + Anti-Clipping Typography Stagger */}
            <div className="sole-split-left space-y-4">
              {eyebrow && (
                <div className="banner-block-mask">
                  <div
                    className="sole-type-stagger font-jakarta inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.18em]"
                    style={{
                      animationDelay: '0.1s',
                      backgroundColor: `${accCol}12`,
                      borderColor: `${accCol}38`,
                      color: accCol,
                    }}
                  >
                    <UtensilsCrossed className="h-3 w-3" />
                    <span>{eyebrow}</span>
                  </div>
                </div>
              )}

              <h1
                className="font-playfair heading-sole"
                style={{ color: titleCol }}
              >
                {titleLine1 && (
                  <span className="banner-line-mask">
                    <span className="sole-type-stagger font-bold" style={{ animationDelay: '0.22s' }}>
                      {titleLine1}
                    </span>
                  </span>
                )}
                {titleAccent && (
                  <span className="banner-line-mask">
                    <span
                      className="sole-type-stagger font-fraunces font-normal italic"
                      style={{ animationDelay: '0.4s', color: accCol }}
                    >
                      {titleAccent}
                    </span>
                  </span>
                )}
                {titleLine3 && (
                  <span className="banner-line-mask">
                    <span className="sole-type-stagger font-bold" style={{ animationDelay: '0.58s' }}>
                      {titleLine3}
                    </span>
                  </span>
                )}
              </h1>

              {subtitle && (
                <div className="banner-block-mask">
                  <p
                    className="sole-type-stagger font-jakarta max-w-md text-xs leading-relaxed sm:text-sm"
                    style={{
                      animationDelay: '0.74s',
                      color: subtitleCol || txtCol,
                      opacity: subtitleCol ? 1 : 0.82,
                    }}
                  >
                    {subtitle}
                  </p>
                </div>
              )}

              <div className="pt-2">
                <div className="sole-type-stagger flex flex-wrap items-center gap-3" style={{ animationDelay: '0.88s' }}>
                  {primaryCtaLabel && (
                    <button
                      type="button"
                      onClick={(e) => triggerAction(primaryCtaLabel, null, e)}
                      className="sole-btn-magnetic font-jakarta group cursor-pointer rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-wider shadow-md"
                      style={{
                        backgroundColor: primaryBtnBg || txtCol,
                        color: primaryBtnText || bgCol,
                      }}
                    >
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <span>{primaryCtaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </button>
                  )}

                  {secondaryCtaLabel && (
                    <button
                      type="button"
                      onClick={(e) => triggerAction(secondaryCtaLabel, null, e)}
                      className="sole-btn-magnetic font-jakarta cursor-pointer rounded-full border-2 px-6 py-3 text-xs font-bold uppercase tracking-wider"
                      style={{
                        borderColor: accCol,
                        backgroundColor: secondaryBtnBg || 'transparent',
                        color: secondaryBtnText || accCol,
                      }}
                    >
                      <span className="relative z-10">{secondaryCtaLabel}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Column 2 — Split from Bottom + Fast-Spin Decelerating Artisanal Stamp + Orbiting Tomato */}
            <div className="cq-desktop-only">
              <div
                className="sole-split-bottom flex flex-col items-center justify-center gap-6 border-x border-dashed py-6"
                style={{ borderColor: `${txtCol}24` }}
              >
                <svg width="34" height="34" viewBox="0 0 40 40" className="sole-orbit-tomato">
                  <circle cx="20" cy="23" r="11.5" fill={accCol} />
                  <circle cx="16" cy="19" r="2.5" fill={bgCol} fillOpacity="0.45" />
                  <path
                    d="M20 11C17 7 13 9 15 12.5M20 11C23 7 27 9 25 12.5M20 11V6"
                    stroke={txtCol}
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>

                {stampText && (
                  <div className="sole-stamp-wrap h-24 w-24">
                    <div
                      className="sole-stamp-spin flex h-full w-full items-center justify-center rounded-full border p-1.5 shadow-sm"
                      style={{ backgroundColor: bgCol, borderColor: `${accCol}55` }}
                    >
                      <svg viewBox="0 0 100 100" className="h-full w-full">
                        <defs>
                          <path id={stampPathId} d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
                        </defs>
                        <text
                          fill={accCol}
                          fontSize="8.7"
                          fontWeight="700"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          letterSpacing="1.7"
                        >
                          <textPath href={`#${stampPathId}`}>{stampText}</textPath>
                        </text>
                      </svg>
                    </div>
                  </div>
                )}

                <div className="text-center">
                  <span className="font-playfair block whitespace-nowrap text-sm font-bold" style={{ color: txtCol }}>
                    {spineMetricTop}
                  </span>
                  <span className="font-jakarta mt-0.5 block whitespace-nowrap text-[9px] uppercase tracking-wider opacity-70">
                    {spineMetricLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Column 3 — Split from Right + Enlarged 3D Roman Arch Pasta Stage + Diagonal Image Wipe */}
            <div className="sole-split-right flex items-center justify-center">
              <div className="banner-parallax-sole sole-arch-stage w-full max-w-[485px]">
                <div className="sole-3d-arch-swing relative mx-auto aspect-[5/4] w-full">
                  <div
                    className="pointer-events-none absolute -inset-2 translate-x-2 translate-y-2 rounded-t-[999px] border-2"
                    style={{ borderColor: `${accCol}59` }}
                  />
                  <div className="group relative h-full w-full overflow-hidden rounded-t-[999px] bg-[#E8DFD1] shadow-xl">
                    <img
                      src={mainImg}
                      alt={insetTitle || 'Artisanal Pasta'}
                      className="sole-diagonal-wipe h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Diagonal Pop Wood-Fired Dish Strip */}
                {(insetTitle || insetSub) && (
                  <div
                    className="sole-card-diag mt-4 flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 shadow-md"
                    style={{
                      backgroundColor: '#FFFDF8',
                      borderColor: `${txtCol}1F`,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {subImg && (
                        <img
                          src={subImg}
                          alt={insetTitle}
                          className="h-11 w-14 shrink-0 rounded-xl object-cover"
                        />
                      )}
                      <div>
                        {insetTitle && (
                          <p className="font-playfair text-xs font-bold sm:text-sm" style={{ color: txtCol }}>
                            {insetTitle}
                          </p>
                        )}
                        {insetSub && (
                          <p className="font-jakarta text-[10.5px] font-semibold" style={{ color: accCol }}>
                            {insetSub}
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${accCol}15`, color: accCol }}
                    >
                      <Flame className="h-4 w-4" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Footer Strip */}
          <div
            className="sole-split-bottom font-jakarta flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70"
            style={{ animationDelay: '0.85s', borderColor: `${txtCol}1A` }}
          >
            <span>{props.footerLeft ?? '{{business.address}}'}</span>
            <span className="hidden sm:inline" style={{ color: accCol }}>
              {props.footerCenter ?? 'Ẩm Thực Tươi Ngon • Quầy Nướng & Hải Sản'}
            </span>
            <span>{props.footerRight ?? 'Phục Vụ Trưa & Tối • 10:30 – 22:30'}</span>
          </div>
        </div>

        {modalElement}
      </section>
    </div>
  );
}
