import React from 'react';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';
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
    name: 'First-Flush Uji Gyokuro & Lotus Blossom Pairing',
    price: '$24',
    desc: 'Cold-brewed shade-grown green tea served in handmade stoneware with white bean wagashi',
  },
  {
    name: 'Steamed Bamboo Basket Botanical Tasting',
    price: '$38',
    desc: 'Wild mountain mushrooms, ginkgo nut custard, heirloom roots, aged white miso broth',
  },
  {
    name: 'Roasted Oolong & Wild Honey Panna Silk',
    price: '$16',
    desc: 'High-mountain charcoal-roasted oolong infusion, oat cream silk, toasted buckwheat crisp',
  },
];

export const BannerZenTeaConfig = {
  type: 'BannerZenTea',
  category: '02_banners',
  variantCode: '12 · Zen Tea & Wellness',
  iconName: 'BookOpen',
  label: '12 · Zen Wellness, Tea House & Botanical Dining (Iris Bloom)',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    eyebrow: 'MINDFUL TEA SANCTUARY & BOTANICAL CUISINE',
    titleLine1: 'Quiet Harmony,',
    titleAccent: 'Steeped in Pure',
    titleLine3: 'Botanical Grace.',
    subtitle:
      'Single-estate mountain teas and seasonal plant-forward dining in a tranquil courtyard.',
    primaryCtaLabel: 'Book a Table',
    secondaryCtaLabel: 'View Menu',
    primaryCtaHref: '#booking',
    secondaryCtaHref: '#menu',
    ctaBehavior: 'anchor',
    featureImage:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85',
    teaBadgeTop: 'First-Flush Mountain Harvest',
    teaBadgeBottom: '82°C Stone-Kettle Steep • Zero Additives',
    pillar1: 'Single-Estate Tea',
    pillar2: 'Plant-Forward Tasting',
    pillar3: 'Zen Courtyard Suites',
    backgroundColor: '#EFF3EC',
    textColor: '#1E2F26',
    accentColor: '#5B7F58',
    menuPreview: DEFAULT_MENU_PREVIEW,
  },
  inspectorSchema: [
    BANNER_SPLIT_POSITION_FIELD,
    { key: 'eyebrow', label: 'Nhãn không gian Trà đạo & Thực dưỡng (Eyebrow)', type: 'text' },
    { key: 'titleLine1', label: 'Tiêu đề dòng 1', type: 'text' },
    { key: 'titleAccent', label: 'Tiêu đề dòng 2 (In nghiêng Xanh trà ngọc)', type: 'text' },
    { key: 'titleLine3', label: 'Tiêu đề dòng 3', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn (Short Description)', type: 'textarea' },
    { key: 'primaryCtaLabel', label: 'Nút CTA Chính (Book a Table)', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nút CTA Phụ (View Menu)', type: 'text' },
    { key: 'featureImage', label: 'Ảnh Trà & Ẩm thực thảo mộc (Circular Iris Bloom)', type: 'image' },
    { key: 'teaBadgeTop', label: 'Thẻ thảo mộc nổi góc trên (Multi-depth Parallax)', type: 'text' },
    { key: 'teaBadgeBottom', label: 'Thẻ nhiệt độ ủ trà nổi góc dưới', type: 'text' },
    { key: 'pillar1', label: 'Giá trị cân bằng 1', type: 'text' },
    { key: 'pillar2', label: 'Giá trị cân bằng 2', type: 'text' },
    { key: 'pillar3', label: 'Giá trị cân bằng 3', type: 'text' },
    createMenuPreviewSchemaField(DEFAULT_MENU_PREVIEW),
    ...COMMON_BANNER_ACTION_SCHEMA,
    { key: 'backgroundColor', label: 'Màu nền Sương trà Celadon (Tea Mist)', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Xanh thông trầm (Matcha Pine)', type: 'color' },
    { key: 'accentColor', label: 'Màu nhấn Ngọc bích thảo mộc (Jade Sage)', type: 'color' },
  ],
};

export default function BannerZenTea(props) {
  const {
    sectionId,
    brandName = 'Zen Tea & Botanical Dining',
    eyebrow = 'MINDFUL TEA SANCTUARY & BOTANICAL CUISINE',
    titleLine1 = 'Quiet Harmony,',
    titleAccent = 'Steeped in Pure',
    titleLine3 = 'Botanical Grace.',
    subtitle = '',
    primaryCtaLabel = 'Book a Table',
    secondaryCtaLabel = 'View Menu',
    primaryCtaHref = '#booking',
    secondaryCtaHref = '#menu',
    ctaBehavior = 'anchor',
    featureImage = '',
    backgroundImage = '',
    teaBadgeTop = 'First-Flush Mountain Harvest',
    teaBadgeBottom = '82°C Stone-Kettle Steep • Zero Additives',
    pillar1 = 'Single-Estate Tea',
    pillar2 = 'Plant-Forward Tasting',
    pillar3 = 'Zen Courtyard Suites',
    menuPreview = DEFAULT_MENU_PREVIEW,
  } = props;

  const { sectionRef, motionKey, handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  const palette = resolveBannerPalette(props, {
    backgroundColor: '#EFF3EC',
    textColor: '#1E2F26',
    accentColor: '#5B7F58',
  });
  const {
    bgCol,
    txtCol: pineCol,
    accCol: sageCol,
    titleCol,
    subtitleCol,
    primaryBtnBg,
    primaryBtnText,
    secondaryBtnBg,
    secondaryBtnText,
  } = palette;

  const { triggerAction, modalElement } = useBannerAction({
    brandName,
    categoryLabel: 'Zen Wellness, Tea House & Botanical Dining',
    accentColor: sageCol,
    menuPreview,
    ctaBehavior,
    primaryCtaHref,
    secondaryCtaHref,
  });

  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const teaImg = featureImage || backgroundImage || BannerZenTeaConfig.defaultProps.featureImage;
  const pillars = [pillar1, pillar2, pillar3].filter(Boolean);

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
          color: pineCol,
        }}
        className="culinary-banner select-none"
      >
        {/* 1. Slow Organic Morphing Background Auras (Strictly z-0, serene botanical depth) */}
        <div
          className="iris-morph-aura pointer-events-none absolute -top-20 right-[8%] z-0 h-[430px] w-[430px] blur-3xl"
          style={{
            background: `radial-gradient(circle, ${sageCol}2E 0%, rgba(196, 214, 188, 0.25) 55%, transparent 76%)`,
          }}
        />
        <div
          className="iris-morph-aura pointer-events-none absolute -bottom-24 left-[6%] z-0 h-[360px] w-[380px] blur-3xl"
          style={{
            animationDelay: '-6.5s',
            background: 'radial-gradient(circle, rgba(212, 190, 156, 0.28) 0%, transparent 72%)',
          }}
        />

        {/* 2. Vertically Centered 45 / 55 Minimalist Balance (Zero excess top gap) */}
        <div key={motionKey} className="banner-stage-inner banner-stage-pad flex max-w-[1280px] flex-1 flex-col justify-center">
          <div className="layout-iris-balance" data-content-pos={props.contentPosition || 'left'}>
            {/* Left 45% Story Column */}
            <div className="space-y-4">
              {eyebrow && (
                <div className="banner-block-mask">
                  <div
                    className="iris-serene-rise inline-flex items-center gap-2 rounded-full border px-3 py-1.5 sm:px-3.5"
                    style={{
                      animationDelay: '0.1s',
                      backgroundColor: 'rgba(255, 255, 255, 0.72)',
                      borderColor: `${sageCol}3D`,
                    }}
                  >
                    <Leaf className="h-3.5 w-3.5 shrink-0" style={{ color: sageCol }} />
                    <span
                      className="font-jakarta text-[9.5px] font-semibold uppercase leading-snug tracking-[0.13em] text-balance sm:text-[10px] sm:tracking-[0.22em]"
                      style={{ color: sageCol }}
                    >
                      {eyebrow}
                    </span>
                  </div>
                </div>
              )}

              <h1 className="font-cormorant heading-iris font-normal" style={{ color: titleCol }}>
                {titleLine1 && (
                  <span className="banner-line-mask">
                    <span className="iris-serene-rise" style={{ animationDelay: '0.22s' }}>
                      {titleLine1}
                    </span>
                  </span>
                )}
                {titleAccent && (
                  <span className="banner-line-mask">
                    <span
                      className="iris-serene-rise italic"
                      style={{ animationDelay: '0.38s', color: sageCol }}
                    >
                      {titleAccent}
                    </span>
                  </span>
                )}
                {titleLine3 && (
                  <span className="banner-line-mask">
                    <span className="iris-serene-rise" style={{ animationDelay: '0.54s' }}>
                      {titleLine3}
                    </span>
                  </span>
                )}
              </h1>

              {subtitle && (
                <div className="banner-block-mask">
                  <p
                    className="iris-serene-rise font-jakarta max-w-md text-xs leading-relaxed sm:text-sm"
                    style={{
                      animationDelay: '0.68s',
                      color: subtitleCol || pineCol,
                      opacity: subtitleCol ? 1 : 0.8,
                    }}
                  >
                    {subtitle}
                  </p>
                </div>
              )}

              <div className="pt-2">
                <div className="iris-serene-rise flex flex-wrap items-center gap-3.5" style={{ animationDelay: '0.38s' }}>
                  {primaryCtaLabel && (
                    <button
                      type="button"
                      onClick={(e) => triggerAction(primaryCtaLabel, 'book', e)}
                      className="iris-cta-zen font-jakarta group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
                      style={{
                        backgroundColor: primaryBtnBg || pineCol,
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
                      onClick={(e) => triggerAction(secondaryCtaLabel, 'menu', e)}
                      className="iris-cta-zen font-jakarta cursor-pointer rounded-full border px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
                      style={{
                        borderColor: `${pineCol}38`,
                        backgroundColor: secondaryBtnBg || 'rgba(255, 255, 255, 0.65)',
                        color: secondaryBtnText || pineCol,
                      }}
                    >
                      {secondaryCtaLabel}
                    </button>
                  )}
                </div>
              </div>

              {pillars.length > 0 && (
                <div
                  className="iris-serene-rise flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4"
                  style={{ animationDelay: '0.5s', borderColor: `${pineCol}1A` }}
                >
                  {pillars.map((item, idx) => (
                    <span
                      key={idx}
                      className="font-jakarta inline-flex items-center gap-1.5 text-[11px] font-medium opacity-80"
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: sageCol }} />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right 55% Botanical Stage: Multi-Depth Parallax + Breathing Halo + Circular Iris Bloom */}
            <div className="flex items-center justify-center">
              <div className="relative flex h-[380px] w-full max-w-[490px] items-center justify-center sm:h-[420px]">
                {/* Depth Layer 1 (Back Parallax): Organic Morphing Botanical Halo & Delicate Tea Sprigs */}
                <div className="iris-depth-back pointer-events-none absolute inset-4 flex items-center justify-center">
                  <div
                    className="iris-halo-ring h-[290px] w-[290px] rounded-full border border-dashed sm:h-[366px] sm:w-[366px]"
                    style={{ borderColor: `${sageCol}55` }}
                  />
                  <div
                    className="iris-morph-aura absolute h-[265px] w-[265px] sm:h-[336px] sm:w-[336px]"
                    style={{
                      backgroundColor: `${sageCol}1A`,
                    }}
                  />
                </div>

                {/* Depth Layer 2 (Mid Parallax): Circular Iris Bloom Dish & Ceremonial Tea Medallion with Gentle Breathing */}
                <div className="iris-depth-mid relative z-10">
                  <div className="iris-breathe-medallion">
                    <div
                      className="iris-bloom-reveal group h-[250px] w-[250px] overflow-hidden rounded-full border-[6px] shadow-[0_26px_60px_rgba(30,47,38,0.2)] sm:h-[324px] sm:w-[324px]"
                      style={{
                        borderColor: 'rgba(255, 255, 255, 0.92)',
                        backgroundColor: '#DFE7DA',
                      }}
                    >
                      <img
                        src={teaImg}
                        alt={teaBadgeTop || 'Zen Botanical Tea & Dining'}
                        className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                {/* Depth Layer 3 (Front Parallax): Floating Botanical Sprigs & Ceremonial Infusion Pills */}
                <div className="iris-depth-front pointer-events-none absolute inset-0 z-20">
                  {/* Top-Right Botanical Leaf Sprig SVG */}
                  <svg
                    width="54"
                    height="54"
                    viewBox="0 0 56 56"
                    fill="none"
                    className="absolute top-3 right-6 opacity-80"
                  >
                    <path
                      d="M12 44 C14 22, 28 12, 46 10 C44 28, 34 42, 12 44 Z"
                      fill={`${sageCol}30`}
                      stroke={sageCol}
                      strokeWidth="1.4"
                    />
                    <path d="M14 42 L39 17" stroke={pineCol} strokeOpacity="0.45" strokeWidth="1.2" />
                  </svg>

                  {teaBadgeTop && (
                    <div
                      className="iris-serene-rise absolute top-1 left-1 inline-flex max-w-[92%] items-center gap-1.5 rounded-full border bg-white/95 px-3.5 py-1.5 shadow-md backdrop-blur-md sm:top-3 sm:left-4"
                      style={{ animationDelay: '0.54s', borderColor: `${sageCol}55` }}
                    >
                      <Sparkles className="h-3 w-3 shrink-0" style={{ color: sageCol }} />
                      <span className="font-jakarta text-pretty text-[10.5px] font-bold leading-snug" style={{ color: pineCol }}>
                        {teaBadgeTop}
                      </span>
                    </div>
                  )}

                  {teaBadgeBottom && (
                    <div
                      className="iris-serene-rise absolute right-1 bottom-1 inline-flex max-w-[92%] items-center gap-2 rounded-full border bg-white/95 px-4 py-2 shadow-lg backdrop-blur-md sm:right-4 sm:bottom-3"
                      style={{ animationDelay: '0.68s', borderColor: `${pineCol}30` }}
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: sageCol }} />
                      <span className="font-jakarta text-pretty text-[10.5px] font-bold leading-snug" style={{ color: pineCol }}>
                        {teaBadgeBottom}
                      </span>
                    </div>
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
