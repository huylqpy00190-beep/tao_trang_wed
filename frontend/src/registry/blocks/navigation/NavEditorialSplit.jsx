import React, { useState } from 'react';
import { SlidersHorizontal, Clock, PhoneCall, CalendarCheck2 } from 'lucide-react';
import {
  resolveBlockColors,
  resolveSectionId,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';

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

  const borderTone = theme.isDarkBg ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';

  return (
    <header
      id={resolvedSectionId || undefined}
      className="sticky z-30 w-full border-b transition-colors"
      style={{
        top: 'var(--site-sticky-top, 0px)',
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        borderColor: borderTone,
      }}
    >
      {/* Hàng Masthead gọn: Thương hiệu + Ca phục vụ trực quan + Nút Giữ bàn */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-3.5 py-3 sm:gap-4 sm:px-6">
        <a href="/" className="flex min-w-0 flex-1 items-center gap-2.5 no-underline sm:gap-3 lg:flex-initial">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-black sm:h-9 sm:w-9"
            style={{
              borderColor: theme.accentColor,
              color: theme.accentColor,
            }}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div
              className="break-words font-serif text-[15px] font-bold leading-tight tracking-wide [text-wrap:balance] sm:text-lg"
              style={{ color: theme.titleColor }}
            >
              {brandName}
            </div>
            {effectiveTagline && (
              <div
                className="mt-0.5 hidden text-[10px] font-semibold uppercase leading-snug tracking-[0.22em] sm:block"
                style={{ color: theme.accentColor }}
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
            <a
              href={ctaHref}
              onClick={handleAnchorClick}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider no-underline transition-transform hover:scale-[1.02] sm:whitespace-nowrap sm:px-3.5 sm:py-2 sm:text-xs"
              style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
            >
              <CalendarCheck2 className="h-3.5 w-3.5 shrink-0" />
              <span className="max-w-[110px] leading-tight [text-wrap:balance] sm:max-w-none">{ctaLabel}</span>
            </a>
          )}
        </div>
      </div>

      {/* Thanh Segmented Index Tabs chia ô đánh số 01 -> 06 */}
      <div className="border-t" style={{ borderColor: borderTone }}>
        <nav
          aria-label="Thanh chỉ mục đánh số"
          className="no-scrollbar mx-auto flex max-w-7xl overflow-x-auto px-2 sm:px-6"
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
                className="group relative flex flex-1 items-center justify-center gap-2 border-r px-3.5 py-2.5 text-xs font-bold whitespace-nowrap no-underline transition-colors first:border-l"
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
                  className="font-mono text-[10px] font-black"
                  style={{ color: theme.accentColor }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ backgroundColor: theme.accentColor }}
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
