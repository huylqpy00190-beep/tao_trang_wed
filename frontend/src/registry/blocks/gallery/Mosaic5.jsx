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
} from '../../../components/motion/index.js';


const FALLBACK_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    caption: 'Bít tết sườn nướng than hoa',
  },
  {
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    caption: 'Quầy Bar & Rượu vang tuyển chọn',
  },
  {
    url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    caption: 'Cocktail thủ công đặc biệt',
  },
  {
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    caption: 'Món Âu chuẩn vị bếp trưởng',
  },
  {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    caption: 'Không gian tiệc tối lãng mạn',
  },
];

const NEW_MOSAIC_IMAGE = {
  url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  caption: 'Góc không gian mới',
};

export default function Mosaic5(props) {
  let {
    heading = 'Bộ sưu tập nổi bật',
    subheading = '',
    gap = 16,
    borderRadius = 16,
    rowHeight = 210,
    backgroundColor,
    sectionId,
    primaryColor,
    accentColor,
    bgColor,
    textColor,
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
    { backgroundColor: '#ffffff' }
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


  const { items: rawList, addCard, removeCard } = useCanvasCardList({
    propKey: 'images',
    resolvedProps: props,
    defaultItems: FALLBACK_IMAGES,
    newItemTemplate: NEW_MOSAIC_IMAGE,
  });

  const normalizedImages = rawList.map((raw, idx) =>
    typeof raw === 'string' ? { url: raw, caption: `Ảnh #${idx + 1}` } : raw || FALLBACK_IMAGES[0]
  );

  const numericGap = Number(gap) ?? 16;
  const numericRadius = Number(borderRadius) ?? 16;
  const numericRowHeight = Number(rowHeight) || 210;

  const isDarkBg = __theme.isDarkBg;
  const effectiveTextColor = __theme.titleColor;

  const count = normalizedImages.length;
  const gridColsClass =
    count === 1
      ? 'grid-cols-1'
      : count === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : count === 3
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          : count === 4
            ? 'grid-cols-1 sm:grid-cols-2'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-14" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-7xl">
        {(heading || subheading) && (
          <ScrollReveal direction="up" className="mb-8 max-w-2xl">
            {heading && (
              <h2
                className="text-balance text-2xl font-bold tracking-tight sm:text-3xl"
                style={{ color: titleColor }}
              >
                {heading}
              </h2>
            )}
            {subheading && (
              <p className="mt-2 text-pretty text-sm opacity-75 sm:text-base" style={{ color: subtitleColor }}>
                {subheading}
              </p>
            )}
          </ScrollReveal>
        )}

        {count > 0 && (
          <StaggerContainer
            stagger={0.09}
            className={`grid ${gridColsClass}`}
            style={{
              gap: `${numericGap}px`,
              gridAutoRows: `${numericRowHeight}px`,
            }}
          >
            {normalizedImages.map((item, idx) => {
              const isHeroTile = idx === 0 && count >= 5;
              const isThreeLead = idx === 0 && count === 3;

              return (
                <StaggerItem
                  as="figure"
                  key={`${item.url}-${idx}`}
                  className={`group relative m-0 overflow-hidden bg-slate-200 shadow-sm transition-shadow duration-500 hover:shadow-xl ${
                    isHeroTile
                      ? 'sm:col-span-2 sm:row-span-2 lg:col-span-2 lg:row-span-2'
                      : isThreeLead
                        ? 'sm:col-span-2 lg:col-span-1'
                        : 'col-span-1 row-span-1'
                  }`}
                  style={{ borderRadius: `${numericRadius}px` }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá ảnh #${idx + 1}`}
                    onClick={() => removeCard(idx)}
                  />
                  {item.url && (
                    <ImageMaskReveal
                      src={item.url}
                      alt={item.caption || `Mosaic ${idx + 1}`}
                      direction={isHeroTile ? 'center' : 'up'}
                      delay={idx * 0.06}
                      hoverZoom
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  )}
                  {item.caption && (
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent px-4 py-3.5 text-xs font-medium text-white sm:text-sm">
                      <span className="agy-caption-slide block">{item.caption}</span>
                    </figcaption>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          dark={isDarkBg}
          label="Thêm thẻ ảnh"
          isEmpty={count === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
