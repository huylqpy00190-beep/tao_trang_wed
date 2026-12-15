import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';


export default function NavClassic({
    logoUrl,
    brandName,
    brandText,
    menuItems = [],
    ctaLabel,
    ctaText,
    ctaHref = '#',
    backgroundColor,
    textColor,
    accentColor,
    sticky = false,
    sectionId,
    primaryColor,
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
    { accentColor: '#2563eb', backgroundColor: '#ffffff', textColor: '#0f172a' }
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
  const __sectionId = resolveSectionId(sectionId, '');

  const [mobileOpen, setMobileOpen] = useState(false);

  const displayBrand = brandName ?? brandText ?? 'Brand';
  const displayCta = ctaLabel ?? ctaText ?? 'Liên hệ';
  const safeMenu =
    Array.isArray(menuItems) && menuItems.length > 0
      ? menuItems
      : [
          { label: 'Trang chủ', href: '#' },
          { label: 'Giới thiệu', href: '#about' },
          { label: 'Dịch vụ', href: '#services' },
        ];

  const hasValidLogo = Boolean(logoUrl && !logoUrl.includes('{{'));

  return (
    <header id={__sectionId || undefined}
      className={`w-full border-b border-slate-200/70 transition-colors ${sticky ? 'sticky top-0 z-30 backdrop-blur-md' : ''}`}
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
        {/* Logo & Brand Name */}
        <a
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-tight no-underline sm:gap-3 sm:text-lg"
          style={{ color: textColor }}
        >
          {hasValidLogo && (
            <img
              src={logoUrl}
              alt={displayBrand}
              className="h-8 w-auto max-w-[110px] shrink-0 rounded object-contain sm:h-9 sm:max-w-[140px]"
            />
          )}
          <span className="max-w-[180px] truncate whitespace-nowrap sm:max-w-none">
            {displayBrand}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {safeMenu.map((item, index) => (
            <a
              key={`${item.label}-${index}`}
              href={item.href || '#'}
              className="shrink-0 whitespace-nowrap opacity-80 transition-opacity hover:opacity-100 no-underline"
              style={{ color: textColor }}
             onClick={handleAnchorClick}>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        {displayCta && (
          <a
            href={ctaHref}
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-transform hover:scale-[1.02] no-underline md:inline-flex"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
           onClick={handleAnchorClick}>
            {displayCta}
          </a>
        )}

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label="Mở menu điều hướng"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300/60 p-1.5 transition-colors hover:bg-black/5 cursor-pointer md:hidden"
          style={{ color: textColor }}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Collapsible Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/60 px-4 pt-2 pb-4 md:hidden">
          <nav className="flex flex-col space-y-1">
            {safeMenu.map((item, index) => (
              <a
                key={`${item.label}-mobile-${index}`}
                href={item.href || '#'}
                onClick={(e) => { setMobileOpen(false); handleAnchorClick(e); }}
                className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 no-underline"
                style={{ color: textColor }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {displayCta && (
            <a
              href={ctaHref}
              onClick={(e) => { setMobileOpen(false); handleAnchorClick(e); }}
              className="mt-3 flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold shadow-sm no-underline"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            >
              {displayCta}
            </a>
          )}
        </div>
      )}
    </header>
  );
}
