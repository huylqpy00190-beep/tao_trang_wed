import React from 'react';
import { Star, Zap } from 'lucide-react';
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
  { name: 'Double Chaos Lace-Edge Smash', price: '$14.50', desc: 'Double dry-aged beef patties, crispy caramelized edges, American cheddar, smoky lab sauce' },
  { name: 'Hot Honey Nashville Crunch', price: '$13.50', desc: '24h buttermilk fried chicken thigh, fermented chili honey, house pickles, potato bun' },
  { name: 'Truffle Parm Crinkle Fries & Shake', price: '$9.50', desc: 'Double-fried crinkle fries, hand-spun salted malt custard shake' },
];

const SPEED_STREAKS = [
  { top: '22%', width: '44%', dur: '2.4s', delay: '0.2s', color: '#FFD000' },
  { top: '52%', width: '56%', dur: '2.9s', delay: '1.1s', color: '#FF2A2A' },
  { top: '78%', width: '38%', dur: '2.6s', delay: '0.65s', color: '#FFD000' },
];

export const BannerBurgerConfig = {
  type: 'BannerBurger',
  category: '02_banners',
  variantCode: '04 · Burger & Fast Food',
  iconName: 'Flame',
  label: '04 · Modern Burger & Fast Food (Kinetic Poster)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    eyebrow: '500°F GRIDDLE • SMASHED TO ORDER',
    titleLine1Left: 'CRISPY',
    titleLine1Accent: 'SMASH.',
    titleOutlineLine2: 'PURE FLAVOR.',
    subtitle:
      '100% dry-aged prime beef smashed crispy on blazing cast iron with double aged cheddar.',
    primaryCtaLabel: 'View Menu',
    secondaryCtaLabel: 'Book a Table',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85',
    stickerTop: '100% DOUBLE DRY-AGED',
    stickerBottom: 'HOT & MELTY • $14.50',
    marqueeItemsText:
      '★ 100% DOUBLE SMASH | ★ CRISPY CARAMELIZED LACE EDGES | ★ MELTED AGED CHEDDAR | ★ TOASTED POTATO BRIOCHE | ★ LATE NIGHT MALT SHAKES',
    backgroundColor: '#0D0D10',
    textColor: '#FFFFFF',
    accentColor: '#FFD000',
    secondaryAccent: '#FF2A2A',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'eyebrow', label: 'Nhãn nhiệt độ nướng (Eyebrow)', type: 'text' },
    { key: 'titleLine1Left', label: 'Tiêu đề dòng 1 (Chữ trắng)', type: 'text' },
    { key: 'titleLine1Accent', label: 'Tiêu đề dòng 1 (Chữ vàng)', type: 'text' },
    { key: 'titleOutlineLine2', label: 'Tiêu đề dòng 2 (Chữ rỗng viền)', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Vàng (View Menu)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Đỏ (Book a Table)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh Burger Smash trung tâm', type: 'image' },
    { key: 'stickerTop', label: 'Nhãn Sticker góc trên', type: 'text' },
    { key: 'stickerBottom', label: 'Nhãn Sticker góc dưới', type: 'text' },
    { key: 'marqueeItemsText', label: 'Dải chữ Marquee chạy ngang (ngăn cách bằng |)', type: 'textarea' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Jet Black', type: 'color' },
    { key: 'textColor', label: 'Màu chữ chính', type: 'color' },
    { key: 'accentColor', label: 'Màu Vàng Cheddar', type: 'color' },
  ],
};

export default function BannerBurger(props) {
  const {
    sectionId,
    brandName = 'Smash Burger',
    eyebrow = '500°F GRIDDLE • SMASHED TO ORDER',
    titleLine1Left = 'CRISPY',
    titleLine1Accent = 'SMASH.',
    titleOutlineLine2 = 'PURE FLAVOR.',
    subtitle = '',
    primaryCtaLabel = 'View Menu',
    secondaryCtaLabel = 'Book a Table',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    stickerTop = '100% DOUBLE DRY-AGED',
    stickerBottom = 'HOT & MELTY • $14.50',
    marqueeItemsText =
      '★ 100% DOUBLE SMASH | ★ CRISPY CARAMELIZED LACE EDGES | ★ MELTED AGED CHEDDAR | ★ TOASTED POTATO BRIOCHE | ★ LATE NIGHT MALT SHAKES',
    secondaryAccent = '#FF2A2A',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#0D0D10',
    textColor: '#FFFFFF',
    accentColor: '#FFD000',
  });
  const { bgCol, txtCol, accCol: yellowCol, titleCol, subtitleCol, primaryBtnBg, primaryBtnText, secondaryBtnBg, secondaryBtnText } = palette;
  const redCol = secondaryAccent || '#FF2A2A';

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Modern Burger & Fast Food',
    accentColor: yellowCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const burgerImg = featureImage || backgroundImage || BannerBurgerConfig.defaultProps.featureImage;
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
          color: txtCol,
        }}
        className="culinary-banner select-none"
      >
        {/* 1. Halftone Pulse + Giant Street Watermark + Flame Light Flash (Background Decorative Layers z-0/z-1) */}
        <div
          className="smash-halftone-pulse pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: `radial-gradient(${yellowCol} 1.5px, transparent 1.5px)`,
            backgroundSize: '20px 20px',
          }}
        />
        <div
          aria-hidden="true"
          className="font-anton pointer-events-none absolute inset-x-0 bottom-[14%] z-0 flex justify-center overflow-hidden text-[clamp(4.2rem,12cqi,10rem)] uppercase leading-none tracking-tight whitespace-nowrap opacity-[0.026] select-none"
          style={{
            WebkitTextStroke: `1.5px ${yellowCol}`,
            color: 'transparent',
            transform: 'translate3d(0, calc(var(--scroll-y, 0px) * -0.45), 0)',
          }}
        >
          CRISPY SMASH
        </div>
        <div
          className="smash-flame-flash pointer-events-none absolute inset-y-0 z-0 w-48"
          style={{
            background: `linear-gradient(90deg, transparent, ${redCol}38, ${yellowCol}2E, transparent)`,
          }}
        />

        {/* 2. Explosive Hero Stage (No Header, No Logo) */}
        <div key={motionKey} className="smash-explosive-stage relative z-20 flex flex-1 flex-col justify-between">
          {/* Neo-Brutalist Bento Poster Grid (Centered max-w-1240px) */}
          <div className="banner-stage-inner banner-stage-pad my-auto">
            <div className="layout-smash-poster" data-content-pos={props.contentPosition || 'left'}>
              {/* Left Kinetic Display Block */}
              <div className="space-y-4">
                {eyebrow && (
                  <div
                    className="smash-badge-blast font-space inline-flex items-center gap-1.5 rounded-md border-2 border-black px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-white shadow-[3px_3px_0px_#000]"
                    style={{ animationDelay: '0.08s', backgroundColor: redCol }}
                  >
                    <Zap className="h-3.5 w-3.5 fill-current" style={{ color: yellowCol }} />
                    <span>{eyebrow}</span>
                  </div>
                )}

                {/* Kinetic Typography Slam with Anti-Clipping Line Mask */}
                <h1
                  className="font-anton heading-smash uppercase tracking-tight"
                  style={{ color: titleCol }}
                >
                  <span className="banner-line-mask">
                    <span className="smash-type-slam" style={{ animationDelay: '0.16s' }}>
                      {titleLine1Left}{' '}
                      <span style={{ color: yellowCol }}>{titleLine1Accent}</span>
                    </span>
                  </span>
                  {titleOutlineLine2 && (
                    <span className="banner-line-mask">
                      <span
                        className="smash-type-slam text-transparent"
                        style={{
                          animationDelay: '0.32s',
                          WebkitTextStroke: `2px ${titleCol}`,
                        }}
                      >
                        {titleOutlineLine2}
                      </span>
                    </span>
                  )}
                </h1>

                {subtitle && (
                  <p
                    className="smash-badge-blast font-space max-w-lg text-xs leading-relaxed sm:text-sm"
                    style={{
                      animationDelay: '0.46s',
                      color: subtitleCol || txtCol,
                      opacity: subtitleCol ? 1 : 0.86,
                    }}
                  >
                    {subtitle}
                  </p>
                )}

                {/* High-Impact Neo-Brutalist Hard-Shadow CTAs */}
                <div className="smash-badge-blast flex flex-wrap items-center gap-4 pt-2" style={{ animationDelay: '0.56s' }}>
                  {primaryCtaLabel && (
                    <button
                      type="button"
                      onClick={(e) => triggerAction(primaryCtaLabel, null, e)}
                      className="smash-cta-impact font-space cursor-pointer rounded-lg border-2 border-black px-6 py-3.5 text-xs font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: primaryBtnBg || yellowCol,
                        color: primaryBtnText || '#0D0D10',
                      }}
                    >
                      {primaryCtaLabel}
                    </button>
                  )}

                  {secondaryCtaLabel && (
                    <button
                      type="button"
                      onClick={(e) => triggerAction(secondaryCtaLabel, null, e)}
                      className="smash-cta-impact font-space cursor-pointer rounded-lg border-2 border-black px-6 py-3.5 text-xs font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: secondaryBtnBg || redCol,
                        color: secondaryBtnText || '#FFFFFF',
                      }}
                    >
                      {secondaryCtaLabel}
                    </button>
                  )}
                </div>
              </div>

              {/* Right Arcade Showcase Arena: Shockwave + Speed Lines + Enlarged 3D Burger Pop + Sticker Punch-In */}
              <div className="flex items-center justify-center">
                <div className="banner-parallax-smash smash-arena relative flex h-[320px] w-full max-w-[460px] items-center justify-center sm:h-[380px]">
                  {/* Detonation Shockwave Ring anchored behind the Burger Arena (never crossing headline) */}
                  <span
                    className="smash-shockwave-ring pointer-events-none absolute top-1/2 left-1/2 z-0 h-56 w-56 rounded-full border-solid"
                    style={{ borderColor: yellowCol }}
                  />

                  {/* Horizontal High-Velocity Speed Streaks */}
                  {SPEED_STREAKS.map((st, idx) => (
                    <span
                      key={idx}
                      className="smash-speed-streak pointer-events-none absolute left-0 z-0 h-1 rounded-full"
                      style={{
                        top: st.top,
                        width: st.width,
                        backgroundColor: st.color,
                        '--dur': st.dur,
                        '--delay': st.delay,
                      }}
                    />
                  ))}

                  {/* Rotating Radial Comic Speed Lines */}
                  <div
                    className="smash-speed-lines pointer-events-none absolute z-0 h-[310px] w-[310px] rounded-full"
                    style={{
                      background: `repeating-conic-gradient(from 0deg, ${yellowCol}50 0deg 6deg, transparent 6deg 18deg)`,
                    }}
                  />

                  {/* Enlarged 3D Burger Pop + Dynamic Levitation */}
                  <div className="smash-burger-float relative z-10 h-64 w-64 sm:h-[304px] sm:w-[304px]">
                    <div
                      className="smash-burger-pop group h-full w-full rounded-full border-4 border-black p-2 shadow-[0_24px_60px_rgba(255,42,42,0.5)]"
                      style={{ backgroundColor: yellowCol }}
                    >
                      <div className="h-full w-full overflow-hidden rounded-full border-2 border-black bg-[#1A1412]">
                        <img
                          src={burgerImg}
                          alt="Double Smash Burger"
                          className="smash-burger-img h-full w-full object-cover transition-transform duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Punched-In Street Stickers tucked safely inside frame bounds */}
                  {stickerTop && (
                    <div
                      className="smash-sticker-punch font-space absolute top-2 right-2 z-20 rounded-full border-2 border-black px-3.5 py-1.5 text-[10px] font-bold uppercase text-[#0D0D10] shadow-[4px_4px_0px_#000]"
                      style={{ animationDelay: '0.56s', '--rot': '8deg', backgroundColor: yellowCol }}
                    >
                      {stickerTop}
                    </div>
                  )}

                  {stickerBottom && (
                    <div
                      className="smash-sticker-punch font-space absolute bottom-2 left-2 z-20 inline-flex items-center gap-1.5 rounded-lg border-2 border-black px-3.5 py-1.5 text-[10px] font-bold uppercase text-white shadow-[4px_4px_0px_#000]"
                      style={{ animationDelay: '0.7s', '--rot': '-6deg', backgroundColor: redCol }}
                    >
                      <Star className="h-3.5 w-3.5 fill-current" style={{ color: yellowCol }} />
                      <span>{stickerBottom}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Marquee Ticker */}
          {marqueeList.length > 0 && (
            <div
              className="relative z-20 overflow-hidden border-t-2 border-black py-2.5 text-[#0D0D10]"
              style={{ backgroundColor: yellowCol }}
            >
              <div className="smash-marquee-run font-space text-[11px] font-bold uppercase tracking-widest">
                {[0, 1].map((idx) => (
                  <div key={idx} className="flex items-center gap-7 px-3.5">
                    {marqueeList.map((item, i) => (
                      <span key={`${idx}-${i}`}>{item}</span>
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
