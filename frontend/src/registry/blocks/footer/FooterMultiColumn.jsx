import React from 'react';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';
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
} from '../../../components/motion/index.js';


export const FooterMultiColumnConfig = {
  type: 'FooterMultiColumn',
  category: '11_footer',
  variantCode: '01 · Footer 4 Cột',
  iconName: 'LayoutPanelTop',
  label: '01 · Footer Nhà Hàng Đa Cột Chuyên Nghiệp',
  isContainer: false,
  defaultProps: {
    sectionId: 'footer',
    brandName: '{{business.name}}',
    aboutText: 'Điểm hẹn ẩm thực tinh tế cho những bữa tối lãng mạn, sum họp gia đình và tiếp đón đối tác quan trọng.',
    address: '{{business.address}}',
    phone: '{{business.phone}}',
    email: '{{business.email}}',
    openHours: '10:00 – 22:30 (Tất cả các ngày trong tuần)',
    copyright: '© 2026 {{business.name}}. Bảo lưu mọi quyền.',
    backgroundColor: '#0f172a',
    accentColor: '#f59e0b',
    textColor: '#e2e8f0',
  },
  inspectorSchema: [
    { key: 'brandName', label: 'Tên thương hiệu', type: 'text' },
    { key: 'aboutText', label: 'Đoạn giới thiệu ngắn', type: 'textarea' },
    { key: 'address', label: 'Địa chỉ', type: 'text' },
    { key: 'phone', label: 'Số điện thoại', type: 'text' },
    { key: 'email', label: 'Email', type: 'text' },
    { key: 'openHours', label: 'Giờ mở cửa', type: 'text' },
    { key: 'copyright', label: 'Dòng bản quyền', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền Footer', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Footer', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
  ],
};

export default function FooterMultiColumn({
    brandName = '{{business.name}}',
    aboutText = '',
    address = '{{business.address}}',
    phone = '{{business.phone}}',
    email = '{{business.email}}',
    openHours = '',
    copyright = '© 2026 {{business.name}}',
    backgroundColor,
    accentColor,
    textColor,
    sectionId,
    primaryColor,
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
      sectionId, primaryColor, accentColor, backgroundColor, bgColor, textColor,
      titleColor, subtitleColor, badgeBgColor, badgeTextColor,
      cardBgColor, cardBorderColor, cardTitleColor, cardTextColor, priceColor,
      featuredCardBgColor, featuredCardTitleColor, featuredCardTextColor, featuredPriceColor,
      buttonBgColor, buttonTextColor, secondaryButtonBgColor, secondaryButtonTextColor,
      ctaColor: typeof ctaColor !== 'undefined' ? ctaColor : undefined,
      goldAccent: typeof goldAccent !== 'undefined' ? goldAccent : undefined,
    },
    { accentColor: '#f59e0b', backgroundColor: '#0f172a', textColor: '#e2e8f0' }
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
  const __sectionId = resolveSectionId(sectionId, 'footer');

  return (
    <footer
      id={__sectionId}
      className="w-full px-4 pt-12 pb-8 sm:px-6 sm:pt-16"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor,
        color: textColor,
        '--footer-accent': accentColor,
      }}
    >
      <StaggerContainer
        stagger={0.08}
        threshold={0.04}
        rootMargin="0px"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-12 lg:grid-cols-4"
      >
        {/* Cột 1: Thương hiệu */}
        <StaggerItem className="space-y-3">
          <div className="text-xl font-black" style={{ color: titleColor }}>{brandName}</div>
          <p className="text-xs leading-relaxed opacity-75" style={{ color: subtitleColor }}>{aboutText}</p>
          <div className="flex items-center gap-2 pt-1">
            {phone && (
              <a
                href={`tel:${String(phone).replace(/\s+/g, '')}`}
                aria-label="Gọi đặt bàn"
                className="agy-social-lift inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 no-underline"
                style={{ color: accentColor }}
              >
                <Phone className="h-3.5 w-3.5" />
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                aria-label="Gửi Email"
                className="agy-social-lift inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 no-underline"
                style={{ color: accentColor }}
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href="#booking"
              onClick={handleAnchorClick}
              aria-label="Đặt bàn trực tuyến"
              className="agy-social-lift inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 no-underline"
              style={{ color: accentColor }}
            >
              <Globe className="h-3.5 w-3.5" />
            </a>
          </div>
        </StaggerItem>

        {/* Cột 2: Liên kết nhanh */}
        <StaggerItem className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: titleColor }}>Khám Phá</div>
          <ul className="space-y-2 p-0 text-xs list-none">
            <li>
              <a href="#menu" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-75 no-underline">
                Thực đơn đặc trưng
              </a>
            </li>
            <li>
              <a href="#pricing" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-75 no-underline">
                Set Menu & Đặt tiệc
              </a>
            </li>
            <li>
              <a href="#gallery" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-75 no-underline">
                Không gian nhà hàng
              </a>
            </li>
            <li>
              <a href="#booking" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-75 no-underline">
                Đặt bàn trực tuyến
              </a>
            </li>
          </ul>
        </StaggerItem>

        {/* Cột 3: Giờ mở cửa */}
        <StaggerItem className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: titleColor }}>Giờ Phục Vụ</div>
          <div className="flex items-start gap-2 text-xs opacity-75" style={{ color: textColor }}>
            <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentColor }} />
            <span>{openHours}</span>
          </div>
          <p className="text-[11px] opacity-60" style={{ color: subtitleColor }}>Nhận đặt tiệc riêng & sự kiện theo khung giờ yêu cầu.</p>
        </StaggerItem>

        {/* Cột 4: Thông tin liên hệ */}
        <StaggerItem className="min-w-0 space-y-2.5 text-xs">
          <div className="font-bold uppercase tracking-wider" style={{ color: titleColor }}>Liên Hệ</div>
          <div className="flex items-start gap-2 opacity-75" style={{ color: textColor }}>
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentColor }} />
            <span>{address}</span>
          </div>
          <div className="flex items-center gap-2 opacity-75" style={{ color: textColor }}>
            <Phone className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
            <span>{phone}</span>
          </div>
          {email && (
            <div className="flex items-center gap-2 opacity-75" style={{ color: textColor }}>
              <Mail className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
              <span className="min-w-0 break-all">{email}</span>
            </div>
          )}
        </StaggerItem>
      </StaggerContainer>

      <ScrollReveal
        direction="up"
        threshold={0.01}
        rootMargin="0px"
        className="mx-auto mt-6 max-w-7xl text-center text-xs opacity-60"
        style={{ color: textColor }}
      >
        {copyright}
      </ScrollReveal>
    </footer>
  );
}
