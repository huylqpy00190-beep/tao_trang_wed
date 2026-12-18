import React, { useState } from 'react';
import { UtensilsCrossed, Menu, X } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';


export const NavFloatingPillConfig = {
  type: 'NavFloatingPill',
  category: '01_navigation',
  variantCode: '03 · Viên nổi',
  iconName: 'Sparkles',
  label: '03 · Điều Hướng Viên Nổi & Logo Giữa',
  isContainer: false,
  defaultProps: {
    brandName: '{{business.name}}',
    tagline: 'FINE DINING & BISTRO',
    leftMenu: [
      { label: 'Thực đơn', href: '#menu' },
      { label: 'Câu chuyện', href: '#about' },
    ],
    rightMenu: [
      { label: 'Không gian', href: '#gallery' },
      { label: 'Đánh giá', href: '#reviews' },
    ],
    ctaLabel: 'Đặt bàn VIP',
    ctaHref: '#booking',
    textColor: '#ffffff',
    wrapperBg: '#0f172a',
    pillBg: '#1e293b',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'brandName', label: 'Tên thương hiệu ở giữa', type: 'text' },
    { key: 'tagline', label: 'Dòng phụ thương hiệu', type: 'text' },
    { key: 'leftMenu', label: 'Menu bên trái', type: 'menuList' },
    { key: 'rightMenu', label: 'Menu bên phải', type: 'menuList' },
    { key: 'ctaLabel', label: 'Nhãn nút CTA', type: 'text' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'wrapperBg', label: 'Màu nền bao ngoài', type: 'color' },
    { key: 'pillBg', label: 'Màu nền viên thuốc nổi', type: 'color' },
    { key: 'accentColor', label: 'Màu vàng điểm nhấn', type: 'color' },
  
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function NavFloatingPill({
    brandName = '{{business.name}}',
    tagline = 'FINE DINING & BISTRO',
    leftMenu = [],
    rightMenu = [],
    ctaLabel = 'Đặt bàn VIP',
    ctaHref = '#booking',
    textColor,
    wrapperBg = '#0f172a',
    pillBg = '#1e293b',
    accentColor,
    sectionId,
    primaryColor,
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
      sectionId, primaryColor, accentColor,
      backgroundColor: backgroundColor || pillBg,
      bgColor, textColor,
      titleColor, subtitleColor, badgeBgColor, badgeTextColor,
      cardBgColor, cardBorderColor, cardTitleColor, cardTextColor, priceColor,
      featuredCardBgColor, featuredCardTitleColor, featuredCardTextColor, featuredPriceColor,
      buttonBgColor, buttonTextColor, secondaryButtonBgColor, secondaryButtonTextColor,
      ctaColor: typeof ctaColor !== 'undefined' ? ctaColor : undefined,
      goldAccent: typeof goldAccent !== 'undefined' ? goldAccent : undefined,
    },
    { accentColor: '#f59e0b', backgroundColor: pillBg || '#1e293b', textColor: '#ffffff' }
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
  const allMenuItems = [...leftMenu, ...rightMenu];

  return (
    <header id={__sectionId || undefined} className="w-full px-3 py-3 sm:px-4 sm:py-4" style={{ backgroundColor: wrapperBg }}>
      <div
        className="mx-auto max-w-6xl rounded-2xl border border-white/10 px-3.5 py-3 shadow-xl sm:px-5 lg:rounded-full lg:px-6"
        style={{ backgroundColor: pillBg, color: textColor }}
      >
        <div className="flex items-center justify-between gap-2.5 sm:gap-3">
          {/* Nhóm menu trái (Desktop lg+) */}
          <nav className="hidden items-center gap-5 text-xs font-semibold uppercase tracking-wider lg:flex xl:gap-6">
            {leftMenu.map((item, i) => (
              <a
                key={i}
                href={item.href || '#'}
                className="shrink-0 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100 no-underline"
                style={{ color: textColor }}
               onClick={handleAnchorClick}>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Logo thương hiệu */}
          <a
            href="/"
            className="flex min-w-0 flex-1 flex-col items-start no-underline lg:flex-initial lg:items-center lg:text-center"
            style={{ color: textColor }}
          >
            <div className="flex max-w-full items-center gap-1.5 text-base font-black leading-tight tracking-wide sm:text-lg">
              <UtensilsCrossed className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
              <span className="min-w-0 break-words [text-wrap:balance]">
                {brandName}
              </span>
            </div>
            {tagline && (
              <span
                className="mt-0.5 max-w-full break-words text-[8px] font-bold leading-snug tracking-[0.18em] sm:text-[9px] sm:tracking-[0.25em]"
                style={{ color: accentColor }}
              >
                {tagline}
              </span>
            )}
          </a>

          {/* Nhóm menu phải + CTA (Desktop lg+) & Hamburger (Mobile/Tablet < lg) */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-5">
            <nav className="hidden items-center gap-5 text-xs font-semibold uppercase tracking-wider lg:flex xl:gap-6">
              {rightMenu.map((item, i) => (
                <a
                  key={i}
                  href={item.href || '#'}
                  className="shrink-0 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100 no-underline"
                  style={{ color: textColor }}
                 onClick={handleAnchorClick}>
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={ctaHref}
              className="inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-[11px] font-bold shadow transition-transform hover:scale-105 no-underline sm:whitespace-nowrap sm:px-4 sm:py-2 sm:text-xs"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
             onClick={handleAnchorClick}>
              <span className="max-w-[110px] text-center leading-tight [text-wrap:balance] sm:max-w-none">{ctaLabel}</span>
            </a>

            <button
              type="button"
              aria-label="Mở menu điều hướng"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 cursor-pointer lg:hidden"
              style={{ color: textColor }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown */}
        {mobileOpen && (
          <nav className="mt-3 flex flex-col space-y-1 border-t border-white/10 pt-3 lg:hidden">
            {allMenuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href || '#'}
                onClick={(e) => { setMobileOpen(false); handleAnchorClick(e); }}
                className="rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider opacity-90 hover:bg-white/10 hover:opacity-100 no-underline"
                style={{ color: textColor }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
