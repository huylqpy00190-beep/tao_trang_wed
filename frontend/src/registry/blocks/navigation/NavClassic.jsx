import React from 'react';

export default function NavClassic({
  logoUrl,
  brandName,
  brandText,
  menuItems = [],
  ctaLabel,
  ctaText,
  ctaHref = '#',
  backgroundColor = '#ffffff',
  textColor = '#0f172a',
  accentColor = '#2563eb',
  sticky = false,
}) {
  const displayBrand = brandName ?? brandText ?? 'Brand';
  const displayCta = ctaLabel ?? ctaText ?? 'Liên hệ';
  const safeMenu = Array.isArray(menuItems) && menuItems.length > 0
    ? menuItems
    : [
        { label: 'Trang chủ', href: '#' },
        { label: 'Giới thiệu', href: '#about' },
        { label: 'Dịch vụ', href: '#services' },
      ];

  const hasValidLogo = Boolean(logoUrl && !logoUrl.includes('{{'));

  return (
    <header
      className={`w-full border-b border-slate-200/70 transition-colors ${sticky ? 'sticky top-0 z-30 backdrop-blur-md' : ''}`}
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        {/* Logo & Brand Name */}
        <a
          href="/"
          className="flex items-center gap-3 text-lg font-bold tracking-tight no-underline"
          style={{ color: textColor }}
        >
          {hasValidLogo && (
            <img
              src={logoUrl}
              alt={displayBrand}
              className="h-9 w-auto max-w-[140px] rounded object-contain"
            />
          )}
          <span>{displayBrand}</span>
        </a>

        {/* Navigation Links */}
        <nav className="flex flex-wrap items-center gap-6 text-sm font-medium">
          {safeMenu.map((item, index) => (
            <a
              key={`${item.label}-${index}`}
              href={item.href || '#'}
              className="opacity-80 transition-opacity hover:opacity-100 no-underline"
              style={{ color: textColor }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        {displayCta && (
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] no-underline"
            style={{ backgroundColor: accentColor }}
          >
            {displayCta}
          </a>
        )}
      </div>
    </header>
  );
}
