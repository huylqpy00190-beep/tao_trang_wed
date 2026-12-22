import React, { useState } from 'react';
import BrandLogo from '../../../shared/BrandLogo.jsx';
import {
  Compass,
  Phone,
  Menu,
  X,
  ArrowUpRight,
  MapPin,
  Clock,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import {
  resolveBlockColors,
  resolveSectionId,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';
import {
  ShineButton,
  useBuilderMotionMode,
  useNavScrollState,
  withAlpha,
} from '../../../components/motion/index.js';

export const NavGlassMinimalConfig = {
  type: 'NavGlassMinimal',
  category: '01_navigation',
  variantCode: '04 · Mega Ngăn Kéo',
  iconName: 'Compass',
  label: '04 · Điều Hướng Ngăn Kéo Mega & Món Đặc Sản',
  isContainer: false,
  defaultProps: {
    brandName: '{{business.name}}',
    logoUrl: '{{business.logo_url}}',
    drawerTriggerLabel: 'Khám phá',
    statusBadge: 'Đang đón khách · 10:30 – 22:30',
    hotline: '{{business.phone}}',
    address: '{{business.address}}',
    featuredDishTag: 'Món đinh trong tuần',
    featuredDishName: 'Tôm Hùm Nướng Bơ Thảo Mộc & Bào Ngư',
    featuredDishPrice: '890.000đ',
    featuredDishImage:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=700&q=80',
    menuItems: [
      { label: 'Câu chuyện thương hiệu', href: '#about' },
      { label: 'Thực đơn đặc sản', href: '#menu' },
      { label: 'Điểm nhấn ẩm thực', href: '#highlights' },
      { label: 'Bảng giá & Set tiệc', href: '#pricing' },
      { label: 'Không gian & Hầm vang', href: '#gallery' },
      { label: 'Đánh giá thực khách', href: '#reviews' },
    ],
    ctaLabel: 'Đặt bàn ngay',
    ctaHref: '#booking',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    accentColor: '#0f766e',
  },
  inspectorSchema: [
    { key: 'brandName', label: 'Tên thương hiệu', type: 'text' },
    { key: 'logoUrl', label: 'Logo thương hiệu', type: 'image' },
    { key: 'drawerTriggerLabel', label: 'Nhãn nút mở Ngăn kéo Mega', type: 'text' },
    { key: 'statusBadge', label: 'Nhãn trạng thái hoạt động', type: 'text' },
    { key: 'hotline', label: 'Hotline liên hệ nhanh', type: 'text' },
    { key: 'address', label: 'Địa chỉ hiển thị trong ngăn kéo', type: 'text' },
    { key: 'featuredDishTag', label: 'Nhãn món gợi ý trong Mega Menu', type: 'text' },
    { key: 'featuredDishName', label: 'Tên món gợi ý trong Mega Menu', type: 'text' },
    { key: 'featuredDishPrice', label: 'Giá món gợi ý', type: 'text' },
    { key: 'featuredDishImage', label: 'Ảnh món gợi ý trong Mega Menu', type: 'image' },
    { key: 'menuItems', label: 'Danh sách liên kết điều hướng', type: 'menuList' },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền thanh điều hướng', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'badgeBgColor', label: 'Nền nhãn trạng thái', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn trạng thái', type: 'color', group: 'header' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function NavGlassMinimal(props) {
  const {
    brandName = '{{business.name}}',
    logoUrl = '',
    drawerTriggerLabel = 'Khám phá',
    statusBadge = 'Đang đón khách · 10:30 – 22:30',
    hotline = '{{business.phone}}',
    address = '{{business.address}}',
    featuredDishTag = 'Món đinh trong tuần',
    featuredDishName = 'Tôm Hùm Nướng Bơ Thảo Mộc & Bào Ngư',
    featuredDishPrice = '890.000đ',
    featuredDishImage = '',
    menuItems = [],
    ctaLabel = 'Đặt bàn ngay',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#0f766e',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, '');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isEditMode } = useBuilderMotionMode();
  const { scrolled } = useNavScrollState({ threshold: 20, enabled: !isEditMode });
  // 'square' | 'wide' | 'monogram' | 'loading'
  const [logoVariant, setLogoVariant] = useState('loading');

  React.useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <header
      id={resolvedSectionId || undefined}
      className={`${!isEditMode ? 'sticky z-30' : 'relative'} w-full border-b transition-all duration-300 ${
        scrolled ? 'shadow-lg backdrop-blur-xl' : 'backdrop-blur-md'
      }`}
      style={{
        top: !isEditMode ? 'var(--site-sticky-top, 0px)' : undefined,
        backgroundColor: scrolled ? withAlpha(theme.backgroundColor, 0.88) : theme.backgroundColor,
        color: theme.textColor,
        borderColor: theme.isDarkBg ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.09)',
      }}
    >
      {/* Thanh Header thích ứng 3 thiết bị:
          - Mobile (< md): [Nút Menu gọn] — [Thương hiệu linh hoạt] — [CTA Đặt bàn]
          - Tablet (md..lg): [Nút Ngăn kéo] — [Thương hiệu căn giữa đầy đủ] — [Nút gọi gọn + CTA]
          - Desktop (lg+): 3 cột đối xứng [Ngăn kéo + Status] — [Logo & Thương hiệu chính tâm] — [Hotline + CTA] */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-3.5 transition-[padding] duration-300 sm:px-6 md:grid md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-4 ${
          scrolled ? 'py-2.5 sm:py-2.5' : 'py-3 sm:py-3.5'
        }`}
      >
        {/* Cột trái: Nút mở Ngăn kéo Mega + Trạng thái mở cửa */}
        <div className="flex shrink-0 items-center gap-2.5 lg:min-w-0">
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-expanded={drawerOpen}
            aria-label={drawerTriggerLabel || 'Mở menu khám phá'}
            title={drawerTriggerLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full border text-xs font-bold transition-all hover:shadow-sm sm:h-auto sm:w-auto sm:px-3.5 sm:py-2 cursor-pointer"
            style={{
              borderColor: drawerOpen
                ? theme.accentColor
                : theme.isDarkBg
                  ? 'rgba(255,255,255,0.18)'
                  : '#cbd5e1',
              backgroundColor: drawerOpen
                ? theme.badgeBgColor
                : theme.isDarkBg
                  ? 'rgba(255,255,255,0.05)'
                  : '#f8fafc',
              color: drawerOpen ? theme.badgeTextColor : theme.titleColor,
            }}
          >
            {drawerOpen ? <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" /> : <Menu className="h-4 w-4 sm:h-3.5 sm:w-3.5" />}
            <span className="hidden whitespace-nowrap sm:inline">{drawerTriggerLabel}</span>
          </button>

          {statusBadge && (
            <span
              className="hidden min-w-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold 2xl:inline-flex"
              style={{
                backgroundColor: theme.isDarkBg ? 'rgba(255,255,255,0.07)' : '#f1f5f9',
                color: theme.subtitleColor,
              }}
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full animate-pulse"
                style={{ backgroundColor: theme.accentColor }}
              />
              <span className="truncate">{statusBadge}</span>
            </span>
          )}
        </div>

        {/* Cột giữa: Biểu trưng Thương hiệu luôn hiển thị rõ ràng trên cả Mobile, Tablet (768px) & Desktop */}
        <div className="flex min-w-0 flex-1 items-center justify-start md:justify-center">
          <a
            href="/"
            title={brandName}
            className="inline-flex max-w-full min-w-0 items-center gap-2 no-underline sm:gap-2.5"
            style={{ color: theme.titleColor }}
          >
            {logoUrl && !logoUrl.includes('{{') ? (
              <BrandLogo
                src={logoUrl}
                alt={brandName}
                accentColor={theme.accentColor}
                monogramTextColor={theme.buttonTextColor}
                onVariantChange={setLogoVariant}
                className={logoVariant === 'wide' ? 'hidden sm:block' : ''}
              />
            ) : (
              <span
                className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm sm:flex sm:h-9 sm:w-9"
                style={{ backgroundColor: theme.accentColor, color: theme.buttonTextColor }}
              >
                <Compass className="h-4 w-4" />
              </span>
            )}
            <span className="truncate whitespace-nowrap font-serif text-[15px] font-bold leading-tight tracking-wide sm:text-lg">
              {brandName}
            </span>
          </a>
        </div>

        {/* Cột phải: Hotline (Icon gọn trên Tablet/Laptop nhỏ, đầy đủ số trên Desktop lớn) + CTA */}
        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2.5">
          {hotline && (
            <>
              <a
                href={`tel:${String(hotline).replace(/\s+/g, '')}`}
                title={`Gọi ${hotline}`}
                aria-label={`Gọi ${hotline}`}
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border no-underline transition-opacity hover:opacity-90 sm:inline-flex xl:hidden"
                style={{
                  borderColor: theme.isDarkBg ? 'rgba(255,255,255,0.16)' : '#cbd5e1',
                  color: theme.titleColor,
                }}
              >
                <Phone className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
              </a>

              <a
                href={`tel:${String(hotline).replace(/\s+/g, '')}`}
                className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-bold no-underline transition-opacity hover:opacity-90 xl:inline-flex"
                style={{
                  borderColor: theme.isDarkBg ? 'rgba(255,255,255,0.16)' : '#cbd5e1',
                  color: theme.titleColor,
                }}
              >
                <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                <span>{hotline}</span>
              </a>
            </>
          )}

          {ctaLabel && (
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-[11px] font-bold shadow-sm no-underline sm:gap-1.5 sm:whitespace-nowrap sm:px-4 sm:text-xs"
              style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
            >
              {/* Mobile: nhãn dài tự xuống 2 dòng gọn gàng thay vì bị cắt "..." */}
              <span className="max-w-[112px] text-center leading-tight [text-wrap:balance] sm:max-w-none">{ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ShineButton>
          )}
        </div>
      </div>

      {/* Ngăn kéo Mega 3 Cột: Danh mục đánh số + Thẻ Món Đinh + Hộp Lễ Tân */}
      {drawerOpen && (
        <div
          className="agy-drawer-slide border-t shadow-2xl"
          style={{
            backgroundColor: theme.backgroundColor,
            borderColor: theme.isDarkBg ? 'rgba(255,255,255,0.12)' : '#e2e8f0',
          }}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
            {/* Cột 1: Sơ đồ mục lục đánh số */}
            <div className="lg:col-span-5">
              <div
                className="mb-3 text-[11px] font-bold uppercase tracking-widest"
                style={{ color: theme.subtitleColor }}
              >
                Chỉ mục khám phá nhanh
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {menuItems.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href || '#'}
                    onClick={(e) => {
                      setDrawerOpen(false);
                      handleAnchorClick(e);
                    }}
                    className="agy-drawer-item group flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold no-underline transition-all hover:-translate-y-0.5 hover:shadow-sm"
                    style={{
                      backgroundColor: theme.cardBgColor,
                      borderColor: theme.cardBorderColor,
                      color: theme.cardTitleColor,
                      '--item-delay': `${idx * 0.035}s`,
                    }}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="font-mono text-[11px] font-black"
                        style={{ color: theme.priceColor }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight
                      className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5"
                      style={{ color: theme.accentColor }}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Cột 2: Thẻ Món Đặc Sản Gợi Ý */}
            <div className="lg:col-span-4">
              <div
                className="mb-3 text-[11px] font-bold uppercase tracking-widest"
                style={{ color: theme.subtitleColor }}
              >
                Gợi ý từ Bếp trưởng
              </div>
              <a
                href="#menu"
                onClick={(e) => {
                  setDrawerOpen(false);
                  handleAnchorClick(e);
                }}
                className="agy-drawer-item group flex items-center gap-3.5 rounded-2xl border p-3 no-underline shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  backgroundColor: theme.cardBgColor,
                  borderColor: theme.cardBorderColor,
                  '--item-delay': '0.14s',
                }}
              >
                {featuredDishImage && (
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                    <img
                      src={featuredDishImage}
                      alt={featuredDishName}
                      className="agy-dish-img h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  {featuredDishTag && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                      style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                    >
                      <Sparkles className="h-2.5 w-2.5" />
                      {featuredDishTag}
                    </span>
                  )}
                  <div
                    className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {featuredDishName}
                  </div>
                  {featuredDishPrice && (
                    <div
                      className="mt-1 text-xs font-black"
                      style={{ color: theme.priceColor }}
                    >
                      {featuredDishPrice}
                    </div>
                  )}
                </div>
              </a>
            </div>

            {/* Cột 3: Bàn Lễ Tân & Chỉ đường */}
            <div className="lg:col-span-3">
              <div
                className="mb-3 text-[11px] font-bold uppercase tracking-widest"
                style={{ color: theme.subtitleColor }}
              >
                Bàn Lễ tân trực tuyến
              </div>
              <div
                className="space-y-2.5 rounded-2xl border p-4 text-xs"
                style={{
                  backgroundColor: theme.cardBgColor,
                  borderColor: theme.cardBorderColor,
                  color: theme.cardTextColor,
                }}
              >
                {statusBadge && (
                  <div className="flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: theme.accentColor }}
                    />
                    <span className="font-semibold" style={{ color: theme.cardTitleColor }}>
                      {statusBadge}
                    </span>
                  </div>
                )}
                {address && (
                  <div className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: theme.accentColor }}
                    />
                    <span>{address}</span>
                  </div>
                )}
                {hotline && (
                  <div className="flex items-center gap-2 pt-1">
                    <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                    <span className="font-bold" style={{ color: theme.priceColor }}>
                      {hotline}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
