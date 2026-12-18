import React from 'react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';


const ALIGNMENT_CLASSES = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

export default function HeroBanner({
    title = 'Tiêu đề Hero Banner',
    subtitle = '',
    backgroundImage = '',
    overlayOpacity = 55,
    ctaText,
    buttonLabel,
    ctaUrl = '#',
    ctaColor,
    textColor,
    align = 'center',
    paddingY = 112,
    paddingX = 32,
    sectionId,
    primaryColor,
    accentColor,
    backgroundColor,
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
  }) {
  const __theme = resolveBlockColors(
    {
      sectionId, primaryColor, accentColor, ctaColor, backgroundColor, bgColor, textColor,
      titleColor, subtitleColor, badgeBgColor, badgeTextColor,
      cardBgColor, cardBorderColor, cardTitleColor, cardTextColor, priceColor,
      featuredCardBgColor, featuredCardTitleColor, featuredCardTextColor, featuredPriceColor,
      buttonBgColor, buttonTextColor, secondaryButtonBgColor, secondaryButtonTextColor,
      goldAccent: typeof goldAccent !== 'undefined' ? goldAccent : undefined,
    },
    { accentColor: '#d97706', textColor: '#ffffff', backgroundColor: '#0f172a' }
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
  if (typeof goldAccent !== 'undefined') goldAccent = __theme.accentColor;
  const __sectionId = resolveSectionId(sectionId, 'hero');

  const displayCta = ctaText ?? buttonLabel ?? '';
  const alignClass = ALIGNMENT_CLASSES[align] || ALIGNMENT_CLASSES.center;
  const clampedOverlay = Math.min(95, Math.max(0, Number(overlayOpacity) || 0)) / 100;
  const responsivePy = `clamp(52px, 9vw, ${Number(paddingY) || 96}px)`;
  const responsivePx = `clamp(16px, 4vw, ${Number(paddingX) || 32}px)`;

  return (
    <section id={__sectionId}
      className="relative w-full overflow-hidden bg-slate-900 bg-cover bg-center bg-no-repeat"
      style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP, 
        backgroundImage: backgroundImage ? `url("${backgroundImage}")` : undefined,
        paddingTop: responsivePy,
        paddingBottom: responsivePy,
        paddingLeft: responsivePx,
        paddingRight: responsivePx,
      }}
    >
      {/* Lớp phủ tối giúp nổi bật chữ trên nền ảnh */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: `rgba(15, 23, 42, ${clampedOverlay})` }}
      />

      <div className={`relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-5 ${alignClass}`}>
        <h1
          className="w-full max-w-4xl break-words text-balance text-[1.75rem] font-extrabold leading-[1.22] tracking-tight sm:text-5xl sm:leading-tight"
          style={{ color: titleColor }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="w-full max-w-2xl break-words text-pretty text-sm leading-relaxed opacity-90 sm:text-lg"
            style={{ color: subtitleColor }}
          >
            {subtitle}
          </p>
        )}

        {displayCta && (
          <div className="w-full pt-1 sm:w-auto sm:pt-2">
            <a
              href={ctaUrl}
              onClick={(e) => handleAnchorClick(e, ctaUrl)}
              className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-7 py-3.5 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.03] no-underline sm:w-auto sm:text-base"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            >
              {displayCta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
