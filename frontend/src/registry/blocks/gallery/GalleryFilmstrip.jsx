import React from 'react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  ImageMaskReveal,
  HoverLiftCard,
} from '../../../components/motion/index.js';


const DEFAULT_FRAMES = [
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    cap: 'Sảnh chính phong cách Indochine & Châu Âu',
  },
  {
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    cap: 'Quầy Cocktail & Hầm vang cổ điển',
  },
  {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    cap: 'Bàn tiệc sân vườn dưới ánh đèn vàng',
  },
];

const NEW_FRAME_CARD = {
  url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  cap: 'Không gian phòng tiệc riêng tư',
};

function resolveLegacyFrames(p = {}) {
  if (p.img1 !== undefined || p.img2 !== undefined || p.img3 !== undefined) {
    return [
      { url: p.img1 ?? DEFAULT_FRAMES[0].url, cap: p.cap1 ?? DEFAULT_FRAMES[0].cap },
      { url: p.img2 ?? DEFAULT_FRAMES[1].url, cap: p.cap2 ?? DEFAULT_FRAMES[1].cap },
      { url: p.img3 ?? DEFAULT_FRAMES[2].url, cap: p.cap3 ?? DEFAULT_FRAMES[2].cap },
    ].filter((f) => f.url || f.cap);
  }
  return null;
}

export const GalleryFilmstripConfig = {
  type: 'GalleryFilmstrip',
  category: '07_media',
  variantCode: '03 · 3 Khung vòm',
  iconName: 'GalleryHorizontal',
  label: '03 · Bộ Sưu Tập 3 Khung Vòm Kiến Trúc',
  isContainer: false,
  defaultProps: {
    sectionId: 'gallery',
    heading: 'Góc Nhìn Kiến Trúc & Ánh Sáng Tại {{business.name}}',
    frames: DEFAULT_FRAMES,
    backgroundColor: '#fafaf9',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề bộ ảnh', type: 'text' },
    {
      key: 'frames',
      label: 'Danh sách Thẻ khung vòm',
      type: 'cardList',
      itemLabel: 'Khung ảnh',
      addLabel: 'Thêm thẻ',
      titleKey: 'cap',
      imageKey: 'url',
      defaultItems: DEFAULT_FRAMES,
      defaultItem: NEW_FRAME_CARD,
      resolveInitial: resolveLegacyFrames,
      fields: [
        { key: 'cap', label: 'Chú thích khung ảnh', type: 'text' },
        { key: 'url', label: 'Hình ảnh khung vòm', type: 'image' },
      ],
    },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
  ],
};

export default function GalleryFilmstrip(props) {
  let {
    heading = '',
    backgroundColor,
    textColor,
    sectionId,
    primaryColor,
    accentColor,
    bgColor,
    titleColor,
    subtitleColor,
    badgeBgColor,
    badgeTextColor,
    cardBgColor,
    cardBorderColor,
    cardTitleColor,
    cardTextColor,
    priceColor,
    featuredCardBgColor,
    featuredCardTitleColor,
    featuredCardTextColor,
    featuredPriceColor,
    buttonBgColor,
    buttonTextColor,
    secondaryButtonBgColor,
    secondaryButtonTextColor,
  } = props;
  const __theme = resolveBlockColors(
    {
      sectionId, primaryColor, accentColor, backgroundColor, bgColor, textColor,
      titleColor, subtitleColor, badgeBgColor, badgeTextColor,
      cardBgColor, cardBorderColor, cardTitleColor, cardTextColor, priceColor,
      featuredCardBgColor, featuredCardTitleColor, featuredCardTextColor, featuredPriceColor,
      buttonBgColor, buttonTextColor, secondaryButtonBgColor, secondaryButtonTextColor,
      ctaColor: typeof ctaColor !== 'undefined' ? ctaColor : undefined,
      goldAccent: typeof goldAccent !== 'undefined' ? goldAccent : undefined,
    },
    { backgroundColor: '#fafaf9', textColor: '#0f172a' }
  );
  accentColor = __theme.accentColor;
  primaryColor = __theme.primaryColor;
  backgroundColor = __theme.backgroundColor;
  bgColor = __theme.bgColor;
  textColor = __theme.textColor;
  titleColor = __theme.titleColor;
  subtitleColor = __theme.subtitleColor;
  badgeBgColor = __theme.badgeBgColor;
  badgeTextColor = __theme.badgeTextColor;
  cardBgColor = __theme.cardBgColor;
  cardBorderColor = __theme.cardBorderColor;
  cardTitleColor = __theme.cardTitleColor;
  cardTextColor = __theme.cardTextColor;
  priceColor = __theme.priceColor;
  featuredCardBgColor = __theme.featuredCardBgColor;
  featuredCardTitleColor = __theme.featuredCardTitleColor;
  featuredCardTextColor = __theme.featuredCardTextColor;
  featuredPriceColor = __theme.featuredPriceColor;
  buttonBgColor = __theme.buttonBgColor;
  buttonTextColor = __theme.buttonTextColor;
  secondaryButtonBgColor = __theme.secondaryButtonBgColor;
  secondaryButtonTextColor = __theme.secondaryButtonTextColor;
  if (typeof ctaColor !== 'undefined') ctaColor = __theme.accentColor;
  if (typeof goldAccent !== 'undefined') goldAccent = __theme.accentColor;
  const __sectionId = resolveSectionId(sectionId, 'gallery');


  const { items: frames, addCard, removeCard } = useCanvasCardList({
    propKey: 'frames',
    resolvedProps: props,
    legacyBuilder: resolveLegacyFrames,
    defaultItems: DEFAULT_FRAMES,
    newItemTemplate: NEW_FRAME_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-6xl">
        {heading && (
          <ScrollReveal
            as="h2"
            direction="up"
            className="mb-8 text-balance text-center font-serif text-2xl font-bold sm:mb-12 sm:text-4xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
        )}

        {frames.length > 0 && (
          <StaggerContainer stagger={0.13} className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 md:grid-cols-3">
            {frames.map((frame, i) => (
              <StaggerItem
                as="figure"
                key={i}
                className="group relative m-0 flex flex-col items-center text-center"
              >
                <CanvasCardDeleteButton
                  title={`Xoá khung "${frame.cap || i + 1}"`}
                  className="top-3 right-3"
                  onClick={() => removeCard(i)}
                />
                <HoverLiftCard
                  className="relative h-72 w-full overflow-hidden rounded-t-full rounded-b-2xl border-4 shadow-lg sm:h-96"
                  style={{ borderColor: __theme.isDarkBg ? cardBorderColor : '#ffffff' }}
                >
                  {frame.url && (
                    <ImageMaskReveal
                      src={frame.url}
                      alt={frame.cap}
                      direction="up"
                      delay={i * 0.1}
                      hoverZoom
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  )}
                  {frame.cap && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent px-4 py-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="agy-caption-slide block text-xs font-semibold text-white">
                        {frame.cap}
                      </span>
                    </div>
                  )}
                </HoverLiftCard>
                {frame.cap && (
                  <figcaption
                    className="mt-3.5 text-sm font-semibold opacity-85 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    style={{ color: subtitleColor }}
                  >
                    {frame.cap}
                  </figcaption>
                )}
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ khung vòm"
          isEmpty={frames.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
