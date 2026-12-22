import React from 'react';
import { ArrowRight, Gift, Music, Wine, PartyPopper } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';
import {
  DualArrow,
  HoverLiftCard,
  ImageMaskReveal,
  ScrollReveal,
  ShineButton,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';


export const PricingPrivateEventConfig = {
  type: 'PricingPrivateEvent',
  category: '06_pricing',
  variantCode: '03 · Gói Tiệc',
  iconName: 'PartyPopper',
  label: '03 · Gói Tổ Chức Tiệc Sinh Nhật & Sự Kiện Riêng',
  isContainer: false,
  defaultProps: {
    sectionId: 'pricing',
    heading: 'Đặt Tiệc Kỷ Niệm, Sinh Nhật & Họp Mặt Doanh Nghiệp',
    description: 'Sở hữu phòng tiệc riêng sức chứa 10 – 80 khách tại {{business.name}} với kịch bản trang trí cá nhân hóa.',
    startingPrice: 'Từ 4.500.000đ / Bàn 10 Khách',
    ctaLabel: 'Liên hệ tư vấn tiệc: {{business.phone}}',
    eventImage: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề gói tiệc', type: 'text' },
    { key: 'description', label: 'Mô tả không gian tiệc', type: 'textarea' },
    { key: 'startingPrice', label: 'Mức giá khởi điểm', type: 'text' },
    { key: 'ctaLabel', label: 'Nhãn nút liên hệ đặt tiệc', type: 'text' },
    { key: 'eventImage', label: 'Ảnh không gian tiệc', type: 'image' },
    { key: 'accentColor', label: 'Màu vàng điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function PricingPrivateEvent({
    heading = '',
    description = '',
    startingPrice = 'Từ 4.500.000đ / Bàn 10 Khách',
    ctaLabel = 'Liên hệ tư vấn tiệc',
    eventImage = '',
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
    { accentColor: '#f59e0b', backgroundColor: '#0f172a', textColor: '#ffffff' }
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
  const __sectionId = resolveSectionId(sectionId, 'pricing');

  const perks = [
    { icon: PartyPopper, text: 'Miễn phí gói trang trí Backdrop & Hoa tươi bàn tiệc' },
    { icon: Wine, text: 'Tặng 01 chai vang nổ Sparkling khai tiệc cho đoàn từ 15 khách' },
    { icon: Music, text: 'Hệ thống âm thanh, màn chiếu & ánh sáng ấm cúng riêng tư' },
    { icon: Gift, text: 'Tặng bánh kem thủ công từ bếp bánh của nhà hàng' },
  ];

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <ScrollReveal direction="up" delay={0.06} className="mx-auto max-w-6xl">
        <HoverLiftCard
          lift={5}
          className="agy-featured-shimmer grid grid-cols-1 items-center gap-7 rounded-3xl border border-white/10 bg-white/5 p-5 sm:gap-10 sm:p-8 lg:grid-cols-2 lg:p-12"
          style={{ '--featured-glow': accentColor }}
        >
          <StaggerContainer stagger={0.08} className="space-y-4 sm:space-y-5">
            <StaggerItem className="text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
              PRIVATE DINING & EVENTS
            </StaggerItem>
            <StaggerItem as="h2" className="text-balance text-2xl font-extrabold leading-tight sm:text-4xl" style={{ color: titleColor }}>
              {heading}
            </StaggerItem>
            <StaggerItem as="p" className="text-pretty text-sm leading-relaxed opacity-80" style={{ color: subtitleColor }}>
              {description}
            </StaggerItem>

            <StaggerItem className="rounded-xl bg-white/10 px-4 py-3 text-base font-black sm:text-lg" style={{ color: priceColor }}>
              {startingPrice}
            </StaggerItem>

            <div className="space-y-2.5 pt-1">
              {perks.map(({ icon: Icon, text }, i) => (
                <StaggerItem key={i} className="group flex items-start gap-3 text-xs opacity-90 sm:items-center sm:text-sm" style={{ color: subtitleColor }}>
                  <Icon className="agy-icon-micro mt-0.5 h-4 w-4 shrink-0 sm:mt-0" style={{ color: accentColor }} />
                  <span>{text}</span>
                </StaggerItem>
              ))}
            </div>

            <StaggerItem className="pt-2 sm:pt-3">
              <ShineButton
                href="#booking"
                onClick={handleAnchorClick}
                periodic
                style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-bold shadow-lg transition-shadow duration-300 hover:shadow-2xl no-underline sm:w-auto sm:px-6"
              >
                <span>{ctaLabel}</span>
                <DualArrow icon={ArrowRight} className="h-4 w-4" />
              </ShineButton>
            </StaggerItem>
          </StaggerContainer>

          <ImageMaskReveal
            src={eventImage}
            alt={heading}
            direction="right"
            hoverZoom
            className="rounded-2xl shadow-2xl"
            imgClassName="h-56 w-full object-cover sm:h-[380px]"
          />
        </HoverLiftCard>
      </ScrollReveal>
    </section>
  );
}
