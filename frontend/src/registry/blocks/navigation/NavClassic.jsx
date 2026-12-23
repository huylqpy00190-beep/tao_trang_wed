import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  resolveBlockColors,
  resolveSectionId,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';
import {
  ShineButton,
  useBuilderMotionMode,
  useNavScrollState,
  withAlpha,
} from '../../../components/motion/index.js';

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
      sectionId,
      primaryColor,
      accentColor,
      backgroundColor,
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
  const { isEditMode } = useBuilderMotionMode();
  const isStickyLive = !isEditMode;
  const { scrolled } = useNavScrollState({ threshold: 20, enabled: !isEditMode });

  React.useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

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
    <header
      id={__sectionId || undefined}
      className={`w-full border-b transition-all duration-300 ${
        isStickyLive ? 'sticky z-30' : ''
      } ${scrolled ? 'shadow-lg backdrop-blur-xl' : 'border-slate-200/70'}`}
      style={{
        backgroundColor: scrolled ? withAlpha(backgroundColor, 0.88) : backgroundColor,
        color: textColor,
        borderColor: __theme.isDarkBg ? 'rgba(255,255,255,0.12)' : 'rgba(226,232,240,0.75)',
        ...(isStickyLive ? { top: 'var(--site-sticky-top, 0px)' } : {}),
      }}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[padding] duration-300 sm:px-6 ${
          scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-4'
        }`}
      >
        {/* Logo & Brand Name */}
        <a
          href="/"
          className="group flex min-w-0 items-center gap-2.5 text-base font-bold tracking-tight no-underline sm:gap-3 sm:text-lg"
          style={{ color: textColor }}
        >
          {hasValidLogo && (
            <img
              src={logoUrl}
              alt={displayBrand}
              className="h-8 w-auto max-w-[110px] shrink-0 rounded object-contain transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:max-w-[140px]"
            />
          )}
          <span className="leading-tight">
            {displayBrand}
          </span>
        </a>

        {/* Desktop Navigation Links (lg+ tinh chỉnh gọn gàng 1 dòng trên cả 1024px & 1280px) */}
        <nav className="hidden items-center gap-2.5 text-[13px] font-medium lg:flex xl:gap-5 xl:text-sm">
          {safeMenu.map((item, index) => (
            <a
              key={`${item.label}-${index}`}
              href={item.href || '#'}
              className="agy-nav-link shrink-0 whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 no-underline"
              style={{ color: textColor, '--underline-color': accentColor }}
              onClick={handleAnchorClick}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button with Sheen Sweep */}
        {displayCta && (
          <ShineButton
            href={ctaHref}
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold shadow-sm no-underline lg:inline-flex xl:px-4 xl:py-2.5 xl:text-sm"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            onClick={handleAnchorClick}
          >
            <span>{displayCta}</span>
          </ShineButton>
        )}

        {/* Mobile / Tablet Hamburger Button */}
        <button
          type="button"
          aria-label="Mở menu điều hướng"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-300/60 p-1.5 transition-all hover:bg-black/5 active:scale-95 cursor-pointer lg:hidden"
          style={{ color: textColor }}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Collapsible Drawer with Slide & Stagger */}
      {mobileOpen && (
        <div
          className="agy-drawer-slide border-t border-slate-200/60 px-4 pt-2 pb-4 sm:px-6 lg:hidden"
          style={{ backgroundColor }}
        >
          <nav className="flex flex-col space-y-1">
            {safeMenu.map((item, index) => (
              <a
                key={`${item.label}-mobile-${index}`}
                href={item.href || '#'}
                onClick={(e) => {
                  setMobileOpen(false);
                  handleAnchorClick(e);
                }}
                className="agy-drawer-item rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-black/5 no-underline"
                style={{
                  color: textColor,
                  '--item-delay': `${index * 0.02}s`,
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {displayCta && (
            <ShineButton
              href={ctaHref}
              onClick={(e) => {
                setMobileOpen(false);
                handleAnchorClick(e);
              }}
              className="agy-drawer-item mt-3 flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold shadow-sm no-underline"
              style={{
                backgroundColor: buttonBgColor,
                color: buttonTextColor,
                '--item-delay': `${safeMenu.length * 0.02}s`,
              }}
            >
              <span>{displayCta}</span>
            </ShineButton>
          )}
        </div>
      )}
    </header>
  );
}
