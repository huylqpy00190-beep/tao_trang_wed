import React, { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Clock, PhoneCall, CalendarCheck2, Menu, X, ChevronRight } from 'lucide-react';
import {
  resolveBlockColors,
  resolveSectionId,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';
import {
  ShineButton,
  SPRING_SNAPPY,
  useBuilderMotionMode,
  useNavScrollState,
  withAlpha,
} from '../../../components/motion/index.js';

export const NavEditorialSplitConfig = {
  type: 'NavEditorialSplit',
  category: '01_navigation',
  variantCode: '05 · Thanh Tab Đánh Số',
  iconName: 'SlidersHorizontal',
  label: '05 · Điều Hướng Thanh Tab Chỉ Mục Đánh Số',
  isContainer: false,
  defaultProps: {
    brandName: '{{business.name}}',
    brandTagline: 'FINE SEAFOOD & ARTISAN GRILL',
    serviceShiftText: 'Ca Trưa 11:00–14:00 · Ca Tối 17:30–22:30',
    phone: '{{business.phone}}',
    menuItems: [
      { label: 'Giới thiệu', href: '#about' },
      { label: 'Thực đơn', href: '#menu' },
      { label: 'Điểm nhấn', href: '#highlights' },
      { label: 'Bảng giá', href: '#pricing' },
      { label: 'Không gian', href: '#gallery' },
      { label: 'Đặt bàn', href: '#booking' },
    ],
    ctaLabel: 'Giữ bàn VIP',
    ctaHref: '#booking',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'brandName', label: 'Tên nhà hàng', type: 'text' },
    { key: 'brandTagline', label: 'Khẩu hiệu thương hiệu', type: 'text' },
    { key: 'serviceShiftText', label: 'Khung giờ phục vụ theo ca', type: 'text' },
    { key: 'phone', label: 'Số điện thoại', type: 'text' },
    { key: 'menuItems', label: 'Danh sách ô Tab điều hướng', type: 'menuList' },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền Header', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu vàng / điểm nhấn', type: 'color' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function NavEditorialSplit(props) {
  const {
    brandName = '{{business.name}}',
    brandTagline,
    establishedText,
    serviceShiftText,
    addressSnippet,
    phone,
    hotline,
    menuItems = [],
    ctaLabel = 'Giữ bàn VIP',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const effectiveTagline = brandTagline || establishedText || 'FINE SEAFOOD & ARTISAN GRILL';
  const effectiveShift =
    serviceShiftText || addressSnippet || 'Ca Trưa 11:00–14:00 · Ca Tối 17:30–22:30';
  const effectivePhone = phone || hotline || '{{business.phone}}';

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
  });
  const resolvedSectionId = resolveSectionId(sectionId, '');
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const tabGroupId = useId();
  const { isEditMode, canHover } = useBuilderMotionMode();
  const { scrolled } = useNavScrollState({ threshold: 22, enabled: !isEditMode });

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const borderTone = theme.isDarkBg ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';

  return (
    <header
      id={resolvedSectionId || undefined}
      className={`${!isEditMode ? 'sticky z-30' : 'relative'} w-full border-b transition-all duration-300 ${
        scrolled ? 'shadow-xl backdrop-blur-xl' : ''
      }`}
      style={{
        top: !isEditMode ? 'var(--site-sticky-top, 0px)' : undefined,
        backgroundColor: scrolled ? withAlpha(theme.backgroundColor, 0.88) : theme.backgroundColor,
        color: theme.textColor,
        borderColor: borderTone,
      }}
    >
      {/* Hàng Masthead gọn: Thương hiệu + Ca phục vụ trực quan + Nút Giữ bàn */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-3.5 transition-[padding] duration-300 sm:gap-4 sm:px-6 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        <a href="/" className="group flex min-w-0 flex-1 items-center gap-2.5 no-underline sm:gap-3 lg:flex-initial">
          <span
            className="agy-icon-micro hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-black sm:flex sm:h-9 sm:w-9"
            style={{
              borderColor: theme.accentColor,
              color: theme.accentColor,
            }}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div
              className="font-serif text-[15px] font-bold leading-tight tracking-wide sm:text-lg"
              style={{ color: theme.titleColor }}
            >
              {brandName}
            </div>
            {effectiveTagline && (
              <div
                className="mt-0.5 hidden text-[10px] font-semibold uppercase leading-snug tracking-[0.18em] sm:block"
                style={{ color: theme.accentColor }}
                title={effectiveTagline}
              >
                {effectiveTagline}
              </div>
            )}
          </div>
        </a>

        {effectiveShift && (
          <div
            className="hidden items-center gap-2 rounded-lg border px-3 py-1.5 text-[11px] font-medium xl:inline-flex"
            style={{
              borderColor: borderTone,
              backgroundColor: theme.isDarkBg ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.03)',
              color: theme.subtitleColor,
            }}
          >
            <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
            <span className="whitespace-nowrap">{effectiveShift}</span>
          </div>
        )}

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {effectivePhone && (
            <>
              <a
                href={`tel:${String(effectivePhone).replace(/\s+/g, '')}`}
                title={`Gọi ${effectivePhone}`}
                aria-label={`Gọi ${effectivePhone}`}
                className="hidden h-8 w-8 items-center justify-center rounded-lg border no-underline sm:inline-flex md:hidden"
                style={{ borderColor: borderTone, color: theme.titleColor }}
              >
                <PhoneCall className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
              </a>

              <a
                href={`tel:${String(effectivePhone).replace(/\s+/g, '')}`}
                className="hidden items-center gap-1.5 whitespace-nowrap text-xs font-bold no-underline md:inline-flex"
                style={{ color: theme.titleColor }}
              >
                <PhoneCall className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                <span>{effectivePhone}</span>
              </a>
            </>
          )}

          {ctaLabel && (
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider no-underline sm:inline-flex sm:px-3.5 sm:py-2 sm:text-xs"
              style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
            >
              <CalendarCheck2 className="h-3.5 w-3.5 shrink-0" />
              <span>{ctaLabel}</span>
            </ShineButton>
          )}

          <button
            type="button"
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors md:hidden cursor-pointer"
            style={{ borderColor: borderTone, color: theme.titleColor }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (< md) — Hiển thị trọn vẹn toàn bộ danh mục đánh số không bị cắt mép phải */}
      {mobileOpen && (
        <div
          className="agy-drawer-slide border-t px-3.5 py-3 md:hidden"
          style={{ borderColor: borderTone, backgroundColor: theme.backgroundColor }}
        >
          <nav className="grid grid-cols-1 gap-1.5">
            {menuItems.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <a
                  key={idx}
                  href={item.href || '#'}
                  onClick={(e) => {
                    setActiveIdx(idx);
                    setMobileOpen(false);
                    handleAnchorClick(e);
                  }}
                  className="flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-bold no-underline transition-colors"
                  style={{
                    borderColor: isActive ? theme.accentColor : borderTone,
                    backgroundColor: isActive
                      ? theme.isDarkBg
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(15,23,42,0.05)'
                      : 'transparent',
                    color: theme.titleColor,
                  }}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-black" style={{ color: theme.accentColor }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-65" style={{ color: theme.accentColor }} />
                </a>
              );
            })}
          </nav>

          {ctaLabel && (
            <ShineButton
              href={ctaHref}
              onClick={(e) => {
                setMobileOpen(false);
                handleAnchorClick(e);
              }}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wider no-underline sm:hidden"
              style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
            >
              <CalendarCheck2 className="h-3.5 w-3.5 shrink-0" />
              <span>{ctaLabel}</span>
            </ShineButton>
          )}
        </div>
      )}

      {/* Thanh Segmented Index Tabs chia ô đánh số 01 -> 06 trên Tablet & Desktop (md+) */}
      <div className="hidden border-t md:block" style={{ borderColor: borderTone }}>
        <nav
          aria-label="Thanh chỉ mục đánh số"
          className="no-scrollbar mx-auto flex max-w-7xl overflow-x-auto px-2 lg:px-6"
        >
          {menuItems.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <a
                key={idx}
                href={item.href || '#'}
                onClick={(e) => {
                  setActiveIdx(idx);
                  handleAnchorClick(e);
                }}
                className="group relative flex flex-1 items-center justify-center gap-1.5 border-r px-2 py-2.5 text-[11px] font-bold whitespace-nowrap no-underline transition-colors first:border-l lg:gap-2 lg:px-3.5 lg:text-xs"
                style={{
                  borderColor: borderTone,
                  backgroundColor: isActive
                    ? theme.isDarkBg
                      ? 'rgba(255,255,255,0.07)'
                      : 'rgba(15,23,42,0.05)'
                    : 'transparent',
                  color: isActive ? theme.titleColor : theme.subtitleColor,
                }}
              >
                <span
                  className="font-mono text-[10px] font-black transition-transform duration-200 group-hover:scale-110"
                  style={{ color: theme.accentColor }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="agy-nav-link" style={{ '--underline-color': theme.accentColor }}>
                  {item.label}
                </span>
                {isActive &&
                  (canHover ? (
                    <motion.span
                      layoutId={`nav-editorial-bar-${tabGroupId}`}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-x-0 bottom-0 h-0.5"
                      style={{ backgroundColor: theme.accentColor }}
                    />
                  ) : (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5"
                      style={{ backgroundColor: theme.accentColor }}
                    />
                  ))}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
