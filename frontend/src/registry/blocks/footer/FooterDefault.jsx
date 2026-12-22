import React from 'react';
import { ArrowUp } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';
import { StaggerContainer, StaggerItem } from '../../../components/motion/index.js';


export default function FooterDefault({
    copyright = '© 2026 {{business.name}}',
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
  }) {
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
    { backgroundColor: '#0f172a', textColor: '#cbd5e1' }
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
  const __sectionId = resolveSectionId(sectionId, 'footer');

  const scrollToTop = (e) => {
    const scroller = e?.currentTarget?.closest?.('[data-canvas-scroll]');
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id={__sectionId}
      className="w-full px-4 py-7 text-xs sm:px-6 sm:py-8 sm:text-sm"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor,
        color: textColor,
        '--footer-accent': accentColor,
      }}
    >
      <StaggerContainer
        stagger={0.08}
        threshold={0.01}
        rootMargin="0px"
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row"
      >
        <StaggerItem className="text-center sm:text-left">{copyright}</StaggerItem>
        <StaggerItem className="flex items-center gap-4">
          <a
            href="#menu"
            onClick={handleAnchorClick}
            style={{ color: textColor }}
            className="agy-footer-link text-xs opacity-75 no-underline"
          >
            Thực đơn
          </a>
          <a
            href="#booking"
            onClick={handleAnchorClick}
            style={{ color: textColor }}
            className="agy-footer-link text-xs opacity-75 no-underline"
          >
            Đặt bàn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Lên đầu trang"
            className="agy-social-lift inline-flex h-7 w-7 items-center justify-center rounded-full border cursor-pointer"
            style={{
              color: accentColor || textColor,
              borderColor: __theme.isDarkBg ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.15)',
              backgroundColor: __theme.isDarkBg ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.04)',
            }}
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </StaggerItem>
      </StaggerContainer>
    </footer>
  );
}
