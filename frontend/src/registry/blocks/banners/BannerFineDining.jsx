import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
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
  { name: 'Canard Laqué & Truffe Noire', price: '€115', desc: 'Dry-aged Challans duck, Périgord black truffle jus, parsnip silk' },
  { name: 'Homard Bleu de Bretagne', price: '€135', desc: 'Poached Brittany blue lobster, champagne sabayon, Oscietra caviar' },
  { name: 'Soufflé Grand Marnier 24K', price: '€48', desc: 'Caramelized citrus soufflé, 24k gold leaf, aged Grande Champagne cognac' },
];

export const BannerFineDiningConfig = {
  type: 'BannerFineDining',
  category: '02_banners',
  variantCode: '01 · Fine Dining',
  iconName: 'Crown',
  label: '01 · Luxury Fine Dining (Cinematic Gold)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    eyebrow: 'AUTUMN – WINTER TASTING SYMPHONY',
    titleLine1: 'The Art of',
    titleAccent: 'Gastronomic',
    titleLine3: 'Silence.',
    subtitle:
      'An intimate twelve-course tasting journey sculpted by fire, aged vintages, and candlelight.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85',
    backdropImage:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85',
    plaqueLabel: 'COURSE IV • SIGNATURE',
    plaqueDish: 'Challans Duck & Périgord Black Truffle',
    plaquePairing: 'Paired with Château Margaux 2015',
    footerLeft: '14 Place Vendôme, Paris',
    footerCenter: 'Michelin Guide • Three Stars',
    footerRight: 'Dinner Service • 19:00 – 22:30',
    backgroundColor: '#0A0908',
    textColor: '#F8F5EE',
    accentColor: '#D4AF37',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'eyebrow', label: 'Nhãn bộ sưu tập (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng ánh vàng)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Book a Table)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh món ăn nghệ thuật chính', type: 'image' },
    { key: 'backdropImage', label: 'Ảnh nền không gian Parallax', type: 'image' },
    { key: 'plaqueLabel', label: 'Nhãn thứ tự món (Course Label)', type: 'text' },
    { key: 'plaqueDish', label: 'Tên món đặc trưng dưới khung', type: 'text' },
    { key: 'plaquePairing', label: 'Gợi ý rượu vang đi kèm', type: 'text' },
    { key: 'footerLeft', label: 'Địa chỉ chân Banner', type: 'text' },
    { key: 'footerCenter', label: 'Chứng nhận giữa chân Banner', type: 'text' },
    { key: 'footerRight', label: 'Giờ phục vụ chân Banner', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Obsidian', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Ivory', type: 'color' },
    { key: 'accentColor', label: 'Màu vàng Champagne Gold', type: 'color' },
  ],
};

export default function BannerFineDining(props) {
  const {
    sectionId,
    brandName = 'Fine Dining',
    eyebrow = 'AUTUMN – WINTER TASTING SYMPHONY',
    titleLine1 = 'The Art of',
    titleAccent = 'Gastronomic',
    titleLine3 = 'Silence.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    backdropImage = '',
    plaqueLabel = 'COURSE IV • SIGNATURE',
    plaqueDish = 'Challans Duck & Périgord Black Truffle',
    plaquePairing = 'Paired with Château Margaux 2015',
    footerLeft = '14 Place Vendôme, Paris',
    footerCenter = 'Michelin Guide • Three Stars',
    footerRight = 'Dinner Service • 19:00 – 22:30',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#0A0908',
    textColor: '#F8F5EE',
    accentColor: '#D4AF37',
  });

  const { bgCol, txtCol, accCol: goldCol, titleCol, subtitleCol, primaryBtnBg, primaryBtnText, secondaryBtnBg, secondaryBtnText } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Luxury Fine Dining',
    accentColor: goldCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const dishImg = featureImage || backgroundImage || BannerFineDiningConfig.defaultProps.featureImage;
  const cellarBg = backdropImage || BannerFineDiningConfig.defaultProps.backdropImage;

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
        {/* 1. Chiaroscuro Cellar Backdrop (Background Layer z-0) */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute -inset-8 bg-cover bg-center opacity-[0.14]"
            style={{
              backgroundImage: `url("${cellarBg}")`,
              transform: 'translate3d(0, calc(var(--scroll-y, 0px) * -0.45), 0) scale(1.08)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 72% 48%, transparent 0%, ${bgCol} 78%), linear-gradient(90deg, ${bgCol} 0%, ${bgCol}E6 48%, ${bgCol}B3 100%)`,
            }}
          />
        </div>

        {/* 2. Theatrical Stage Spotlight Movement (Decorative Layer z-1) */}
        <div
          className="leclat-spotlight-primary banner-decor-layer absolute -top-32 right-[12%] h-[520px] w-[520px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${goldCol}48 0%, rgba(245,230,179,0.12) 42%, transparent 72%)`,
          }}
        />
        <div
          className="leclat-spotlight-secondary banner-decor-layer cq-particle-extra absolute -bottom-32 -left-16 h-[420px] w-[420px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${goldCol}30 0%, transparent 68%)`,
          }}
        />

        {/* 3. Gold Frame Drawing: Animated SVG Gold Perimeter + Corner Diamond Filigree (Strictly z-0 behind text) */}
        <svg
          key={`frame-${motionKey}`}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          viewBox="0 0 1280 720"
          preserveAspectRatio="none"
        >
          <rect
            x="14"
            y="14"
            width="1252"
            height="692"
            fill="none"
            stroke={goldCol}
            strokeOpacity="0.28"
            strokeWidth="1.2"
            className="leclat-frame-draw"
          />
          <polygon points="14,38 38,14 14,14" fill={goldCol} fillOpacity="0.28" className="leclat-corner-ornament" />
          <polygon points="1266,38 1242,14 1266,14" fill={goldCol} fillOpacity="0.28" className="leclat-corner-ornament" />
          <polygon points="14,682 38,706 14,706" fill={goldCol} fillOpacity="0.28" className="leclat-corner-ornament" />
          <polygon points="1266,682 1242,706 1266,706" fill={goldCol} fillOpacity="0.28" className="leclat-corner-ornament" />
        </svg>

        {/* 4. Inner Couture Stage (Full-Screen Vertical Balance, No Header, No Logo) */}
        <div key={motionKey} className="banner-stage-inner banner-stage-pad flex flex-1 flex-col justify-between gap-6">
          <div className="layout-leclat-grid my-auto py-3" data-content-pos={props.contentPosition || 'left'}>
            {/* Left Couture Column: Anti-Clipping Luxury 3D Masked Typography Reveal */}
            <div className="space-y-4">
              <div className="banner-block-mask">
                <div className="leclat-text-mask-3d flex items-center gap-3" style={{ animationDelay: '0.14s' }}>
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    <Sparkles className="h-3 w-3" style={{ color: goldCol }} />
                    <span className="h-[1px] w-8" style={{ backgroundColor: goldCol }} />
                  </span>
                  {eyebrow && (
                    <span
                      className="font-jakarta text-[10.5px] font-medium uppercase tracking-[0.3em]"
                      style={{ color: goldCol }}
                    >
                      {eyebrow}
                    </span>
                  )}
                </div>
              </div>

              <h1
                className="font-cormorant heading-leclat font-light"
                style={{ color: titleCol }}
              >
                {titleLine1 && (
                  <span className="banner-line-mask">
                    <span className="leclat-text-mask-3d" style={{ animationDelay: '0.28s' }}>
                      {titleLine1}
                    </span>
                  </span>
                )}
                {titleAccent && (
                  <span className="banner-line-mask">
                    <span
                      className="leclat-text-mask-3d font-normal italic"
                      style={{ animationDelay: '0.46s', color: goldCol }}
                    >
                      {titleAccent}
                    </span>
                  </span>
                )}
                {titleLine3 && (
                  <span className="banner-line-mask">
                    <span className="leclat-text-mask-3d" style={{ animationDelay: '0.64s' }}>
                      {titleLine3}
                    </span>
                  </span>
                )}
              </h1>

              {subtitle && (
                <div className="banner-block-mask">
                  <p
                    className="leclat-text-mask-3d font-jakarta max-w-md text-xs font-light leading-relaxed sm:text-sm"
                    style={{
                      animationDelay: '0.8s',
                      color: subtitleCol || txtCol,
                      opacity: subtitleCol ? 1 : 0.78,
                    }}
                  >
                    {subtitle}
                  </p>
                </div>
              )}

              {/* Dual Luxury CTAs with Unclipped Hover Lift & Running Gold Border Animation */}
              <div className="pt-2">
                <div className="leclat-text-mask-3d flex flex-wrap items-center gap-3.5" style={{ animationDelay: '0.94s' }}>
                  {primaryCtaLabel && (
                    <button
                      type="button"
                      onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                      className="leclat-cta-border cursor-pointer"
                    >
                      <span
                        className="font-jakarta flex items-center gap-2 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hover:bg-[#D4AF37] hover:text-[#0A0908]"
                        style={{
                          backgroundColor: primaryBtnBg || bgCol,
                          color: primaryBtnText || '#F5E6B3',
                        }}
                      >
                        <span>{primaryCtaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  )}

                  {secondaryCtaLabel && (
                    <button
                      type="button"
                      onClick={(e) => triggerAction(secondaryCtaLabel, 'menu', e)}
                      className="leclat-cta-secondary font-jakarta cursor-pointer border px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em]"
                      style={{
                        borderColor: `${goldCol}66`,
                        backgroundColor: secondaryBtnBg || 'transparent',
                        color: secondaryBtnText || txtCol,
                      }}
                    >
                      <span className="relative z-10">{secondaryCtaLabel}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Pedestal Dish Gallery: Enlarged Focal Dish + Cinematic Gold Curtains + 3D Entrance */}
            <div className="flex flex-col items-center justify-center">
              <div className="banner-parallax-leclat leclat-pedestal-stage w-full max-w-[610px]">
                <div
                  className="group relative aspect-[16/10] w-full border bg-[#13110F] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
                  style={{ borderColor: `${goldCol}80` }}
                >
                  <span className="absolute top-1 left-1 h-1.5 w-1.5" style={{ backgroundColor: goldCol }} />
                  <span className="absolute top-1 right-1 h-1.5 w-1.5" style={{ backgroundColor: goldCol }} />
                  <span className="absolute bottom-1 left-1 h-1.5 w-1.5" style={{ backgroundColor: goldCol }} />
                  <span className="absolute right-1 bottom-1 h-1.5 w-1.5" style={{ backgroundColor: goldCol }} />

                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src={dishImg}
                      alt={plaqueDish || 'Fine Dining Signature'}
                      className="leclat-3d-dish-enter h-full w-full object-cover"
                    />

                    {/* Entrance Golden Light Sweep */}
                    <div
                      className="leclat-gold-sweep absolute inset-y-0 w-32"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,244,196,0.72), rgba(212,175,55,0.35), transparent)',
                      }}
                    />
                    {/* Interactive Hover Golden Light Sweep */}
                    <div
                      className="leclat-gold-sweep-hover pointer-events-none absolute inset-y-0 w-28 opacity-0"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,244,196,0.6), transparent)',
                      }}
                    />

                    {/* Dual Cinematic Gold Curtains Opening */}
                    <div
                      className="leclat-curtain-left absolute inset-y-0 left-0 z-20 w-1/2 border-r-2"
                      style={{
                        borderColor: '#FFF3BE',
                        background: `linear-gradient(135deg, #100D08 0%, #2E230E 52%, ${goldCol} 100%)`,
                      }}
                    />
                    <div
                      className="leclat-curtain-right absolute inset-y-0 right-0 z-20 w-1/2 border-l-2"
                      style={{
                        borderColor: '#FFF3BE',
                        background: `linear-gradient(225deg, #100D08 0%, #2E230E 52%, ${goldCol} 100%)`,
                      }}
                    />
                  </div>
                </div>

                {/* 3D Flip Sommelier Tasting Plaque */}
                {(plaqueLabel || plaqueDish) && (
                  <div
                    className="leclat-plaque-reveal mt-3.5 flex flex-wrap items-center justify-between gap-2 border px-4 py-2.5 backdrop-blur-md"
                    style={{
                      backgroundColor: 'rgba(20, 18, 16, 0.92)',
                      borderColor: `${goldCol}55`,
                    }}
                  >
                    <div>
                      {plaqueLabel && (
                        <p
                          className="font-jakarta text-[9px] font-semibold uppercase tracking-[0.26em]"
                          style={{ color: goldCol }}
                        >
                          {plaqueLabel}
                        </p>
                      )}
                      {plaqueDish && (
                        <p className="font-cormorant text-base italic leading-snug" style={{ color: txtCol }}>
                          {plaqueDish}
                        </p>
                      )}
                    </div>
                    {plaquePairing && (
                      <span className="font-jakarta text-[10px] tracking-wider opacity-70" style={{ color: txtCol }}>
                        {plaquePairing}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Architectural Michelin Telemetry Bar */}
          {(footerLeft || footerCenter || footerRight) && (
            <div className="banner-block-mask">
              <div
                className="leclat-text-mask-3d font-jakarta flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] uppercase tracking-[0.22em] opacity-65"
                style={{ animationDelay: '1.08s' }}
              >
                <span>{footerLeft}</span>
                {footerCenter && (
                  <span className="hidden sm:inline" style={{ color: goldCol }}>
                    ✦ {footerCenter} ✦
                  </span>
                )}
                <span>{footerRight}</span>
              </div>
            </div>
          )}
        </div>

        {modalElement}
      </section>
    </div>
  );
}
