import React, { useRef, useState } from 'react';
import { Anchor, Waves } from 'lucide-react';
import { resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  COMMON_BANNER_ACTION_SCHEMA,
  createMenuPreviewSchemaField,
  resolveBannerPalette,
  useBannerAction,
  useBannerMotionStage,
} from './bannerShared.jsx';

const DEFAULT_MENU_PREVIEW = [
  { name: 'Le Grand Plateau Royal sur Glace', price: '€165', desc: 'Gillardeau N°2 oysters, Brittany blue lobster, Alaskan king crab, Hokkaido uni' },
  { name: 'Wild Turbot Dry-Aged on the Bone', price: '€78', desc: '14-day coastal dry-aged turbot, grower Champagne beurre blanc, sea samphire' },
  { name: 'Kristal Caviar & Buckwheat Blinis', price: '€98', desc: '30g artisanal caviar, smoked Normandy crème fraîche, Amalfi lemon zest' },
];

const OCEAN_BUBBLES = [
  { left: '6%', size: 8, dur: '6.2s', delay: '0s', extra: false },
  { left: '14%', size: 13, dur: '8.4s', delay: '1.4s', extra: true },
  { left: '22%', size: 6, dur: '5.8s', delay: '0.6s', extra: false },
  { left: '78%', size: 10, dur: '7.6s', delay: '2.1s', extra: true },
  { left: '85%', size: 7, dur: '6.5s', delay: '0.9s', extra: false },
  { left: '90%', size: 14, dur: '8.9s', delay: '1.8s', extra: true },
  { left: '94%', size: 9, dur: '7.1s', delay: '0.4s', extra: false },
];

export const BannerSeafoodConfig = {
  type: 'BannerSeafood',
  category: '02_banners',
  variantCode: '06 · Premium Seafood',
  iconName: 'Compass',
  label: '06 · Premium Seafood (Panoramic Horizon)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    eyebrow: 'ATLANTIC TIDES & OYSTER SALON',
    titleLine1: 'From Deep Tides',
    titleAccent: 'To Crystal Glacier Ice.',
    subtitle:
      'Line-caught blue lobster, Gillardeau oysters, and wild coastal fish paired with Champagne.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1400&q=85',
    rawBarPillText: 'Today’s Tide • Gillardeau N°2 • Blue Lobster • Sea Urchin',
    depthTag: 'Hover Panorama for Water Ripple',
    backgroundColor: '#05111D',
    textColor: '#EEF4F8',
    accentColor: '#CE8156',
    aquaColor: '#4ED9CC',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn đại dương phía trên (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1 (Cinzel In hoa)', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng Xanh ngọc biển)', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Book a Table — Ánh đồng)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu — Kính biển)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh sân khấu Hải sản toàn cảnh bên dưới', type: 'image' },
    { key: 'rawBarPillText', label: 'Nhãn mẻ đánh bắt trong ngày trên khung ảnh', type: 'text' },
    { key: 'depthTag', label: 'Nhãn tương tác góc phải khung ảnh', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Đại dương sâu (Abyssal Navy)', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Trắng băng (Glacier Ice)', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Đồng ánh kim (Rose Copper)', type: 'color' },
  ],
};

export default function BannerSeafood(props) {
  const {
    sectionId,
    brandName = 'Coastal Seafood Salon',
    eyebrow = 'ATLANTIC TIDES & OYSTER SALON',
    titleLine1 = 'From Deep Tides',
    titleAccent = 'To Crystal Glacier Ice.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    rawBarPillText = 'Today’s Tide • Gillardeau N°2 • Blue Lobster • Sea Urchin',
    depthTag = 'Hover Panorama for Water Ripple',
    aquaColor = '#4ED9CC',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const [ripples, setRipples] = useState([]);
  const lastRippleRef = useRef(0);

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#05111D',
    textColor: '#EEF4F8',
    accentColor: '#CE8156',
  });
  const { bgCol, txtCol, accCol: copperCol, titleCol, subtitleCol, primaryBtnBg, primaryBtnText, secondaryBtnBg, secondaryBtnText } = palette;
  const aquaCol = aquaColor || '#4ED9CC';

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Premium Seafood Restaurant',
    accentColor: copperCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const spawnRippleAt = (x, y) => {
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1200);
  };

  const handleImageRipple = (e) => {
    const now = Date.now();
    if (now - lastRippleRef.current < 180) return;
    lastRippleRef.current = now;
    const rect = e.currentTarget.getBoundingClientRect();
    spawnRippleAt(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleImageEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnRippleAt(e.clientX - rect.left || rect.width / 2, e.clientY - rect.top || rect.height / 2);
  };

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const seaImg = featureImage || backgroundImage || BannerSeafoodConfig.defaultProps.featureImage;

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
        {/* 1. Ocean Current Background: Dual Opposing Marine Gradient Currents (z-0) */}
        <div
          className="maree-current-flow pointer-events-none absolute -top-24 inset-x-0 z-0 h-[380px]"
          style={{
            background: 'radial-gradient(ellipse at 50% 22%, rgba(16,58,92,0.95) 0%, rgba(5,17,29,0) 75%)',
          }}
        />
        <div
          className="maree-current-deep pointer-events-none absolute -bottom-24 inset-x-0 z-0 h-[340px]"
          style={{
            background: 'radial-gradient(ellipse at 60% 80%, rgba(14,72,96,0.55) 0%, transparent 72%)',
          }}
        />

        {/* 2. Caustic Light Animation on Ocean Backdrop (z-0, positioned clear of center headline) */}
        <div
          className="maree-caustic-light pointer-events-none absolute top-[34%] left-[12%] z-0 h-[260px] w-[480px] rounded-full"
          style={{
            background: `radial-gradient(ellipse, ${aquaCol}22 0%, rgba(12,40,64,0) 70%)`,
          }}
        />
        <div
          className="maree-caustic-secondary cq-particle-extra pointer-events-none absolute top-[36%] right-[10%] z-0 h-[220px] w-[420px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(206,129,86,0.16) 0%, transparent 68%)',
          }}
        />

        {/* 3. Rising Bubble Particles (Strictly in lateral ocean margins at z-2, clear of center text) */}
        {OCEAN_BUBBLES.map((b, i) => (
          <span
            key={i}
            className={`maree-bubble-rise pointer-events-none absolute bottom-3 z-[2] rounded-full border bg-[#EEF4F8]/12 ${
              b.extra ? 'cq-particle-extra' : ''
            }`}
            style={{
              left: b.left,
              width: b.size,
              height: b.size,
              borderColor: `${aquaCol}85`,
              '--dur': b.dur,
              '--delay': b.delay,
            }}
          />
        ))}

        {/* 4. Floating Pearl Effects (Glowing Bioluminescent Nacre Pearls in outer margins at z-2) */}
        <span
          key={`pearl-1-${motionKey}`}
          className="maree-pearl-float pointer-events-none absolute top-14 left-10 z-[2] h-3.5 w-3.5 rounded-full bg-gradient-to-br from-white via-[#EEF4F8] to-[#4ED9CC]"
        />
        <span
          key={`pearl-2-${motionKey}`}
          className="maree-pearl-float pointer-events-none absolute top-16 right-12 z-[2] h-3 w-3 rounded-full bg-gradient-to-br from-white via-[#EEF4F8] to-[#CE8156]"
          style={{ animationDelay: '1.05s, -2.2s' }}
        />
        <span
          key={`pearl-3-${motionKey}`}
          className="maree-pearl-float cq-particle-extra pointer-events-none absolute top-[36%] left-[10%] z-[2] h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white to-[#4ED9CC]"
          style={{ animationDelay: '1.2s, -1.1s' }}
        />

        {/* 5. Ocean Wave Entrance: Surging Deep-Sea Tidal Crest */}
        <div
          key={`wave-${motionKey}`}
          className="maree-wave-surge absolute inset-0 z-40 bg-gradient-to-b from-[#123B5D] via-[#09233A] to-[#05111D]"
        >
          <svg className="absolute -top-12 left-0 h-14 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,80 C320,10 680,130 1080,45 C1260,10 1380,50 1440,70 L1440,120 L0,120 Z" fill="#123B5D" />
          </svg>
          <svg className="absolute -bottom-14 left-0 h-16 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,40 C360,120 1080,0 1440,60 L1440,0 L0,0 Z" fill={bgCol} />
          </svg>
        </div>

        {/* 6. Horizon Split Layout (Centered max-w-1240px, No Header, No Logo) */}
        <div key={motionKey} className="banner-stage-inner banner-stage-pad layout-maree-horizon">
          {/* Upper Celestial Command Deck */}
          <div className="mx-auto flex max-w-4xl flex-col items-center space-y-3 text-center">
            {eyebrow && (
              <div className="banner-block-mask">
                <div className="maree-line-lift inline-flex items-center gap-2.5" style={{ animationDelay: '0.24s' }}>
                  <span className="h-[1px] w-7 opacity-50" style={{ backgroundColor: copperCol }} />
                  <Anchor className="h-3.5 w-3.5 shrink-0" style={{ color: copperCol }} />
                  <span
                    className="font-jakarta text-[10px] font-semibold uppercase leading-snug tracking-[0.16em] text-balance sm:text-[10.5px] sm:tracking-[0.28em]"
                    style={{ color: copperCol }}
                  >
                    {eyebrow}
                  </span>
                  <span className="h-[1px] w-7 opacity-50" style={{ backgroundColor: copperCol }} />
                </div>
              </div>
            )}

            <h1
              className="font-cinzel heading-maree font-normal uppercase tracking-[0.04em] sm:tracking-[0.08em]"
              style={{ color: titleCol }}
            >
              {titleLine1 && (
                <span className="banner-line-mask">
                  <span className="maree-line-lift" style={{ animationDelay: '0.38s' }}>
                    {titleLine1}
                  </span>
                </span>
              )}
              {titleAccent && (
                <span className="banner-line-mask">
                  <span
                    className="maree-line-lift font-cormorant normal-case italic tracking-[0.04em]"
                    style={{ animationDelay: '0.54s', color: aquaCol }}
                  >
                    {titleAccent}
                  </span>
                </span>
              )}
            </h1>

            {subtitle && (
              <div className="banner-block-mask">
                <p
                  className="maree-line-lift font-jakarta max-w-xl text-xs font-light leading-relaxed sm:text-sm"
                  style={{
                    animationDelay: '0.68s',
                    color: subtitleCol || txtCol,
                    opacity: subtitleCol ? 1 : 0.82,
                  }}
                >
                  {subtitle}
                </p>
              </div>
            )}

            {/* Copper Light Sweep & Frosted Sea-Glass CTAs (Unclipped Hover Lift & Glow) */}
            <div className="pt-1.5">
              <div className="maree-line-lift flex flex-wrap items-center justify-center gap-3.5" style={{ animationDelay: '0.82s' }}>
                {primaryCtaLabel && (
                  <button
                    type="button"
                    onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                    className="maree-copper-btn font-jakarta cursor-pointer rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] shadow-lg"
                    style={{
                      backgroundColor: primaryBtnBg || copperCol,
                      color: primaryBtnText || '#05111D',
                    }}
                  >
                    {primaryCtaLabel}
                  </button>
                )}

                {secondaryCtaLabel && (
                  <button
                    type="button"
                    onClick={(e) => triggerAction(secondaryCtaLabel, 'menu', e)}
                    className="font-jakarta cursor-pointer whitespace-nowrap rounded-full border bg-white/[0.05] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#4ED9CC] hover:text-[#4ED9CC] hover:shadow-[0_10px_24px_rgba(78,217,204,0.22)]"
                    style={{
                      borderColor: 'rgba(255,255,255,0.24)',
                      backgroundColor: secondaryBtnBg || 'rgba(255,255,255,0.05)',
                      color: secondaryBtnText || txtCol,
                    }}
                  >
                    {secondaryCtaLabel}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Lower Full-Width Panoramic Glacier-Ice Stage: Enlarged Focal Window + Water Curtain + Caustics + Ripples */}
          <div className="w-full">
            <div className="banner-parallax-maree maree-panorama-stage mx-auto w-full max-w-[1240px]">
              <div
                onMouseEnter={handleImageEnter}
                onMouseMove={handleImageRipple}
                className="maree-water-curtain group relative h-[250px] w-full cursor-crosshair overflow-hidden rounded-2xl border shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:h-[315px]"
                style={{ borderColor: `${aquaCol}52` }}
              >
                <img
                  src={seaImg}
                  alt="Seafood Raw Bar Panorama"
                  className="maree-sea-img h-full w-full object-cover object-center"
                />

                {/* Receding Translucent Aqua Water Veil */}
                <div
                  className="maree-liquid-veil absolute inset-0 z-20"
                  style={{
                    background: `linear-gradient(180deg, ${aquaCol}66 0%, #0D3554CC 60%, #05111D 100%)`,
                  }}
                />

                {/* Dual Intersecting Underwater Caustic Light Reflections */}
                <div
                  className="maree-caustic-light absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 28% 42%, ${aquaCol}55, transparent 52%), radial-gradient(circle at 76% 58%, rgba(238,244,248,0.32), transparent 48%)`,
                  }}
                />
                <div
                  className="maree-caustic-secondary absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse at 55% 30%, ${aquaCol}38, transparent 55%)`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05111D]/85 via-transparent to-[#05111D]/20" />

                {/* Interactive Concentric Dual Water Ripple Rings */}
                {ripples.map((r) => (
                  <React.Fragment key={r.id}>
                    <span
                      className="maree-ripple-ring absolute h-16 w-16 rounded-full border-2"
                      style={{ left: r.x, top: r.y, borderColor: `${aquaCol}DD` }}
                    />
                    <span
                      className="maree-ripple-echo absolute h-16 w-16 rounded-full border"
                      style={{ left: r.x, top: r.y, borderColor: 'rgba(238,244,248,0.65)' }}
                    />
                  </React.Fragment>
                ))}

                {/* Raw Bar Telemetry Strip */}
                <div className="absolute inset-x-4 bottom-3.5 flex flex-wrap items-center justify-between gap-2">
                  {rawBarPillText && (
                    <div
                      className="inline-flex items-center gap-2 rounded-full border bg-[#05111D]/85 px-4 py-1.5 backdrop-blur-md"
                      style={{ borderColor: `${aquaCol}4D` }}
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: copperCol }} />
                      <span className="font-jakarta text-[10px] uppercase tracking-[0.18em]" style={{ color: txtCol }}>
                        {rawBarPillText}
                      </span>
                    </div>
                  )}

                  {depthTag && (
                    <span
                      className="cq-tablet-up font-jakarta items-center gap-1.5 rounded-full border border-white/15 bg-[#05111D]/70 px-3 py-1 text-[9.5px] uppercase tracking-[0.18em] backdrop-blur-md"
                      style={{ color: aquaCol }}
                    >
                      <Waves className="h-3 w-3" />
                      <span>{depthTag}</span>
                    </span>
                  )}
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
