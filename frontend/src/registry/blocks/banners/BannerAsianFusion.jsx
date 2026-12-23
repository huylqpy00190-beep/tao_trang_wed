import React, { useMemo } from 'react';
import { ArrowUpRight, Award, Sparkles } from 'lucide-react';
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
    name: 'Charcoal-Grilled Mekong River Prawn & Green Rice',
    price: '$38',
    desc: 'Hanoi young cốm crust, fermented Phu Quoc peppercorn emulsion, pomelo blossom oil',
  },
  {
    name: '48-Hour Smoked Wagyu Short Rib Phở Jus',
    price: '$46',
    desc: 'Star anise & charred ginger bone reduction, heirloom herbs, crispy rice paper mille-feuille',
  },
  {
    name: 'Lotus Seed, Pandan & Coconut Cloud Tart',
    price: '$18',
    desc: 'Hue royal lake lotus, roasted black sesame praline, warm palm nectar glaze',
  },
];

function splitWords(text = '') {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export const BannerAsianFusionConfig = {
  type: 'BannerAsianFusion',
  category: '02_banners',
  variantCode: '10 · Viet & Asian Fusion',
  iconName: 'Award',
  label: '10 · Modern Vietnamese & Asian Fusion Bistro (Silk & Bamboo Scroll)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    verticalNote: 'CONTEMPORARY INDOCHINE • SAIGON • HANOI',
    eyebrow: 'CONTEMPORARY VIETNAMESE & ASIAN GASTRONOMY',
    titleLine1: 'Poetic Heritage,',
    titleAccent: 'Woven in Silk',
    titleLine3: '& Ember Spice.',
    subtitle:
      'Vietnamese culinary heritage meets modern Asian finesse with highland herbs and wood fire.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85',
    chefLabel: "CHEF'S SIGNATURE",
    chefDishName: 'Smoked Wagyu Short Rib & Phú Quốc Pepper Jus',
    chefDishMeta: '9-Course Indochine Tasting • Pairing Available',
    footerLeft: 'Saigon Heritage Quarter • Private Bamboo Salon',
    footerRight: 'Lunch 11:30 – 14:30 • Dinner 18:00 – 22:30',
    backgroundColor: '#141A17',
    textColor: '#F5EFE4',
    accentColor: '#D6A354',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'verticalNote', label: 'Chữ dọc lề ấn phẩm bên', type: 'text' },
    { key: 'eyebrow', label: 'Huy hiệu thương hiệu ánh kim (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1 (Staggered Word Rise)', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng Đồng ánh kim)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Book a Table)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh món ăn khung dọc lớn bên phải', type: 'image' },
    { key: 'chefLabel', label: 'Nhãn thẻ nổi (Chef’s Signature)', type: 'text' },
    { key: 'chefDishName', label: 'Tên món đặc trưng trên thẻ nổi', type: 'text' },
    { key: 'chefDishMeta', label: 'Ghi chú thực đơn / ghép rượu trên thẻ nổi', type: 'text' },
    { key: 'footerLeft', label: 'Thông tin không gian chân Banner (Trái)', type: 'text' },
    { key: 'footerRight', label: 'Khung giờ phục vụ chân Banner (Phải)', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Ngọc bích sơn mài (Jade Lacquer)', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Lụa tơ tằm (Silk Ivory)', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Đồng tre trúc (Bamboo Bronze)', type: 'color' },
  ],
};

export default function BannerAsianFusion(props) {
  const {
    sectionId,
    brandName = 'Modern Vietnamese Bistro',
    verticalNote = 'CONTEMPORARY INDOCHINE • SAIGON • HANOI',
    eyebrow = 'CONTEMPORARY VIETNAMESE & ASIAN GASTRONOMY',
    titleLine1 = 'Poetic Heritage,',
    titleAccent = 'Woven in Silk',
    titleLine3 = '& Ember Spice.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    chefLabel = "CHEF'S SIGNATURE",
    chefDishName = 'Smoked Wagyu Short Rib & Phú Quốc Pepper Jus',
    chefDishMeta = '9-Course Indochine Tasting • Pairing Available',
    footerLeft = 'Saigon Heritage Quarter • Private Bamboo Salon',
    footerRight = 'Lunch 11:30 – 14:30 • Dinner 18:00 – 22:30',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#141A17',
    textColor: '#F5EFE4',
    accentColor: '#D6A354',
  });
  const {
    bgCol,
    txtCol: silkCol,
    accCol: bronzeCol,
    titleCol,
    subtitleCol,
    primaryBtnBg,
    primaryBtnText,
    secondaryBtnBg,
    secondaryBtnText,
  } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Modern Vietnamese & Asian Fusion',
    accentColor: bronzeCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const portraitImg = featureImage || backgroundImage || BannerAsianFusionConfig.defaultProps.featureImage;

  const wordsLine1 = useMemo(() => splitWords(titleLine1), [titleLine1]);
  const wordsAccent = useMemo(() => splitWords(titleAccent), [titleAccent]);
  const wordsLine3 = useMemo(() => splitWords(titleLine3), [titleLine3]);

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
          color: silkCol,
        }}
        className="culinary-banner select-none"
      >
        {/* 1. Ambient Silk & Jade Lacquer Glow + Self-Drawing Architectural Border (Strictly z-0) */}
        <div
          className="pointer-events-none absolute -top-24 right-[15%] z-0 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${bronzeCol}26 0%, transparent 72%)`,
          }}
        />
        <svg
          key={`silk-border-${motionKey}`}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          viewBox="0 0 1320 760"
          preserveAspectRatio="none"
        >
          <rect
            x="16"
            y="16"
            width="1288"
            height="728"
            fill="none"
            stroke={bronzeCol}
            strokeOpacity="0.26"
            strokeWidth="1.2"
            className="silk-svg-draw"
          />
          <path
            d="M 16 52 L 52 16 M 1268 16 L 1304 52 M 16 708 L 52 744 M 1268 744 L 1304 708"
            stroke={bronzeCol}
            strokeOpacity="0.34"
            strokeWidth="1.2"
            className="silk-svg-draw"
          />
        </svg>

        {/* 2. Contemporary Editorial Frame: Vertical Pattern/Note Rail + Main Stage */}
        <div key={motionKey} className="layout-silk-frame relative z-20" data-content-pos={props.contentPosition || 'left'}>
          {/* Vertical Bamboo Lattice & Publication Marginalia */}
          <aside
            className={`layout-silk-rail flex-col items-center justify-between py-8 ${
              props.contentPosition === 'right' ? 'border-l' : 'border-r'
            }`}
            style={{ borderColor: `${bronzeCol}24` }}
          >
            <svg width="18" height="44" viewBox="0 0 18 44" fill="none" className="opacity-55">
              <line x1="9" y1="2" x2="9" y2="18" stroke={bronzeCol} strokeWidth="1.5" strokeLinecap="round" />
              <line x1="5" y1="22" x2="13" y2="22" stroke={bronzeCol} strokeWidth="1.5" strokeLinecap="round" />
              <line x1="9" y1="26" x2="9" y2="42" stroke={bronzeCol} strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            {verticalNote && (
              <span
                className="font-jakarta text-[9.5px] font-medium uppercase tracking-[0.28em] opacity-65 [writing-mode:vertical-rl]"
                style={{ color: silkCol }}
              >
                {verticalNote}
              </span>
            )}

            <span className="h-2 w-2 rotate-45 border" style={{ borderColor: bronzeCol }} />
          </aside>

          {/* Centered Max-Width Inner Stage (max-w-1300px) */}
          <div className="banner-stage-inner banner-stage-pad flex max-w-[1300px] flex-1 flex-col justify-between gap-6">
            <div className="layout-silk-grid my-auto py-2" data-content-pos={props.contentPosition || 'left'}>
              {/* Left Story Column: Metallic-Sheen Badge + Anti-Clipping Staggered Word Rise */}
              <div className="space-y-4">
                {eyebrow && (
                  <div>
                    <div
                      className="silk-badge-sheen inline-flex items-center gap-2 rounded-full border px-4 py-1.5"
                      style={{
                        borderColor: `${bronzeCol}55`,
                        backgroundColor: `${bronzeCol}14`,
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: bronzeCol }} />
                      <span
                        className="font-jakarta text-[9.5px] font-semibold uppercase leading-snug tracking-[0.14em] text-balance sm:text-[10px] sm:tracking-[0.22em]"
                        style={{ color: bronzeCol }}
                      >
                        {eyebrow}
                      </span>
                    </div>
                  </div>
                )}

                <h1 className="font-cormorant heading-silk font-normal" style={{ color: titleCol }}>
                  {wordsLine1.length > 0 && (
                    <span className="block">
                      {wordsLine1.map((word, idx) => (
                        <span key={`l1-${idx}`} className="banner-word-mask mr-[0.26em] last:mr-0">
                          <span
                            className="silk-word-rise"
                            style={{ animationDelay: `${0.16 + idx * 0.08}s` }}
                          >
                            {word}
                          </span>
                        </span>
                      ))}
                    </span>
                  )}

                  {wordsAccent.length > 0 && (
                    <span className="block" style={{ color: bronzeCol }}>
                      {wordsAccent.map((word, idx) => (
                        <span key={`l2-${idx}`} className="banner-word-mask mr-[0.26em] last:mr-0">
                          <span
                            className="silk-word-rise italic"
                            style={{
                              animationDelay: `${0.32 + idx * 0.08}s`,
                            }}
                          >
                            {word}
                          </span>
                        </span>
                      ))}
                    </span>
                  )}

                  {wordsLine3.length > 0 && (
                    <span className="block">
                      {wordsLine3.map((word, idx) => (
                        <span key={`l3-${idx}`} className="banner-word-mask mr-[0.26em] last:mr-0">
                          <span
                            className="silk-word-rise"
                            style={{ animationDelay: `${0.5 + idx * 0.08}s` }}
                          >
                            {word}
                          </span>
                        </span>
                      ))}
                    </span>
                  )}
                </h1>

                {subtitle && (
                  <div className="banner-block-mask">
                    <p
                      className="silk-word-rise font-jakarta max-w-lg text-xs font-light leading-relaxed sm:text-sm"
                      style={{
                        animationDelay: '0.72s',
                        color: subtitleCol || silkCol,
                        opacity: subtitleCol ? 1 : 0.82,
                      }}
                    >
                      {subtitle}
                    </p>
                  </div>
                )}

                <div className="pt-2">
                  <div className="silk-word-rise flex flex-wrap items-center gap-3.5" style={{ animationDelay: '0.86s' }}>
                    {primaryCtaLabel && (
                      <button
                        type="button"
                        onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                        className="silk-cta-lacquer font-jakarta inline-flex cursor-pointer items-center gap-2 border border-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em]"
                        style={{
                          backgroundColor: primaryBtnBg || bronzeCol,
                          color: primaryBtnText || '#141A17',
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
                        className="font-jakarta cursor-pointer whitespace-nowrap border px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] transition-all hover:-translate-y-0.5 hover:bg-white/5"
                        style={{
                          borderColor: `${bronzeCol}66`,
                          backgroundColor: secondaryBtnBg || 'transparent',
                          color: secondaryBtnText || silkCol,
                        }}
                      >
                        {secondaryCtaLabel}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Tall Portrait Silk Unroll Frame + Overlapping "Chef's Signature" Card */}
              <div className="flex items-center justify-center">
                <div className="banner-parallax-silk silk-portrait-stage relative w-full max-w-[445px]">
                  {/* Outer Thin Editorial Offset Frame */}
                  <div
                    className="pointer-events-none absolute -inset-2.5 translate-x-2 translate-y-2 border"
                    style={{ borderColor: `${bronzeCol}42` }}
                  />

                  {/* Tall Portrait Dish Frame with Horizontal Silk Unroll + Bamboo Scroll Rod */}
                  <div
                    className="relative aspect-[4/4.35] w-full overflow-hidden border p-2 shadow-[0_28px_65px_rgba(0,0,0,0.68)]"
                    style={{
                      borderColor: `${bronzeCol}66`,
                      backgroundColor: '#1B231F',
                    }}
                  >
                    <div className="relative h-full w-full overflow-hidden">
                      <img
                        src={portraitImg}
                        alt={chefDishName || 'Modern Vietnamese Signature Dish'}
                        className="silk-unroll-img h-full w-full object-cover"
                      />
                      <span
                        className="silk-rod-glide absolute inset-y-0 z-20 w-1.5 shadow-lg"
                        style={{
                          background: `linear-gradient(180deg, #FFF1C9 0%, ${bronzeCol} 50%, #8E6526 100%)`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Overlapping "Chef's Signature" Lacquer Plaque */}
                  {(chefLabel || chefDishName) && (
                    <div
                      className="silk-chef-card relative z-30 mx-3 -mt-14 border p-4 shadow-2xl backdrop-blur-xl sm:-ml-8 sm:mr-8 sm:-mt-16"
                      style={{
                        backgroundColor: 'rgba(18, 24, 21, 0.94)',
                        borderColor: `${bronzeCol}66`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {chefLabel && (
                            <p
                              className="font-jakarta flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.26em]"
                              style={{ color: bronzeCol }}
                            >
                              <Award className="h-3 w-3 shrink-0" />
                              <span>{chefLabel}</span>
                            </p>
                          )}
                          {chefDishName && (
                            <p className="font-cormorant mt-1 text-lg font-medium italic leading-snug" style={{ color: silkCol }}>
                              {chefDishName}
                            </p>
                          )}
                          {chefDishMeta && (
                            <p className="font-jakarta mt-1 text-[10.5px] opacity-70" style={{ color: silkCol }}>
                              {chefDishMeta}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Publication Footer Telemetry */}
            {(footerLeft || footerRight) && (
              <div
                className="font-jakarta flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[10px] uppercase tracking-[0.22em] opacity-65"
                style={{ borderColor: `${bronzeCol}26` }}
              >
                <span>{footerLeft}</span>
                <span style={{ color: bronzeCol }}>{footerRight}</span>
              </div>
            )}
          </div>
        </div>

        {modalElement}
      </section>
    </div>
  );
}
