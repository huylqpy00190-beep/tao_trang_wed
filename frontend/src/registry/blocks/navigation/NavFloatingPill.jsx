import React, { useState } from 'react';
import { UtensilsCrossed, Menu, X } from 'lucide-react';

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
      { label: 'Câu chuyện', href: '#story' },
    ],
    rightMenu: [
      { label: 'Không gian', href: '#gallery' },
      { label: 'Đánh giá', href: '#reviews' },
    ],
    ctaLabel: 'Đặt bàn VIP',
    ctaHref: '#booking',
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
    { key: 'wrapperBg', label: 'Màu nền bao ngoài', type: 'color' },
    { key: 'pillBg', label: 'Màu nền viên thuốc nổi', type: 'color' },
    { key: 'accentColor', label: 'Màu vàng điểm nhấn', type: 'color' },
  ],
};

export default function NavFloatingPill({
  brandName = '{{business.name}}',
  tagline = 'FINE DINING & BISTRO',
  leftMenu = [],
  rightMenu = [],
  ctaLabel = 'Đặt bàn VIP',
  ctaHref = '#booking',
  wrapperBg = '#0f172a',
  pillBg = '#1e293b',
  accentColor = '#f59e0b',
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const allMenuItems = [...leftMenu, ...rightMenu];

  return (
    <header className="w-full px-3.5 py-3.5 sm:px-4 sm:py-4" style={{ backgroundColor: wrapperBg }}>
      <div
        className="mx-auto max-w-6xl rounded-2xl border border-white/10 px-4 py-3 shadow-xl md:rounded-full md:px-6"
        style={{ backgroundColor: pillBg }}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Nhóm menu trái (Desktop) */}
          <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-wider text-slate-200 md:flex">
            {leftMenu.map((item, i) => (
              <a
                key={i}
                href={item.href || '#'}
                className="shrink-0 whitespace-nowrap text-slate-200 hover:text-white no-underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Logo thương hiệu */}
          <a
            href="/"
            className="flex min-w-0 flex-col items-start whitespace-nowrap no-underline md:items-center md:text-center"
          >
            <div className="flex max-w-full items-center gap-1.5 whitespace-nowrap text-base font-black tracking-wide text-white sm:text-lg">
              <UtensilsCrossed className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
              <span className="max-w-[180px] truncate whitespace-nowrap sm:max-w-none">
                {brandName}
              </span>
            </div>
            {tagline && (
              <span
                className="whitespace-nowrap text-[8px] font-bold tracking-[0.2em] sm:text-[9px] sm:tracking-[0.25em]"
                style={{ color: accentColor }}
              >
                {tagline}
              </span>
            )}
          </a>

          {/* Nhóm menu phải + CTA (Desktop) & Hamburger (Mobile) */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-5">
            <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-wider text-slate-200 md:flex">
              {rightMenu.map((item, i) => (
                <a
                  key={i}
                  href={item.href || '#'}
                  className="shrink-0 whitespace-nowrap text-slate-200 hover:text-white no-underline"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={ctaHref}
              className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-bold text-slate-950 shadow transition-transform hover:scale-105 no-underline sm:px-4 sm:py-2 sm:text-xs"
              style={{ backgroundColor: accentColor }}
            >
              {ctaLabel}
            </a>

            <button
              type="button"
              aria-label="Mở menu điều hướng"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 cursor-pointer md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <nav className="mt-3 flex flex-col space-y-1 border-t border-white/10 pt-3 md:hidden">
            {allMenuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href || '#'}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-200 hover:bg-white/10 hover:text-white no-underline"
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
