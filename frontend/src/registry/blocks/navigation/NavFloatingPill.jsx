import React from 'react';
import { UtensilsCrossed } from 'lucide-react';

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
  return (
    <header className="w-full px-4 py-4" style={{ backgroundColor: wrapperBg }}>
      <div
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 px-6 py-3 shadow-xl"
        style={{ backgroundColor: pillBg }}
      >
        {/* Nhóm menu trái */}
        <nav className="flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-slate-200">
          {leftMenu.map((item, i) => (
            <a key={i} href={item.href || '#'} className="hover:text-white no-underline text-slate-200">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Logo thương hiệu chính giữa */}
        <a href="/" className="flex flex-col items-center text-center no-underline">
          <div className="flex items-center gap-1.5 text-lg font-black tracking-wide text-white">
            <UtensilsCrossed className="h-4 w-4" style={{ color: accentColor }} />
            <span>{brandName}</span>
          </div>
          {tagline && (
            <span className="text-[9px] font-bold tracking-[0.25em]" style={{ color: accentColor }}>
              {tagline}
            </span>
          )}
        </a>

        {/* Nhóm menu phải + CTA */}
        <div className="flex items-center gap-5">
          <nav className="hidden sm:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-slate-200">
            {rightMenu.map((item, i) => (
              <a key={i} href={item.href || '#'} className="hover:text-white no-underline text-slate-200">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={ctaHref}
            className="rounded-full px-4 py-2 text-xs font-bold text-slate-950 shadow transition-transform hover:scale-105 no-underline"
            style={{ backgroundColor: accentColor }}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
