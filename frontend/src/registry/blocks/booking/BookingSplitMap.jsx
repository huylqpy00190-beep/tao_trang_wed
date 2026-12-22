import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import MapEmbed from '../../../shared/MapEmbed.jsx';
import { ScrollReveal, HoverLiftCard } from '../../../components/motion/index.js';


export const BookingSplitMapConfig = {
  type: 'BookingSplitMap',
  category: '09_booking',
  variantCode: '02 · Giờ & Bản đồ',
  iconName: 'MapPin',
  label: '02 · Lịch Mở Cửa Chi Tiết & Bản Đồ Đường Đi',
  isContainer: false,
  defaultProps: {
    sectionId: 'booking',
    heading: 'Ghé Thăm {{business.name}}',
    address: '{{business.address}}',
    phone: '{{business.phone}}',
    email: '{{business.email}}',
    weekdayHours: 'Thứ 2 – Thứ 6: 10:30 – 14:00 & 17:00 – 22:30',
    weekendHours: 'Thứ 7 – Chủ Nhật: 10:00 – 23:00 (Phục vụ xuyên suốt)',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=106.698%2C10.771%2C106.708%2C10.778&layer=mapnik',
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'address', label: 'Địa chỉ nhà hàng', type: 'text' },
    { key: 'phone', label: 'Số điện thoại', type: 'text' },
    { key: 'email', label: 'Email liên hệ', type: 'text' },
    { key: 'weekdayHours', label: 'Giờ mở cửa ngày thường', type: 'text' },
    { key: 'weekendHours', label: 'Giờ mở cửa cuối tuần', type: 'text' },
    { key: 'mapEmbedUrl', label: 'URL Bản đồ nhúng (Iframe)', type: 'text' },
    { key: 'accentColor', label: 'Màu biểu tượng', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
  ],
};

export default function BookingSplitMap({
    heading = 'Ghé Thăm {{business.name}}',
    address = '{{business.address}}',
    phone = '{{business.phone}}',
    email = '{{business.email}}',
    weekdayHours = '',
    weekendHours = '',
    mapEmbedUrl = '',
    accentColor,
    backgroundColor,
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
    { accentColor: '#d97706', backgroundColor: '#ffffff', textColor: '#0f172a' }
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

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <ScrollReveal direction="left" className="lg:col-span-5">
          <HoverLiftCard
            liftY={4}
            className="group flex h-full flex-col justify-center space-y-5 rounded-3xl border p-5 sm:p-8"
            style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
          >
            <h2 className="text-balance text-2xl font-extrabold" style={{ color: cardTitleColor }}>{heading}</h2>

            <div className="space-y-4 text-sm" style={{ color: cardTextColor }}>
              <div className="flex items-start gap-3">
                <MapPin className="agy-icon-micro mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
                <div>
                  <div className="font-bold">Địa chỉ</div>
                  <div className="text-pretty opacity-80">{address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="agy-icon-micro mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
                <div>
                  <div className="font-bold">Hotline đặt bàn</div>
                  <div className="opacity-80">{phone}</div>
                </div>
              </div>

              {email && (
                <div className="flex items-start gap-3">
                  <Mail className="agy-icon-micro mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
                  <div className="min-w-0">
                    <div className="font-bold">Email</div>
                    <div className="break-all opacity-80">{email}</div>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Clock className="agy-icon-micro mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
                <div>
                  <div className="font-bold">Khung giờ phục vụ</div>
                  <div className="text-xs leading-relaxed opacity-75">{weekdayHours}</div>
                  <div className="text-xs leading-relaxed opacity-75">{weekendHours}</div>
                </div>
              </div>
            </div>
          </HoverLiftCard>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          className="relative h-72 w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-md sm:h-96 lg:col-span-7 lg:h-auto lg:min-h-[380px]"
        >
          <MapEmbed
            src={mapEmbedUrl}
            title="Bản đồ nhà hàng"
            accentColor={accentColor}
            openUrl={
              address
                ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
                : undefined
            }
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
