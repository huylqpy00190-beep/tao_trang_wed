import React, { useCallback } from 'react';
import { ArrowUpRight, Clock, Disc3, Sparkles, Wine } from 'lucide-react';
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
    name: 'Velvet Horizon Smoked Negroni',
    price: '$24',
    desc: 'Barrel-aged botanical gin, saffron vermouth, Sicilian blood orange mist, crystal sphere ice',
  },
  {
    name: 'Dom Pérignon Vintage 2013 (By the Flute)',
    price: '$58',
    desc: 'Chilled to 8°C, served with Oscietra caviar brioche toast & roasted hazelnuts',
  },
  {
    name: 'Yuzu & Champagne Clarified Milk Punch',
    price: '$26',
    desc: 'Kochi yuzu peel, aged white rum, jasmine green tea clarification, edible gold prism',
  },
];

export const BannerRooftopLoungeConfig = {
  type: 'BannerRooftopLounge',
  category: '02_banners',
  variantCode: '08 · Rooftop Lounge',
  iconName: 'Star',
  label: '08 · Rooftop Cocktail, Wine & Night Lounge (Prism Glass)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    verticalRailText: 'PENTHOUSE 38 • MIXOLOGY & RARE VINTAGES',
    eyebrow: 'HIGH-ALTITUDE COCKTAIL & WINE SALON',
    titleLine1: 'Midnight',
    titleAccent: 'Alchemy Above',
    titleLine3: 'the Skyline.',
    subtitle:
      'Panoramic 38th-floor skyline views, clarified botanical cocktails, and warm analog vinyl.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85',
    backdropImage:
      'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=1600&q=85',
    drinkBadge: 'SIGNATURE POUR • NO. 08',
    drinkTitle: 'Smoked Saffron & Blood Orange Negroni',
    drinkNotes: '24% ABV • Hand-Carved Crystal Ice • Aromatic Cedar Smoke',
    openHoursText: 'Nightly • 17:30 – 02:00 Late',
    musicLineupText: 'Tonight • Analog Vinyl & Nu-Jazz Set • 21:00',
    loungeFloorText: '38th Floor Rooftop Terrace • Smart Evening Attire',
    backgroundColor: '#090B14',
    textColor: '#F3F0FA',
    accentColor: '#E2A856',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'verticalRailText', label: 'Chữ dọc lề bên (Vertical Rail)', type: 'text' },
    { key: 'eyebrow', label: 'Nhãn không gian Lounge (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng Champagne)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Book a Table)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh Thẻ Cocktail / Rượu vang 3D', type: 'image' },
    { key: 'backdropImage', label: 'Ảnh nền Không gian Rooftop ban đêm', type: 'image' },
    { key: 'drinkBadge', label: 'Nhãn mã đồ uống trên thẻ 3D', type: 'text' },
    { key: 'drinkTitle', label: 'Tên Cocktail / Rượu đặc trưng', type: 'text' },
    { key: 'drinkNotes', label: 'Hương vị / Nồng độ thẻ đồ uống', type: 'text' },
    { key: 'openHoursText', label: 'Thanh đáy: Khung giờ mở cửa', type: 'text' },
    { key: 'musicLineupText', label: 'Thanh đáy: Lịch nhạc Acoustic / Vinyl DJ', type: 'text' },
    { key: 'loungeFloorText', label: 'Thanh đáy: Tầng Rooftop & Dress Code', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Đêm Indigo (Midnight)', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Ngọc trai (Moonlit Pearl)', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Vàng Hổ phách (Amber Gold)', type: 'color' },
  ],
};

export default function BannerRooftopLounge(props) {
  const {
    sectionId,
    brandName = 'Skyline Rooftop Lounge',
    verticalRailText = 'PENTHOUSE 38 • MIXOLOGY & RARE VINTAGES',
    eyebrow = 'HIGH-ALTITUDE COCKTAIL & WINE SALON',
    titleLine1 = 'Midnight',
    titleAccent = 'Alchemy Above',
    titleLine3 = 'the Skyline.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    backdropImage = '',
    drinkBadge = 'SIGNATURE POUR • NO. 08',
    drinkTitle = 'Smoked Saffron & Blood Orange Negroni',
    drinkNotes = '24% ABV • Hand-Carved Crystal Ice • Aromatic Cedar Smoke',
    openHoursText = 'Nightly • 17:30 – 02:00 Late',
    musicLineupText = 'Tonight • Analog Vinyl & Nu-Jazz Set • 21:00',
    loungeFloorText = '38th Floor Rooftop Terrace • Smart Evening Attire',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#090B14',
    textColor: '#F3F0FA',
    accentColor: '#E2A856',
  });
  const {
    bgCol,
    txtCol,
    accCol: amberCol,
    titleCol,
    subtitleCol,
    primaryBtnBg,
    primaryBtnText,
    secondaryBtnBg,
    secondaryBtnText,
  } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Rooftop Cocktail & Wine Lounge',
    accentColor: amberCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  // 3D Tilt interaction for the signature cocktail card (0 React re-renders via CSS custom properties)
  const handleCardPointerMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = ((px - 0.5) * 16).toFixed(2);
    const rx = ((0.5 - py) * 13).toFixed(2);
    e.currentTarget.style.setProperty('--card-rx', `${rx}deg`);
    e.currentTarget.style.setProperty('--card-ry', `${ry}deg`);
    e.currentTarget.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
  }, []);

  const handleCardPointerLeave = useCallback((e) => {
    e.currentTarget.style.setProperty('--card-rx', '0deg');
    e.currentTarget.style.setProperty('--card-ry', '0deg');
    e.currentTarget.style.setProperty('--glare-x', '50%');
    e.currentTarget.style.setProperty('--glare-y', '30%');
  }, []);

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const cocktailImg = featureImage || backgroundImage || BannerRooftopLoungeConfig.defaultProps.featureImage;
  const nightSkyBg = backdropImage || BannerRooftopLoungeConfig.defaultProps.backdropImage;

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
        {/* 1. Deep Night Skyline Backdrop with Depth Parallax & Prism Ambient Bokeh (z-0) */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute -inset-8 bg-cover bg-center opacity-[0.28]"
            style={{
              backgroundImage: `url("${nightSkyBg}")`,
              transform: 'translate3d(calc(var(--mx, 0) * -8px), calc(var(--scroll-y, 0px) * -0.4), 0) scale(1.08)',
              transition: 'transform 0.3s ease-out',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 76% 36%, rgba(124, 92, 255, 0.16) 0%, transparent 52%), radial-gradient(circle at 22% 72%, ${amberCol}1F 0%, transparent 50%), linear-gradient(125deg, ${bgCol}F2 0%, ${bgCol}CC 52%, ${bgCol}EB 100%)`,
            }}
          />
        </div>

        {/* 2. Vertical Shutter Split Reveal Curtains on Entrance */}
        <div
          key={`shutter-t-${motionKey}`}
          className="prism-shutter-top absolute inset-x-0 top-0 z-40 h-1/2 border-b"
          style={{
            borderColor: `${amberCol}55`,
            background: `linear-gradient(180deg, #05060C 0%, ${bgCol} 100%)`,
          }}
        />
        <div
          key={`shutter-b-${motionKey}`}
          className="prism-shutter-bottom absolute inset-x-0 bottom-0 z-40 h-1/2 border-t"
          style={{
            borderColor: `${amberCol}55`,
            background: `linear-gradient(0deg, #05060C 0%, ${bgCol} 100%)`,
          }}
        />

        {/* 3. Shell: Vertical Typography Rail + Off-Axis Prism Glass Stage + Bottom Music Bar */}
        <div key={motionKey} className="layout-prism-shell relative z-20" data-content-pos={props.contentPosition || 'left'}>
          {/* Vertical Marginalia Typography Rail */}
          {verticalRailText && (
            <aside
              className={`layout-prism-rail flex-col items-center justify-between py-8 ${
                props.contentPosition === 'right' ? 'border-l' : 'border-r'
              }`}
              style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: amberCol }} />
              <span
                className="font-jakarta text-[9.5px] font-semibold uppercase tracking-[0.3em] opacity-65 [writing-mode:vertical-rl]"
                style={{ color: txtCol }}
              >
                {verticalRailText}
              </span>
              <span className="h-8 w-[1px] opacity-35" style={{ backgroundColor: amberCol }} />
            </aside>
          )}

          {/* Main Centered Lounge Stage (max-w-1320px) */}
          <div className="banner-stage-inner banner-stage-pad flex flex-1 flex-col justify-between gap-6">
            <div className="layout-prism-grid my-auto py-2" data-content-pos={props.contentPosition || 'left'}>
              {/* Left Off-Axis Frosted Prism Glass Panel */}
              <div
                className="prism-panel-enter relative overflow-hidden rounded-3xl border p-6 shadow-[0_30px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-9"
                style={{
                  backgroundColor: 'rgba(14, 17, 30, 0.64)',
                  borderColor: 'rgba(255, 255, 255, 0.16)',
                }}
              >
                {/* Periodic Iridescent Prism Light Sweep (Strictly z-0 behind text) */}
                <div
                  className="prism-beam-sweep absolute -inset-y-24 left-0 z-0 w-44"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(139, 92, 246, 0.14) 28%, rgba(226, 168, 86, 0.28) 54%, rgba(56, 189, 248, 0.14) 78%, transparent 100%)',
                  }}
                />

                {/* Top Prism Accent Hairline */}
                <div
                  className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px]"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${amberCol}, rgba(167, 139, 250, 0.8), transparent)`,
                  }}
                />

                <div className="relative z-10 space-y-4">
                  {eyebrow && (
                    <div className="banner-block-mask">
                      <div
                        className="prism-condense-reveal inline-flex items-center gap-2"
                        style={{ animationDelay: '0.26s' }}
                      >
                        <Sparkles className="h-3.5 w-3.5" style={{ color: amberCol }} />
                        <span
                          className="font-jakarta text-[10.5px] font-semibold uppercase tracking-[0.28em]"
                          style={{ color: amberCol }}
                        >
                          {eyebrow}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Letter-Spacing Condense + Blur-to-Sharp Headline */}
                  <h1 className="font-cormorant heading-prism font-light" style={{ color: titleCol }}>
                    {titleLine1 && (
                      <span className="banner-line-mask">
                        <span className="prism-condense-reveal" style={{ animationDelay: '0.38s' }}>
                          {titleLine1}
                        </span>
                      </span>
                    )}
                    {titleAccent && (
                      <span className="banner-line-mask">
                        <span
                          className="prism-condense-reveal font-normal italic"
                          style={{ animationDelay: '0.52s', color: amberCol }}
                        >
                          {titleAccent}
                        </span>
                      </span>
                    )}
                    {titleLine3 && (
                      <span className="banner-line-mask">
                        <span className="prism-condense-reveal" style={{ animationDelay: '0.66s' }}>
                          {titleLine3}
                        </span>
                      </span>
                    )}
                  </h1>

                  {subtitle && (
                    <div className="banner-block-mask">
                      <p
                        className="prism-condense-reveal font-jakarta max-w-lg text-xs font-light leading-relaxed sm:text-sm"
                        style={{
                          animationDelay: '0.8s',
                          color: subtitleCol || txtCol,
                          opacity: subtitleCol ? 1 : 0.82,
                        }}
                      >
                        {subtitle}
                      </p>
                    </div>
                  )}

                  <div className="pt-2">
                    <div
                      className="prism-condense-reveal flex flex-wrap items-center gap-3.5"
                      style={{ animationDelay: '0.92s' }}
                    >
                      {primaryCtaLabel && (
                        <button
                          type="button"
                          onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                          className="prism-cta-luminous font-jakarta inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em]"
                          style={{
                            backgroundColor: primaryBtnBg || amberCol,
                            color: primaryBtnText || '#090B14',
                          }}
                        >
                          <span>{primaryCtaLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {secondaryCtaLabel && (
                        <button
                          type="button"
                          onClick={(e) => triggerAction(secondaryCtaLabel, 'menu', e)}
                          className="font-jakarta cursor-pointer whitespace-nowrap rounded-full border px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/10"
                          style={{
                            borderColor: 'rgba(255, 255, 255, 0.24)',
                            backgroundColor: secondaryBtnBg || 'rgba(255, 255, 255, 0.05)',
                            color: secondaryBtnText || txtCol,
                          }}
                        >
                          {secondaryCtaLabel}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Interactive 3D-Tilt Cocktail & Vintage Wine Card */}
              <div className="prism-card-enter flex items-center justify-center">
                <div
                  onMouseMove={handleCardPointerMove}
                  onMouseLeave={handleCardPointerLeave}
                  style={{
                    '--card-rx': '0deg',
                    '--card-ry': '0deg',
                    '--glare-x': '50%',
                    '--glare-y': '30%',
                    backgroundColor: 'rgba(17, 20, 34, 0.84)',
                    borderColor: `${amberCol}4D`,
                  }}
                  className="prism-tilt-card group relative w-full max-w-[400px] overflow-hidden rounded-3xl border p-3.5 backdrop-blur-xl"
                >
                  {/* Dynamic Pointer Specular Glare */}
                  <div
                    className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 30%), rgba(255, 245, 220, 0.22) 0%, rgba(167, 139, 250, 0.08) 38%, transparent 68%)',
                    }}
                  />

                  <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#121524]">
                    <img
                      src={cocktailImg}
                      alt={drinkTitle || 'Signature Rooftop Cocktail'}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B14]/90 via-transparent to-transparent" />

                    {drinkBadge && (
                      <span
                        className="font-jakarta absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md"
                        style={{
                          backgroundColor: 'rgba(9, 11, 20, 0.78)',
                          borderColor: `${amberCol}55`,
                          color: amberCol,
                        }}
                      >
                        <Wine className="h-3 w-3" />
                        <span>{drinkBadge}</span>
                      </span>
                    )}
                  </div>

                  {(drinkTitle || drinkNotes) && (
                    <div className="relative z-10 mt-3.5 px-1.5 pb-1">
                      {drinkTitle && (
                        <h3 className="font-cormorant text-xl font-medium italic leading-snug" style={{ color: txtCol }}>
                          {drinkTitle}
                        </h3>
                      )}
                      {drinkNotes && (
                        <p className="font-jakarta mt-1 text-[11px] opacity-75" style={{ color: amberCol }}>
                          {drinkNotes}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Lounge Schedule & Music Bar */}
            {(openHoursText || musicLineupText || loungeFloorText) && (
              <div
                className="prism-condense-reveal font-jakarta flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-[10.5px] uppercase tracking-[0.18em] backdrop-blur-md"
                style={{
                  animationDelay: '1.02s',
                  backgroundColor: 'rgba(14, 17, 30, 0.58)',
                  borderColor: 'rgba(255, 255, 255, 0.12)',
                }}
              >
                {openHoursText && (
                  <span className="inline-flex items-center gap-1.5 opacity-85">
                    <Clock className="h-3.5 w-3.5" style={{ color: amberCol }} />
                    <span>{openHoursText}</span>
                  </span>
                )}
                {musicLineupText && (
                  <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: amberCol }}>
                    <Disc3 className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '9s' }} />
                    <span>{musicLineupText}</span>
                  </span>
                )}
                {loungeFloorText && <span className="hidden opacity-70 lg:inline">{loungeFloorText}</span>}
              </div>
            )}
          </div>
        </div>

        {modalElement}
      </section>
    </div>
  );
}
