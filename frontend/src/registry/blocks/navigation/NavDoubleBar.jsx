import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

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
  const hasLogo = Boolean(logoUrl && !logoUrl.includes('{{'));

  return (
    <header className="w-full shadow-sm">
      {/* Tầng 1: Thanh thông tin nhà hàng */}
      <div className="w-full px-6 py-2 text-xs text-slate-200" style={{ backgroundColor: topBarBg }}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" style={{ color: accentColor }} />
              <span>{openHours}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5" style={{ color: accentColor }} />
              <span>{addressText}</span>
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 font-semibold text-white">
            <Phone className="h-3.5 w-3.5" style={{ color: accentColor }} />
            <span>Hotline: {hotline}</span>
          </div>
        </div>
      </div>

      {/* Tầng 2: Điều hướng chính */}
      <div className="w-full border-b border-slate-200/80 px-6 py-4" style={{ backgroundColor }}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3 text-xl font-extrabold tracking-tight text-slate-900 no-underline">
            {hasLogo && <img src={logoUrl} alt={brandName} className="h-9 w-auto rounded object-contain" />}
            <span>{brandName}</span>
          </a>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-700">
            {menuItems.map((item, idx) => (
              <a
                key={`${item.label}-${idx}`}
                href={item.href || '#'}
                className="transition-colors hover:text-slate-950 no-underline text-slate-700"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] no-underline"
            style={{ backgroundColor: accentColor }}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
