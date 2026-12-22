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
  const isDenseMenu = allMenuItems.length >= 5;
  const { isEditMode, canReveal, canInteract } = useMotionMode();
  // Header dính + phản hồi theo hướng cuộn (kiểu Nav Pill của Kusinera) — chỉ ở Preview / Live Site
  const isLive = !isEditMode;
  const { scrolled, hidden } = useNavScrollState({ threshold: 18, hideAfter: 300, enabled: isLive });
  const navHidden = canReveal && hidden && !mobileOpen;

  React.useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      id={__sectionId || undefined}
      className={`w-full px-3 py-3 transition-colors duration-300 sm:px-4 sm:py-3.5 ${
        isLive ? 'sticky z-40 pointer-events-none' : 'relative'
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
        className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl border px-3.5 transition-[background-color,border-color,box-shadow,padding] duration-300 sm:px-5 ${
          isDenseMenu ? 'xl:rounded-full xl:px-6' : 'lg:rounded-full lg:px-6'
        } ${
          scrolled
            ? 'border-white/15 py-2.5 shadow-[0_20px_48px_-18px_rgba(0,0,0,0.72)] backdrop-blur-xl'
            : 'border-white/10 py-3 shadow-xl'
        }`}
        style={{ backgroundColor: scrolled ? withAlpha(pillBg, 0.84) : pillBg, color: textColor }}
      >
        <div
          className={`flex flex-nowrap items-center justify-between gap-2.5 sm:gap-3 ${
            isDenseMenu
              ? 'xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:items-center xl:gap-3 2xl:gap-4'
              : 'lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-4'
          }`}
        >
          {/* Nhóm menu trái (Desktop) */}
          <nav
            className={`hidden min-w-0 items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-wide 2xl:gap-4 2xl:text-xs 2xl:tracking-wider ${
              isDenseMenu ? 'xl:flex' : 'lg:flex'
            }`}
          >
            {leftMenu.map((item, i) => (
              <a
                key={i}
                href={item.href || '#'}
                className="motion-underline shrink-0 whitespace-nowrap opacity-85 transition-opacity duration-300 hover:opacity-100 no-underline"
                style={{ color: textColor, '--underline-color': accentColor }}
                onClick={handleAnchorClick}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Logo thương hiệu (luôn chính tâm trên Desktop, không bao giờ ngắt giữa từ trên Mobile) */}
          <a
            href="/"
            className={`group flex min-w-0 flex-1 flex-col items-start no-underline ${
              isDenseMenu
                ? 'xl:flex-initial xl:shrink-0 xl:items-center xl:px-2 xl:text-center'
                : 'lg:flex-initial lg:shrink-0 lg:items-center lg:px-2 lg:text-center'
            }`}
            style={{ color: textColor }}
          >
            <div className="flex max-w-full items-center gap-1.5 text-[15px] font-black leading-tight tracking-wide sm:text-lg">
              <UtensilsCrossed className="agy-icon-micro h-4 w-4 shrink-0" style={{ color: accentColor }} />
              <span className="truncate whitespace-nowrap">
                {brandName}
              </span>
            </div>
            {tagline && (
              <span
                className="mt-0.5 max-w-full truncate whitespace-nowrap text-[8px] font-bold leading-snug tracking-[0.16em] sm:text-[9px] sm:tracking-[0.2em]"
                style={{ color: accentColor }}
              >
                {tagline}
              </span>
            )}
          </a>

          {/* Nhóm menu phải + CTA (Desktop) & Hamburger (Mobile/Tablet) */}
          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-2.5 xl:gap-2.5 2xl:gap-4">
            <nav
              className={`hidden min-w-0 items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-wide 2xl:gap-4 2xl:text-xs 2xl:tracking-wider ${
                isDenseMenu ? 'xl:flex' : 'lg:flex'
              }`}
            >
              {rightMenu.map((item, i) => (
                <a
                  key={i}
                  href={item.href || '#'}
                  className="motion-underline shrink-0 whitespace-nowrap opacity-85 transition-opacity duration-300 hover:opacity-100 no-underline"
                  style={{ color: textColor, '--underline-color': accentColor }}
                  onClick={handleAnchorClick}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <Pressable
              href={ctaHref}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold shadow transition-shadow duration-300 hover:shadow-lg no-underline 2xl:px-4 2xl:py-2 2xl:text-xs"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
              onClick={handleAnchorClick}
            >
              <span>{ctaLabel}</span>
              <DualArrow icon={ArrowRight} className="hidden h-3.5 w-3.5 sm:inline-flex" />
            </Pressable>

            <button
              type="button"
              aria-label="Mở menu điều hướng"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 cursor-pointer ${
                isDenseMenu ? 'xl:hidden' : 'lg:hidden'
              }`}
              style={{ color: textColor }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu Panel */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              key="mobile-nav"
              className={`mt-3 flex flex-col divide-y divide-white/10 border-t border-white/15 pt-2 ${
                isDenseMenu ? 'xl:hidden' : 'lg:hidden'
              }`}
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
