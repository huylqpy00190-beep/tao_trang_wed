import React from 'react';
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
  { name: 'Omakase 16-Course Shun Kaiseki', price: '¥28,000', desc: 'Daily Toyosu auction seafood served piece-by-piece at the Hinoki counter' },
  { name: 'Aged Hon-Maguro Otoro & Bafun Uni', price: '¥5,200', desc: '14-day aged bluefin belly, Hokkaido sea urchin, aged akazu shari' },
  { name: 'Uji Ceremonial Matcha Warabimochi', price: '¥1,900', desc: 'Hand-kneaded bracken starch, roasted soybean kinako, kuromitsu' },
];

const SAKURA_PETALS = [
  { top: '8%', left: '14%', dur: '8.8s', delay: '0.2s', extra: false },
  { top: '22%', left: '38%', dur: '10.5s', delay: '1.8s', extra: false },
  { top: '6%', left: '58%', dur: '9.6s', delay: '3.4s', extra: true },
  { top: '34%', left: '8%', dur: '11.2s', delay: '1.1s', extra: true },
  { top: '14%', left: '72%', dur: '9.2s', delay: '2.6s', extra: true },
];

export const BannerJapaneseConfig = {
  type: 'BannerJapanese',
  category: '02_banners',
  variantCode: '03 · Japanese Minimal',
  iconName: 'Sparkles',
  label: '03 · Japanese Minimal (Zen Tatami & Tokonoma)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    estText: 'KYOTO • OMAKASE',
    verticalKanji: '旬の極み・一期一会',
    sealChar: '旬',
    eyebrow: '01 / 旬 SHUN — SEASONAL HARMONY',
    titleLine1: 'Stillness in',
    titleLine2: 'Every Season.',
    subtitle:
      'Eight Hinoki cypress seats serving seasonal Edomae sushi and Kyoto kaiseki in stillness.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=85',
    badgeCaption: 'Hinoki Counter • 8 Seats Only • 16 Courses',
    seasonNote: 'Winter Tasting • Kan-Buri & Matsuba Crab',
    backgroundColor: '#F4EFE6',
    textColor: '#191816',
    accentColor: '#B92E25',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'verticalKanji', label: 'Thư pháp Kanji dọc cột bên (Tategaki)', type: 'text' },
    { key: 'estText', label: 'Chữ dọc nhỏ cột trái', type: 'text' },
    { key: 'sealChar', label: 'Chữ con dấu mùa vụ trang trí (Hanko)', type: 'text' },
    { key: 'eyebrow', label: 'Nhãn chương (Chapter Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleLine2', label: 'Tiêu đề dòng 2', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Book a Table)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh cuộn ngang Tokonoma Sushi', type: 'image' },
    { key: 'badgeCaption', label: 'Chú thích quầy gỗ Hinoki dưới ảnh', type: 'text' },
    { key: 'seasonNote', label: 'Ghi chú thực đơn theo mùa', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu giấy Washi Cream', type: 'color' },
    { key: 'textColor', label: 'Màu mực Sumi Black', type: 'color' },
    { key: 'accentColor', label: 'Màu son triện Hanko Red', type: 'color' },
  ],
};

export default function BannerJapanese(props) {
  const {
    sectionId,
    brandName = 'Edomae Omakase',
    estText = 'KYOTO • OMAKASE',
    verticalKanji = '旬の極み・一期一会',
    sealChar = '旬',
    eyebrow = '01 / 旬 SHUN — SEASONAL HARMONY',
    titleLine1 = 'Stillness in',
    titleLine2 = 'Every Season.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    badgeCaption = 'Hinoki Counter • 8 Seats Only • 16 Courses',
    seasonNote = 'Winter Tasting • Kan-Buri & Matsuba Crab',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, isEditMode, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#F4EFE6',
    textColor: '#191816',
    accentColor: '#B92E25',
  });
  const { bgCol, txtCol, accCol: redCol, titleCol, subtitleCol, primaryBtnBg, primaryBtnText, secondaryBtnBg, secondaryBtnText } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Japanese Minimal Restaurant',
    accentColor: redCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const dishImg = featureImage || backgroundImage || BannerJapaneseConfig.defaultProps.featureImage;
  const kanjiChars = Array.from(String(verticalKanji || '旬の極み・一期一会')).slice(0, 9);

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
        {/* 1. Ink Bloom Effect: Subtle Sumi ink spreading into Washi paper in upper-right zone (z-0) */}
        <div
          key={`bloom-a-${motionKey}`}
          className="kaze-ink-bloom pointer-events-none absolute top-[8%] right-[10%] z-0 h-[360px] w-[360px] rounded-full blur-2xl"
          style={{
            background: 'radial-gradient(circle, rgba(25,24,22,0.15) 0%, rgba(140,130,117,0.06) 52%, transparent 74%)',
          }}
        />
        <div
          key={`bloom-b-${motionKey}`}
          className="kaze-ink-bloom cq-particle-extra pointer-events-none absolute bottom-[5%] right-[5%] z-0 h-[240px] w-[240px] rounded-full blur-2xl"
          style={{
            animationDelay: '0.55s',
            background: 'radial-gradient(circle, rgba(25,24,22,0.1) 0%, transparent 70%)',
          }}
        />

        {/* 2. Ink Brush Reveal: SVG Sumi-e Brush Stroke + Zen Enso tucked in Upper-Right Atmospheric Zone (z-0, zero text overlap) */}
        <svg
          key={`brush-${motionKey}`}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70"
          style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0px) * -0.35), 0)' }}
          viewBox="0 0 1280 720"
          preserveAspectRatio="none"
        >
          <path
            d="M 640 112 C 810 64, 995 138, 1240 62"
            fill="none"
            stroke={txtCol}
            strokeWidth="13"
            strokeLinecap="round"
            className="kaze-ink-brush-draw"
          />
          <circle
            cx="1095"
            cy="152"
            r="102"
            fill="none"
            stroke={redCol}
            strokeWidth="2.2"
            strokeLinecap="round"
            className="kaze-enso-draw"
          />
        </svg>

        {/* 3. Sakura Particle Motion: Soft Background Petals strictly at z-0 behind foreground typography */}
        {SAKURA_PETALS.map((p, idx) => (
          <svg
            key={idx}
            width="14"
            height="14"
            viewBox="0 0 20 20"
            className={`kaze-sakura-drift pointer-events-none absolute z-0 ${p.extra ? 'cq-particle-extra' : ''}`}
            style={{ top: p.top, left: p.left, '--dur': p.dur, '--delay': p.delay }}
          >
            <path d="M10 2 C14.5 4, 18 10, 10 18 C2 10, 5.5 4, 10 2 Z" fill="#E4979E" fillOpacity="0.4" />
          </svg>
        ))}

        {/* 4. Shoji Door Opening: Translucent Kumiko Lattice Doors (chỉ chạy trên trang Live/Preview, không che chữ trong Studio) */}
        {!isEditMode && (
          <>
            <div
              key={`shoji-l-${motionKey}`}
              className="kaze-shoji-left pointer-events-none absolute inset-y-0 left-0 z-40 w-1/2 border-r-[5px] border-[#6E6355]"
              style={{
                backgroundColor: bgCol,
                opacity: 0.96,
                backgroundImage:
                  'linear-gradient(to right, rgba(120,108,94,0.22) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(120,108,94,0.22) 1.5px, transparent 1.5px)',
                backgroundSize: '58px 58px',
              }}
            >
              <span className="absolute top-1/2 right-3 h-16 w-1.5 -translate-y-1/2 rounded-full bg-[#4A4137]" />
            </div>
            <div
              key={`shoji-r-${motionKey}`}
              className="kaze-shoji-right pointer-events-none absolute inset-y-0 right-0 z-40 w-1/2 border-l-[5px] border-[#6E6355]"
              style={{
                backgroundColor: bgCol,
                opacity: 0.96,
                backgroundImage:
                  'linear-gradient(to right, rgba(120,108,94,0.22) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(120,108,94,0.22) 1.5px, transparent 1.5px)',
                backgroundSize: '58px 58px',
              }}
            >
              <span className="absolute top-1/2 left-3 h-16 w-1.5 -translate-y-1/2 rounded-full bg-[#4A4137]" />
            </div>
          </>
        )}

        {/* 5. Asymmetric Zen Tatami Layout (z-20 above all background ink/petals, No Header, No Brand Logo) */}
        <div key={motionKey} className="layout-kaze-tatami relative z-20" data-content-pos={props.contentPosition || 'left'}>
          {/* Vertical Tategaki Kanji Rail */}
          <aside
            className={`layout-kaze-rail flex-col items-center justify-between py-8 ${
              props.contentPosition === 'right' ? 'border-l' : 'border-r'
            }`}
            style={{ borderColor: `${txtCol}1C` }}
          >
            <span className="font-jakarta text-[9.5px] uppercase tracking-[0.26em] opacity-55 [writing-mode:vertical-rl]">
              {estText}
            </span>

            <div className="font-noto-jp flex flex-col items-center gap-1.5 text-sm" style={{ color: txtCol }}>
              {kanjiChars.map((ch, i) => (
                <span
                  key={i}
                  className="kaze-vertical-char-reveal"
                  style={{ animationDelay: `${0.48 + i * 0.09}s` }}
                >
                  {ch}
                </span>
              ))}
            </div>

            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: redCol }} />
          </aside>

          {/* Main Right Tatami Sanctuary (Centered max-w-1280px Balanced Stage) */}
          <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center banner-stage-pad">
            <div className="flex flex-col justify-center gap-7">
              {/* Upper Tokonoma Panoramic Horizontal Scroll Stage + Seasonal Hanko Stamp Impact */}
              <div className="layout-kaze-top" data-content-pos={props.contentPosition || 'left'}>
                <div className="max-w-[325px] shrink-0 space-y-3">
                  {/* Decorative Seasonal Poetry Hanko Stamp Impact (旬 = Peak Season) */}
                  {sealChar && (
                    <div className="relative inline-flex">
                      <div
                        className="kaze-hanko-impact font-noto-jp flex h-8 w-8 items-center justify-center rounded-[2px] text-sm font-medium shadow-xs"
                        style={{ backgroundColor: redCol, color: bgCol }}
                      >
                        {String(sealChar).slice(0, 2)}
                      </div>
                      <div className="kaze-hanko-ring absolute inset-0 border-2" style={{ borderColor: redCol }} />
                    </div>
                  )}

                  {eyebrow && (
                    <div className="banner-block-mask">
                      <p
                        className="kaze-line-reveal font-jakarta text-[10px] font-semibold uppercase tracking-[0.22em] [text-wrap:balance]"
                        style={{ animationDelay: '0.45s', color: redCol }}
                      >
                        {eyebrow}
                      </p>
                    </div>
                  )}
                  {seasonNote && (
                    <div className="banner-block-mask">
                      <p
                        className="kaze-line-reveal font-noto-jp text-xs leading-relaxed opacity-70 [text-wrap:pretty]"
                        style={{ animationDelay: '0.58s', color: txtCol }}
                      >
                        {seasonNote}
                      </p>
                    </div>
                  )}
                </div>

                {/* Enlarged Image Mask Transition with Sliding Japanese Scroll Bar */}
                <div className="banner-parallax-kaze kaze-tokonoma-stage w-full max-w-[750px]">
                  <div
                    className="group relative aspect-[16/7.5] min-h-[230px] w-full border p-1.5 shadow-sm"
                    style={{ borderColor: `${txtCol}2E`, backgroundColor: '#EAE3D6' }}
                  >
                    <div className="relative h-full w-full overflow-hidden">
                      <img
                        src={dishImg}
                        alt={badgeCaption || 'Omakase Sushi'}
                        className="kaze-sushi-mask-reveal h-full w-full object-cover"
                      />
                      <span
                        className="kaze-scroll-guide absolute inset-y-0 z-20 w-1.5 shadow-md"
                        style={{ backgroundColor: redCol }}
                      />
                    </div>
                  </div>
                  {badgeCaption && (
                    <div
                      className="kaze-line-reveal mt-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] opacity-75"
                      style={{ animationDelay: '0.92s' }}
                    >
                      <span className="inline-flex items-center gap-2 font-jakarta">
                        <span className="h-1.5 w-1.5" style={{ backgroundColor: redCol }} />
                        <span>{badgeCaption}</span>
                      </span>
                      <span className="font-noto-jp">一期一会</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Lower Split Haiku Deck: Anti-Clipping Japanese Brush-Mask Typography Reveal */}
              <div
                className="layout-kaze-haiku border-t pt-5"
                data-content-pos={props.contentPosition || 'left'}
                style={{ borderColor: `${txtCol}1C` }}
              >
                <h1
                  className="font-noto-jp heading-kaze font-light"
                  style={{ color: titleCol }}
                >
                  {titleLine1 && (
                    <span className="banner-line-mask">
                      <span className="kaze-line-reveal" style={{ animationDelay: '0.26s' }}>
                        {titleLine1}
                      </span>
                    </span>
                  )}
                  {titleLine2 && (
                    <span className="banner-line-mask">
                      <span className="kaze-line-reveal" style={{ animationDelay: '0.38s' }}>
                        {titleLine2}
                      </span>
                    </span>
                  )}
                </h1>

                <div className="space-y-4">
                  {subtitle && (
                    <div className="banner-block-mask">
                      <p
                        className="kaze-line-reveal font-jakarta max-w-md text-xs font-light leading-relaxed sm:text-[13.5px]"
                        style={{
                          animationDelay: '0.48s',
                          color: subtitleCol || txtCol,
                          opacity: subtitleCol ? 1 : 0.78,
                        }}
                      >
                        {subtitle}
                      </p>
                    </div>
                  )}

                  <div className="kaze-line-reveal flex flex-wrap items-center gap-3" style={{ animationDelay: '0.58s' }}>
                    {primaryCtaLabel && (
                      <button
                        type="button"
                        onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                        className="kaze-zen-btn font-jakarta cursor-pointer border border-transparent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em]"
                        style={{
                          backgroundColor: primaryBtnBg || txtCol,
                          color: primaryBtnText || bgCol,
                        }}
                      >
                        <span>{primaryCtaLabel}</span>
                      </button>
                    )}

                    {secondaryCtaLabel && (
                      <button
                        type="button"
                        onClick={(e) => triggerAction(secondaryCtaLabel, 'menu', e)}
                        className="kaze-zen-btn font-jakarta cursor-pointer border px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em]"
                        style={{
                          borderColor: `${txtCol}55`,
                          backgroundColor: secondaryBtnBg || 'transparent',
                          color: secondaryBtnText || txtCol,
                        }}
                      >
                        <span>{secondaryCtaLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {modalElement}
      </section>
    </div>
  );
}
