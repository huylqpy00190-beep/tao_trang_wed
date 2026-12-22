import React from 'react';
import { PhoneCall, Sparkles } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';
import { ScrollReveal, ShineButton } from '../../../components/motion/index.js';


export const BookingVipBannerConfig = {
  type: 'BookingVipBanner',
  category: '09_booking',
  variantCode: '03 · Hotline VIP',
  iconName: 'PhoneForwarded',
  label: '03 · Dải Đặt Bàn Nhanh & Ưu Đãi Khung Giờ Vàng',
  isContainer: false,
  defaultProps: {
    sectionId: 'booking',
    promoTag: 'ƯU ĐÃI ĐẶT BÀN TRƯỚC · GIẢM 15% TỔNG HÓA ĐƠN TRƯA',
    heading: 'Cần Bàn Gấp Tối Nay Hoặc Đặt Phòng Tiệc VIP?',
    subtext: 'Gọi trực tiếp lễ tân {{business.name}} để được giữ vị trí đẹp nhất trong 30 giây.',
    phoneText: '{{business.phone}}',
    backgroundColor: '#1e293b',
    accentColor: '#f59e0b',
    textColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'promoTag', label: 'Dòng ưu đãi nổi bật', type: 'text' },
    { key: 'heading', label: 'Tiêu đề kêu gọi đặt bàn', type: 'text' },
    { key: 'subtext', label: 'Mô tả hỗ trợ nhanh', type: 'text' },
    { key: 'phoneText', label: 'Số Hotline hiển thị', type: 'text' },
    { key: 'accentColor', label: 'Màu nút gọi', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function BookingVipBanner({
    promoTag = '',
    heading = '',
    subtext = '',
    phoneText = '{{business.phone}}',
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
    { accentColor: '#f59e0b', backgroundColor: '#1e293b', textColor: '#ffffff' }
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
  const __sectionId = resolveSectionId(sectionId, 'booking');

  const cleanPhone = String(phoneText || '').replace(/[^\d+]/g, '');
  const callHref = cleanPhone && !String(phoneText).includes('{{') ? `tel:${cleanPhone}` : '#booking';

  return (
    <section id={__sectionId} className="w-full px-4 py-10 sm:px-6 sm:py-14" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div
        className="agy-featured-shimmer mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-3xl border p-6 text-center sm:gap-6 sm:p-8 lg:flex-row lg:text-left"
        style={{
          '--featured-glow': accentColor,
          backgroundColor: __theme.isDarkBg ? 'rgba(2, 6, 23, 0.58)' : 'rgba(255, 255, 255, 0.85)',
          borderColor: __theme.isDarkBg ? 'rgba(255, 255, 255, 0.15)' : cardBorderColor,
        }}
      >
        <ScrollReveal direction="left" className="space-y-2">
          {promoTag && (
            <span
              className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider sm:text-xs lg:justify-start"
              style={{ color: accentColor }}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>{promoTag}</span>
            </span>
          )}
          <h2 className="text-balance text-xl font-extrabold sm:text-3xl" style={{ color: titleColor }}>
            {heading}
          </h2>
          {subtext && (
            <p className="text-pretty text-xs opacity-80 sm:text-sm" style={{ color: subtitleColor }}>
              {subtext}
            </p>
          )}
        </ScrollReveal>

        <ScrollReveal direction="right" className="w-full shrink-0 sm:w-auto">
          <ShineButton
            href={callHref}
            onClick={callHref.startsWith('#') ? handleAnchorClick : undefined}
            periodic
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl px-6 py-3.5 text-sm font-black shadow-xl no-underline sm:w-auto sm:px-7 sm:py-4 sm:text-base"
          >
            <PhoneCall className="agy-icon-micro h-5 w-5 shrink-0" />
            <span>Gọi {phoneText}</span>
          </ShineButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
