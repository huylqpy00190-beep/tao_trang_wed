import React from 'react';
import { ArrowUpRight, Award, Flame, Thermometer } from 'lucide-react';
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
    name: '45-Day Dry-Aged Bone-In Ribeye (650g)',
    price: '$92',
    desc: 'Seared over seasoned white oak & Binchotan embers, smoked bone marrow butter, roasted garlic',
  },
  {
    name: 'A5 Miyazaki Striploin & Tare Glaze',
    price: '$128',
    desc: 'Charcoal-kissed Japanese Wagyu, aged black garlic jus, charred king oyster mushrooms',
  },
  {
    name: 'Wood-Hearth Porterhouse for Two (1.1kg)',
    price: '$164',
    desc: 'Tableside carving over warm cast-iron, chimichurri verde, triple-cooked beef tallow potatoes',
  },
];

const EMBER_SPARKS = [
  { right: '9%', bottom: '18%', size: 5, dur: '4.4s', delay: '0.2s', drift: '-22px', extra: false },
  { right: '21%', bottom: '22%', size: 4, dur: '5.1s', delay: '1.1s', drift: '18px', extra: false },
  { right: '32%', bottom: '16%', size: 6, dur: '4.8s', delay: '2.0s', drift: '-16px', extra: true },
  { right: '15%', bottom: '28%', size: 3.5, dur: '3.9s', delay: '0.7s', drift: '14px', extra: false },
  { right: '40%', bottom: '20%', size: 4.5, dur: '5.4s', delay: '1.6s', drift: '-26px', extra: true },
  { right: '6%', bottom: '25%', size: 5, dur: '4.7s', delay: '2.7s', drift: '-14px', extra: true },
];

export const BannerWoodFireConfig = {
  type: 'BannerWoodFire',
  category: '02_banners',
  variantCode: '07 · Wood-Fire Grill',
  iconName: 'Flame',
  label: '07 · Wood-Fire Grill & Steakhouse (Full-Bleed Hearth Dock)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    eyebrow: 'WHITE-OAK HEARTH & DRY-AGED BUTCHERY',
    titleLine1: 'Forged Over',
    titleAccent: 'Blazing White-Oak',
    titleLine3: '& Salt Stone.',
    subtitle:
      '45-day Himalayan salt-aged prime cuts seared over 920°F live oak embers for smoky perfection.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1500&q=85',
    tempValue: '920°F / 493°C',
    tempLabel: 'Live White-Oak & Binchotan Core',
    cutOriginTitle: '45-Day Salt-Vault Dry-Aged',
    cutOriginMeta: 'USDA Prime Black Angus & A5 Miyazaki',
    hearthFooterLeft: 'Open-Fire Chef Counter & Private Cellar',
    hearthFooterRight: 'Evening Grill • 17:00 – 23:30',
    backgroundColor: '#120C0A',
    textColor: '#F7EFE6',
    accentColor: '#E85D2A',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'eyebrow', label: 'Nhãn bếp lửa than hồng (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (Nhấn lửa hổ phách)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Viền lửa chạy)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh nền Full-Bleed Bếp Lửa & Steak', type: 'image' },
    { key: 'tempValue', label: 'Thông số nhiệt độ lò nướng (Dock đáy)', type: 'text' },
    { key: 'tempLabel', label: 'Mô tả nhiệt độ / loại gỗ nướng', type: 'text' },
    { key: 'cutOriginTitle', label: 'Tiêu đề nguồn thịt / số ngày ủ khô', type: 'text' },
    { key: 'cutOriginMeta', label: 'Xuất xứ phần cắt thịt (USDA / Wagyu)', type: 'text' },
    { key: 'hearthFooterLeft', label: 'Thanh đỉnh: Không gian quầy bếp lửa (Trái)', type: 'text' },
    { key: 'hearthFooterRight', label: 'Thanh đỉnh: Khung giờ phục vụ (Phải)', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Than gỗ sồi (Charcoal)', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Ngà ấm (Bone Ivory)', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Lửa hồng (Ember Orange)', type: 'color' },
  ],
};

export default function BannerWoodFire(props) {
  const {
    sectionId,
    brandName = 'Wood-Fire Steakhouse',
    eyebrow = 'WHITE-OAK HEARTH & DRY-AGED BUTCHERY',
    titleLine1 = 'Forged Over',
    titleAccent = 'Blazing White-Oak',
    titleLine3 = '& Salt Stone.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    tempValue = '920°F / 493°C',
    tempLabel = 'Live White-Oak & Binchotan Core',
    cutOriginTitle = '45-Day Salt-Vault Dry-Aged',
    cutOriginMeta = 'USDA Prime Black Angus & A5 Miyazaki',
    hearthFooterLeft = 'Open-Fire Chef Counter & Private Cellar',
    hearthFooterRight = 'Evening Grill • 17:00 – 23:30',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#120C0A',
    textColor: '#F7EFE6',
    accentColor: '#E85D2A',
  });
  const {
    bgCol,
    txtCol,
    accCol: emberCol,
    titleCol,
    subtitleCol,
    primaryBtnBg,
    primaryBtnText,
    secondaryBtnBg,
    secondaryBtnText,
  } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Wood-Fire Grill & Steakhouse',
    accentColor: emberCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const grillImg = featureImage || backgroundImage || BannerWoodFireConfig.defaultProps.featureImage;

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
        {/* 1. Full-Bleed Edge-to-Edge Cinema Hearth Canvas (z-0) */}
        <div key={`canvas-${motionKey}`} className="ember-cinema-canvas pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src={grillImg}
            alt={cutOriginTitle || 'Wood-Fire Dry-Aged Steak'}
            className={`banner-parallax-ember h-full w-full object-cover object-center ${
              props.contentPosition === 'right' ? '-scale-x-100' : ''
            }`}
          />
          {/* Directional Chiaroscuro Hearth Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                props.contentPosition === 'right'
                  ? `linear-gradient(264deg, ${bgCol}F4 0%, ${bgCol}DC 42%, ${bgCol}78 74%, ${bgCol}B8 100%)`
                  : `linear-gradient(96deg, ${bgCol}F4 0%, ${bgCol}DC 42%, ${bgCol}78 74%, ${bgCol}B8 100%)`,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${bgCol}CC 0%, transparent 28%, transparent 58%, ${bgCol}F2 100%)`,
            }}
          />
        </div>

        {/* Heat-Shutter Wipe on Entrance + Ambient Hearth Glow & Forged Corner Brackets (Strictly z-[1]) */}
        <div
          key={`shutter-${motionKey}`}
          className="ember-curtain-slash pointer-events-none absolute inset-0 z-30"
          style={{
            background: `linear-gradient(95deg, transparent 0%, ${bgCol} 22%, ${emberCol}CC 76%, #FFD280 100%)`,
          }}
        />
        <div
          className="ember-hearth-glow pointer-events-none absolute right-[4%] bottom-[12%] z-[1] h-[360px] w-[460px] rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${emberCol}48 0%, rgba(245, 158, 11, 0.16) 48%, transparent 74%)`,
          }}
        />
        {/* Forged Cast-Iron & Brass Architectural Corner Brackets */}
        <div className="pointer-events-none absolute inset-4 z-[1] sm:inset-6">
          <span className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 opacity-45" style={{ borderColor: emberCol }} />
          <span className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 opacity-45" style={{ borderColor: emberCol }} />
          <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 opacity-45" style={{ borderColor: emberCol }} />
          <span className="absolute right-0 bottom-0 h-6 w-6 border-r-2 border-b-2 opacity-45" style={{ borderColor: emberCol }} />
        </div>

        {/* Rising Ember Sparks on Right Flame Arena (Strictly z-[1]) */}
        {EMBER_SPARKS.map((sp, idx) => (
          <span
            key={idx}
            className={`ember-spark-particle pointer-events-none absolute z-[1] rounded-full ${
              sp.extra ? 'cq-particle-extra' : ''
            }`}
            style={{
              right: sp.right,
              bottom: sp.bottom,
              width: sp.size,
              height: sp.size,
              '--dur': sp.dur,
              '--delay': sp.delay,
              '--drift-x': sp.drift,
              background: `radial-gradient(circle, #FFF4D2 0%, ${emberCol} 65%, transparent 100%)`,
              boxShadow: `0 0 10px ${emberCol}`,
            }}
          />
        ))}

        {/* 2. Centered Max-Width Widescreen Hearth Stage + Forged Bottom Control Dock */}
        <div
          key={motionKey}
          className="banner-stage-inner banner-stage-pad flex max-w-[1300px] flex-1 flex-col justify-between gap-6"
        >
          {/* Top Cast-Iron Architectural Telemetry Strip */}
          {(hearthFooterLeft || hearthFooterRight) && (
            <div
              className="ember-forged-line font-space flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-[10.5px] font-semibold uppercase tracking-[0.22em]"
              style={{ animationDelay: '0.12s', borderColor: `${txtCol}24` }}
            >
              <span className="inline-flex items-center gap-2 opacity-85">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: emberCol }} />
                <span>{hearthFooterLeft}</span>
              </span>
              <span style={{ color: emberCol }}>{hearthFooterRight}</span>
            </div>
          )}

          {/* Monumental Hearth Headline Over Full-Bleed Fire Stage */}
          <div
            className={`my-auto max-w-[760px] space-y-4 py-3 ${
              props.contentPosition === 'right' ? 'ml-auto' : ''
            }`}
          >
            {eyebrow && (
              <div className="banner-block-mask">
                <div
                  className="ember-forged-line inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 backdrop-blur-md"
                  style={{
                    animationDelay: '0.18s',
                    borderColor: `${emberCol}66`,
                    backgroundColor: 'rgba(18, 12, 10, 0.72)',
                  }}
                >
                  <Flame className="h-3.5 w-3.5 shrink-0" style={{ color: emberCol }} />
                  <span
                    className="font-space text-[10.5px] font-bold uppercase tracking-[0.24em]"
                    style={{ color: emberCol }}
                  >
                    {eyebrow}
                  </span>
                </div>
              </div>
            )}

            <h1 className="font-cinzel heading-ember font-bold tracking-tight" style={{ color: titleCol }}>
              {titleLine1 && (
                <span className="banner-line-mask">
                  <span className="ember-forged-line" style={{ animationDelay: '0.28s' }}>
                    {titleLine1}
                  </span>
                </span>
              )}
              {titleAccent && (
                <span className="banner-line-mask">
                  <span
                    className="ember-forged-line font-playfair font-semibold italic"
                    style={{ animationDelay: '0.42s', color: emberCol }}
                  >
                    {titleAccent}
                  </span>
                </span>
              )}
              {titleLine3 && (
                <span className="banner-line-mask">
                  <span className="ember-forged-line" style={{ animationDelay: '0.56s' }}>
                    {titleLine3}
                  </span>
                </span>
              )}
            </h1>

            {subtitle && (
              <div className="banner-block-mask">
                <p
                  className="ember-forged-line font-jakarta max-w-xl text-xs leading-relaxed sm:text-sm"
                  style={{
                    animationDelay: '0.68s',
                    color: subtitleCol || txtCol,
                    opacity: subtitleCol ? 1 : 0.88,
                  }}
                >
                  {subtitle}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Forged Iron & Smoked Glass 3-Zone Telemetry & Action Dock */}
          <div
            className="ember-forged-dock rounded-2xl border p-4 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:px-6 sm:py-4"
            style={{
              backgroundColor: 'rgba(18, 12, 10, 0.86)',
              borderColor: `${emberCol}4D`,
            }}
          >
            <div className="layout-ember-dock">
              {/* Zone 1: Live Hearth Core Temperature Gauge */}
              <div className="flex items-center gap-3 border-b border-white/10 pb-3 sm:border-r sm:border-b-0 sm:pr-4 sm:pb-0">
                <span
                  className="ember-gauge-pulse inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: `${emberCol}22`,
                    borderColor: `${emberCol}55`,
                    color: emberCol,
                  }}
                >
                  <Thermometer className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  {tempValue && (
                    <p className="font-space text-sm font-bold leading-snug tracking-tight" style={{ color: '#FFD48A' }}>
                      {tempValue}
                    </p>
                  )}
                  {tempLabel && (
                    <p className="font-jakarta text-[11px] leading-snug opacity-75" style={{ color: txtCol }}>
                      {tempLabel}
                    </p>
                  )}
                </div>
              </div>

              {/* Zone 2: Salt-Vault Dry-Age Provenance */}
              <div className="flex items-center gap-3 border-b border-white/10 pb-3 sm:border-b-0 sm:pb-0 lg:border-r lg:pr-4">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderColor: `${txtCol}24`,
                    color: emberCol,
                  }}
                >
                  <Award className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  {cutOriginTitle && (
                    <p className="font-jakarta text-xs font-bold leading-snug" style={{ color: txtCol }}>
                      {cutOriginTitle}
                    </p>
                  )}
                  {cutOriginMeta && (
                    <p className="font-jakarta text-[11px] leading-snug" style={{ color: emberCol }}>
                      {cutOriginMeta}
                    </p>
                  )}
                </div>
              </div>

              {/* Zone 3: Integrated Dual Forged CTAs */}
              <div className="layout-ember-dock-actions flex flex-wrap items-center gap-3">
                {primaryCtaLabel && (
                  <button
                    type="button"
                    onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                    className="ember-cta-ring cursor-pointer"
                  >
                    <span
                      className="font-space inline-flex items-center gap-2 rounded-[10.5px] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
                      style={{
                        backgroundColor: primaryBtnBg || emberCol,
                        color: primaryBtnText || '#120C0A',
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
                    className="font-space cursor-pointer whitespace-nowrap rounded-xl border px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all hover:-translate-y-0.5 hover:bg-white/10"
                    style={{
                      borderColor: `${txtCol}38`,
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

        {modalElement}
      </section>
    </div>
  );
}
