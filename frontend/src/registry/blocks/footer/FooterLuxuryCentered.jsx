import React from 'react';
import { Crown, MapPin, Clock, Phone, ArrowRight } from 'lucide-react';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  ShineButton,
} from '../../../components/motion/index.js';

const FOOTER_LINKS = [
  { label: 'Câu chuyện', href: '#about' },
  { label: 'Thực đơn', href: '#menu' },
  { label: 'Điểm nhấn', href: '#highlights' },
  { label: 'Set Menu', href: '#pricing' },
  { label: 'Thư viện', href: '#gallery' },
  { label: 'Đặt bàn', href: '#booking' },
];

export const FooterLuxuryCenteredConfig = {
  type: 'FooterLuxuryCentered',
  category: '11_footer',
  variantCode: '04 · Luxury Đối xứng',
  iconName: 'Crown',
  label: '04 · Footer Luxury Đối Xứng & Khung Đặt Bàn',
  isContainer: false,
  defaultProps: {
    sectionId: 'footer',
    ctaEyebrow: 'TRẢI NGHIỆM ĐÊM TIỆC ĐÁNG NHỚ',
    ctaHeading: 'Sẵn Sàng Cho Bữa Tối Tinh Tế Tại {{business.name}}?',
    ctaButtonLabel: 'Đặt Bàn Ngay Hôm Nay',
    ctaButtonHref: '#booking',
    brandName: '{{business.name}}',
    brandTagline: 'FINE DINING · WINE CELLAR · PRIVATE ROOMS',
    address: '{{business.address}}',
    openHours: 'Trưa: 11:00 – 14:30 | Tối: 17:30 – 22:30',
    phone: '{{business.phone}}',
    email: '{{business.email}}',
    copyright: '© 2026 {{business.name}} — Tinh hoa ẩm thực đương đại. Bảo lưu mọi quyền.',
    backgroundColor: '#14110f',
    textColor: '#f5f5f4',
    accentColor: '#d97706',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'ctaEyebrow', label: 'Nhãn nhỏ băng rôn đầu Footer', type: 'text' },
    { key: 'ctaHeading', label: 'Câu mời đặt bàn đầu Footer', type: 'text' },
    { key: 'ctaButtonLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaButtonHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'brandName', label: 'Tên thương hiệu trung tâm', type: 'text' },
    { key: 'brandTagline', label: 'Dòng phụ thương hiệu', type: 'text' },
    { key: 'address', label: 'Địa chỉ nhà hàng', type: 'text' },
    { key: 'openHours', label: 'Khung giờ phục vụ', type: 'text' },
    { key: 'phone', label: 'Hotline lễ tân', type: 'text' },
    { key: 'email', label: 'Email liên hệ', type: 'text' },
    { key: 'copyright', label: 'Dòng bản quyền', type: 'text' },
    { key: 'accentColor', label: 'Màu vàng đồng điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền Footer', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Footer', type: 'color' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function FooterLuxuryCentered(props) {
  const {
    ctaEyebrow = '',
    ctaHeading = '',
    ctaButtonLabel = 'Đặt Bàn Ngay Hôm Nay',
    ctaButtonHref = '#booking',
    brandName = '{{business.name}}',
    brandTagline = '',
    address = '{{business.address}}',
    openHours = '',
    phone = '{{business.phone}}',
    email = '{{business.email}}',
    copyright = '© 2026 {{business.name}}',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d97706',
    backgroundColor: '#14110f',
    textColor: '#f5f5f4',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'footer');
  const borderCol = theme.isDarkBg ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)';

  return (
    <footer
      id={resolvedSectionId}
      className="w-full px-4 pt-14 pb-8 sm:px-6 sm:pt-20"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        '--footer-accent': theme.accentColor,
      }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Khung CTA Đặt bàn Sang trọng */}
        {ctaHeading && (
          <ScrollReveal
            direction="up"
            threshold={0.04}
            rootMargin="0px"
            className="agy-featured-shimmer mb-14 flex flex-col items-center justify-between gap-6 rounded-3xl border p-7 text-center sm:p-10 lg:flex-row lg:text-left"
            style={{
              borderColor: theme.accentColor,
              backgroundColor: theme.isDarkBg ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
              '--featured-glow': theme.accentColor,
            }}
          >
            <div className="max-w-xl">
              {ctaEyebrow && (
                <div
                  className="text-[11px] font-bold uppercase tracking-[0.22em]"
                  style={{ color: theme.accentColor }}
                >
                  {ctaEyebrow}
                </div>
              )}
              <h3 className="mt-2 font-serif text-xl font-bold sm:text-3xl" style={{ color: theme.titleColor }}>
                {ctaHeading}
              </h3>
            </div>

            {ctaButtonLabel && (
              <ShineButton
                href={ctaButtonHref}
                onClick={handleAnchorClick}
                periodic
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-wider shadow-lg no-underline sm:w-auto"
                style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
              >
                <span>{ctaButtonLabel}</span>
                <ArrowRight className="agy-arrow-slide h-4 w-4" />
              </ShineButton>
            )}
          </ScrollReveal>
        )}

        {/* Biểu tượng Thương hiệu Đối xứng ở Trung tâm */}
        <ScrollReveal direction="up" delay={0.06} threshold={0.04} rootMargin="0px" className="text-center">
          <div
            className="agy-social-lift mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border"
            style={{ borderColor: theme.accentColor }}
          >
            <Crown className="h-5 w-5" style={{ color: theme.accentColor }} />
          </div>
          <div className="font-serif text-2xl font-black uppercase tracking-wider sm:text-3xl" style={{ color: theme.titleColor }}>
            {brandName}
          </div>
          {brandTagline && (
            <div className="mt-1.5 break-words text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.28em]" style={{ color: theme.accentColor }}>
              {brandTagline}
            </div>
          )}
        </ScrollReveal>

        {/* 3 Cột Thông tin Cân xứng */}
        <StaggerContainer
          stagger={0.09}
          threshold={0.04}
          rootMargin="0px"
          className="mt-12 grid grid-cols-1 gap-8 border-y py-10 text-center md:grid-cols-3"
          style={{ borderColor: borderCol }}
        >
          <StaggerItem className="group space-y-2">
            <MapPin className="agy-social-lift mx-auto h-5 w-5" style={{ color: theme.accentColor }} />
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.titleColor }}>
              Địa chỉ
            </div>
            <p className="text-xs leading-relaxed" style={{ color: theme.subtitleColor }}>
              {address}
            </p>
          </StaggerItem>

          <StaggerItem className="group space-y-2">
            <Clock className="agy-social-lift mx-auto h-5 w-5" style={{ color: theme.accentColor }} />
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.titleColor }}>
              Giờ đón khách
            </div>
            <p className="text-xs leading-relaxed" style={{ color: theme.subtitleColor }}>
              {openHours}
            </p>
          </StaggerItem>

          <StaggerItem className="group min-w-0 space-y-2">
            <Phone className="agy-social-lift mx-auto h-5 w-5" style={{ color: theme.accentColor }} />
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.titleColor }}>
              Đặt bàn & Liên hệ
            </div>
            <p className="break-words text-xs leading-relaxed" style={{ color: theme.subtitleColor }}>
              {phone}
              {email && !email.includes('{{') ? ` · ${email}` : ''}
            </p>
          </StaggerItem>
        </StaggerContainer>

        {/* Liên kết Điều hướng ngang & Bản quyền */}
        <ScrollReveal
          direction="up"
          threshold={0.01}
          rootMargin="0px"
          className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row"
        >
          <nav className="flex flex-wrap items-center justify-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleAnchorClick}
                className="agy-footer-link text-xs font-semibold uppercase tracking-wider opacity-75 no-underline"
                style={{ color: theme.textColor }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-center text-xs opacity-65" style={{ color: theme.subtitleColor }}>
            {copyright}
          </p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
