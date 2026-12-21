import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, UtensilsCrossed, Menu, X } from 'lucide-react';
import {
  DualArrow,
  Pressable,
  useMotionMode,
  useNavScrollState,
  withAlpha,
  EASE_KUSINERA,
  SPRING_KUSINERA,
  SPRING_SNAPPY,
} from '../../../shared/motion/MotionPrimitives.jsx';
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
  const { isEditMode, canReveal, canInteract } = useMotionMode();
  // Header dính + phản hồi theo hướng cuộn (kiểu Nav Pill của Kusinera) — chỉ ở Preview / Live Site
  const isLive = !isEditMode;
  const { scrolled, hidden } = useNavScrollState({ threshold: 18, hideAfter: 300, enabled: isLive });
  const navHidden = canReveal && hidden && !mobileOpen;

  return (
    <header
      id={__sectionId || undefined}
      className={`w-full px-3 py-3 transition-colors duration-300 sm:px-4 sm:py-3.5 ${
        isLive ? 'sticky z-40 pointer-events-none' : ''
      }`}
      style={{
        backgroundColor: scrolled ? withAlpha(wrapperBg, 0) : wrapperBg,
        top: isLive ? 'var(--site-sticky-top, 0px)' : undefined,
      }}
    >
      <motion.div
        initial={canReveal ? { opacity: 0, y: -22 } : false}
        animate={
          canReveal
            ? {
                opacity: navHidden ? 0 : 1,
                y: navHidden ? -28 : 0,
                transition: navHidden || scrolled ? SPRING_SNAPPY : { ...SPRING_KUSINERA, delay: 0.42 },
              }
            : undefined
        }
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl border px-3.5 py-3 transition-[background-color,border-color,box-shadow] duration-300 sm:px-5 lg:rounded-full lg:px-6 ${
          scrolled
            ? 'border-white/15 shadow-[0_20px_48px_-18px_rgba(0,0,0,0.72)] backdrop-blur-xl'
            : 'border-white/10 shadow-xl'
        }`}
        style={{ backgroundColor: scrolled ? withAlpha(pillBg, 0.84) : pillBg, color: textColor }}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {/* Nhóm menu trái (Desktop lg+) */}
          <nav className="hidden items-center gap-5 text-xs font-semibold uppercase tracking-wider lg:flex xl:gap-6">
            {leftMenu.map((item, i) => (
              <a
                key={i}
                href={item.href || '#'}
                className="motion-underline shrink-0 whitespace-nowrap opacity-85 transition-opacity duration-300 hover:opacity-100 no-underline"
                style={{ color: textColor, '--underline-color': accentColor }}
               onClick={handleAnchorClick}>
                {item.label}
              </a>
            ))}
          </nav>

          {/* Logo thương hiệu */}
          <a
            href="/"
            className="flex min-w-0 flex-1 flex-col items-start no-underline lg:flex-initial lg:shrink-0 lg:items-center lg:text-center"
            style={{ color: textColor }}
          >
            <div className="flex max-w-full items-center gap-1.5 text-base font-black leading-tight tracking-wide sm:text-lg">
              <UtensilsCrossed className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
              <span className="min-w-0 break-words [text-wrap:balance] lg:whitespace-nowrap">
                {brandName}
              </span>
            </div>
            {tagline && (
              <span
                className="mt-0.5 max-w-full break-words text-[8px] font-bold leading-snug tracking-[0.18em] sm:text-[9px] sm:tracking-[0.25em] lg:whitespace-nowrap"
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
                  className="motion-underline shrink-0 whitespace-nowrap opacity-85 transition-opacity duration-300 hover:opacity-100 no-underline"
                  style={{ color: textColor, '--underline-color': accentColor }}
                 onClick={handleAnchorClick}>
                  {item.label}
                </a>
              ))}
            </nav>

            <Pressable
              href={ctaHref}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold shadow transition-shadow duration-300 hover:shadow-lg no-underline sm:whitespace-nowrap sm:px-4 sm:py-2 sm:text-xs"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
              onClick={handleAnchorClick}
            >
              <span className="max-w-[110px] text-center leading-tight [text-wrap:balance] sm:max-w-none">{ctaLabel}</span>
              <DualArrow icon={ArrowRight} className="hidden h-3.5 w-3.5 sm:inline-flex" />
            </Pressable>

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

        {/* Mobile / Tablet Menu Panel (phong cách ngăn kéo Kusinera với danh mục viền mảnh & mũi tên ↗) */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              key="mobile-nav"
              className="mt-3 flex flex-col divide-y divide-white/10 border-t border-white/15 pt-2 lg:hidden"
              initial={canInteract ? { opacity: 0, y: -10 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={canInteract ? { opacity: 0, y: -10 } : undefined}
              transition={{ duration: 0.28, ease: EASE_KUSINERA }}
            >
              {allMenuItems.map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href || '#'}
                  initial={canInteract ? { opacity: 0, x: -8 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.035, ease: EASE_KUSINERA }}
                  onClick={(e) => { setMobileOpen(false); handleAnchorClick(e); }}
                  className="group flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-wider opacity-90 transition-colors duration-200 hover:bg-white/10 hover:opacity-100 no-underline"
                  style={{ color: textColor }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: accentColor }}
                  />
                </motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
