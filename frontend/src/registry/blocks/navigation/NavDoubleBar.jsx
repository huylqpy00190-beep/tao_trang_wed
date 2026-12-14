import React, { useState } from 'react';
import { Phone, MapPin, Clock, Menu, X } from 'lucide-react';

export const NavDoubleBarConfig = {
  type: 'NavDoubleBar',
  category: '01_navigation',
  variantCode: '02 · 2 Tầng',
  iconName: 'PhoneCall',
  label: '02 · Điều Hướng 2 Tầng (Topbar + Menu)',
  isContainer: false,
  defaultProps: {
    openHours: 'Mở cửa: 10:00 – 22:30 (T2 – CN)',
    addressText: '{{business.address}}',
    hotline: '{{business.phone}}',
    brandName: '{{business.name}}',
    logoUrl: '{{business.logo_url}}',
    menuItems: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Thực đơn', href: '#menu' },
      { label: 'Set Tiệc', href: '#pricing' },
      { label: 'Không gian', href: '#gallery' },
      { label: 'Đặt bàn', href: '#booking' },
    ],
    ctaLabel: 'Đặt bàn ngay',
    ctaHref: '#booking',
    topBarBg: '#0f172a',
    backgroundColor: '#ffffff',
    accentColor: '#d97706',
  },
  inspectorSchema: [
    { key: 'brandName', label: 'Tên nhà hàng', type: 'text' },
    { key: 'logoUrl', label: 'Logo URL', type: 'image' },
    { key: 'openHours', label: 'Giờ mở cửa (Tầng trên)', type: 'text' },
    { key: 'addressText', label: 'Địa chỉ ngắn (Tầng trên)', type: 'text' },
    { key: 'hotline', label: 'Số Hotline', type: 'text' },
    { key: 'menuItems', label: 'Danh sách Menu', type: 'menuList' },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'topBarBg', label: 'Màu nền Tầng trên', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền Tầng chính', type: 'color' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
  ],
};

export default function NavDoubleBar({
  openHours = 'Mở cửa: 10:00 – 22:30',
  addressText = '{{business.address}}',
  hotline = '{{business.phone}}',
  brandName = '{{business.name}}',
  logoUrl = '',
  menuItems = [],
  ctaLabel = 'Đặt bàn ngay',
  ctaHref = '#booking',
  topBarBg = '#0f172a',
  backgroundColor = '#ffffff',
  accentColor = '#d97706',
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hasLogo = Boolean(logoUrl && !logoUrl.includes('{{'));

  return (
    <header className="w-full shadow-sm">
      {/* Tầng 1: Thanh thông tin nhà hàng (tự động thu gọn mượt trên Mobile, 1 dòng trên Desktop) */}
      <div
        className="w-full px-4 py-1.5 text-[11px] text-slate-200 sm:px-6 sm:py-2 sm:text-xs"
        style={{ backgroundColor: topBarBg }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-hidden sm:gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <span className="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap">
              <Clock className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" style={{ color: accentColor }} />
              <span className="truncate">{openHours}</span>
            </span>
            <span className="hidden min-w-0 items-center gap-1.5 text-slate-300 md:inline-flex">
              <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} />
              <span className="truncate whitespace-nowrap" title={addressText}>
                {addressText}
              </span>
            </span>
          </div>
          <div className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-white sm:gap-1.5">
            <Phone className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" style={{ color: accentColor }} />
            <span>{hotline}</span>
          </div>
        </div>
      </div>

      {/* Tầng 2: Điều hướng chính */}
      <div className="w-full border-b border-slate-200/80 px-4 py-3 sm:px-6 sm:py-4" style={{ backgroundColor }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <a
            href="/"
            className="flex min-w-0 items-center gap-2.5 whitespace-nowrap text-base font-extrabold tracking-tight text-slate-900 no-underline sm:gap-3 sm:text-xl"
          >
            {hasLogo && (
              <img
                src={logoUrl}
                alt={brandName}
                className="h-8 w-auto max-w-[100px] shrink-0 rounded object-contain sm:h-9 sm:max-w-[140px]"
              />
            )}
            <span className="truncate whitespace-nowrap">{brandName}</span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:flex">
            {menuItems.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href || '#'}
                className="shrink-0 whitespace-nowrap text-slate-700 transition-colors hover:text-slate-950 no-underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={ctaHref}
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] no-underline lg:inline-flex"
            style={{ backgroundColor: accentColor }}
          >
            {ctaLabel}
          </a>

          {/* Mobile / Tablet Hamburger Button */}
          <button
            type="button"
            aria-label="Mở menu điều hướng"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800 transition-colors hover:bg-slate-100 cursor-pointer lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile / Tablet Collapsible Menu */}
        {mobileOpen && (
          <div className="mt-3 border-t border-slate-200/80 pt-3 pb-1 lg:hidden">
            <nav className="flex flex-col space-y-1">
              {menuItems.map((item, idx) => (
                <a
                  key={`${item.label}-mobile-${idx}`}
                  href={item.href || '#'}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 no-underline"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {addressText && (
              <div className="mt-2 flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600 md:hidden">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accentColor }} />
                <span className="leading-snug">{addressText}</span>
              </div>
            )}

            <a
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm no-underline"
              style={{ backgroundColor: accentColor }}
            >
              {ctaLabel}
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
