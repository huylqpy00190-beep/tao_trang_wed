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

export default function PricingPrivateEvent(props) {
  let {
    eyebrow = 'PRIVATE DINING & EVENTS',
    heading = '',
    description = '',
    subtitle = '',
    startingPrice = 'Từ 4.500.000đ / Bàn 10 Khách',
    packages,
    ctaLabel = 'Liên hệ tư vấn tiệc',
    ctaHref = '#booking',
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
  } = props;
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
    { accentColor: '#f59e0b', backgroundColor: '#0f172a', textColor: '#ffffff', darkCardBgColor: '#1e293b' }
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
  priceColor = __theme.isDarkBg ? (__theme.featuredPriceColor || __theme.accentColor) : __theme.priceColor;
  featuredCardBgColor = __theme.featuredCardBgColor;
  featuredCardTitleColor = __theme.featuredCardTitleColor;
  featuredCardTextColor = __theme.featuredCardTextColor;
  featuredPriceColor = __theme.featuredPriceColor;
  buttonBgColor = __theme.buttonBgColor;
  buttonTextColor = __theme.buttonTextColor;
  secondaryButtonBgColor = __theme.secondaryButtonBgColor;
  secondaryButtonTextColor = __theme.secondaryButtonTextColor;
  const __sectionId = resolveSectionId(sectionId, 'pricing');

  const effectiveDesc = description || subtitle;
  const hasPackagesList = Array.isArray(packages) && packages.length > 0;
  const surfaceBg = __theme.isDarkBg ? 'rgba(255, 255, 255, 0.05)' : cardBgColor;
  const surfaceBorder = __theme.isDarkBg ? 'rgba(255, 255, 255, 0.12)' : cardBorderColor;

  if (hasPackagesList) {
    return (
      <section
        id={__sectionId}
        className="w-full px-4 py-12 sm:px-6 sm:py-16"
        style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP, backgroundColor, color: textColor }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            {eyebrow && (
              <ScrollReveal
                as="div"
                direction="up"
                className="mb-2 text-xs font-bold uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                {eyebrow}
              </ScrollReveal>
            )}
            <ScrollReveal
              as="h2"
              direction="up"
              delay={0.05}
              className="text-balance text-2xl font-extrabold sm:text-4xl"
              style={{ color: titleColor }}
            >
              {heading}
            </ScrollReveal>
            {effectiveDesc && (
              <ScrollReveal
                as="p"
                direction="up"
                delay={0.12}
                className="mt-2.5 text-pretty text-sm opacity-80 sm:text-base"
                style={{ color: subtitleColor }}
              >
                {effectiveDesc}
              </ScrollReveal>
            )}
          </div>

          <StaggerContainer
            stagger={0.1}
            className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {packages.map((pkg, idx) => {
              const isFeat = Boolean(pkg.featured);
              const pkgFeatures = Array.isArray(pkg.features)
                ? pkg.features
                : String(pkg.features || pkg.items || '')
                    .split('|')
                    .map((s) => s.trim())
                    .filter(Boolean);

              return (
                <StaggerItem key={idx} className="flex">
                  <HoverLiftCard
                    lift={6}
                    className={`relative flex w-full flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
                      isFeat ? 'agy-featured-shimmer shadow-2xl lg:-translate-y-1.5' : 'shadow-md'
                    }`}
                    style={{
                      backgroundColor: isFeat ? featuredCardBgColor : surfaceBg,
                      borderColor: isFeat ? accentColor : surfaceBorder,
                      '--featured-glow': accentColor,
                    }}
                  >
                    {pkg.badge && (
                      <span
                        className="mb-3 inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: isFeat ? badgeBgColor : `${accentColor}22`,
                          color: isFeat ? badgeTextColor : accentColor,
                        }}
                      >
                        {pkg.badge}
                      </span>
                    )}
                    <div>
                      <h3
                        className="text-lg font-extrabold"
                        style={{ color: isFeat ? featuredCardTitleColor : titleColor }}
                      >
                        {pkg.name}
                      </h3>
                      {pkg.capacity && (
                        <div className="mt-1 text-xs font-semibold opacity-75" style={{ color: subtitleColor }}>
                          {pkg.capacity}
                        </div>
                      )}
                      <div className="mt-4 whitespace-nowrap text-2xl font-black sm:text-3xl" style={{ color: priceColor }}>
                        {pkg.price}
                      </div>
                      {pkgFeatures.length > 0 && (
                        <ul className="mt-5 list-none space-y-2.5 p-0 text-xs sm:text-sm">
                          {pkgFeatures.map((feat, fIdx) => (
                            <li
                              key={fIdx}
                              className="flex items-start gap-2.5 leading-relaxed opacity-90"
                              style={{ color: isFeat ? featuredCardTextColor : subtitleColor }}
                            >
                              <Wine className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentColor }} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <ShineButton
                      href={ctaHref || '#booking'}
                      onClick={handleAnchorClick}
                      periodic={isFeat}
                      style={{
                        backgroundColor: isFeat ? buttonBgColor : 'transparent',
                        borderColor: isFeat ? buttonBgColor : accentColor,
                        color: isFeat ? buttonTextColor : titleColor,
                      }}
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-3 text-center text-xs font-bold no-underline sm:text-sm"
                    >
                      <span>{ctaLabel}</span>
                      <DualArrow icon={ArrowRight} className="h-4 w-4" />
                    </ShineButton>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    );
  }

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
          className="agy-featured-shimmer grid grid-cols-1 items-center gap-7 rounded-3xl border p-5 sm:gap-10 sm:p-8 lg:grid-cols-2 lg:p-12"
          style={{
            backgroundColor: surfaceBg,
            borderColor: surfaceBorder,
            '--featured-glow': accentColor,
          }}
        >
          <StaggerContainer stagger={0.08} className="space-y-4 sm:space-y-5">
            <StaggerItem className="text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
              {eyebrow}
            </StaggerItem>
            <StaggerItem as="h2" className="text-balance text-2xl font-extrabold leading-tight sm:text-4xl" style={{ color: titleColor }}>
              {heading}
            </StaggerItem>
            <StaggerItem as="p" className="text-pretty text-sm leading-relaxed opacity-85" style={{ color: subtitleColor }}>
              {effectiveDesc}
            </StaggerItem>

            <StaggerItem
              className="rounded-xl border px-4 py-3 text-base font-black sm:text-lg"
              style={{
                backgroundColor: __theme.isDarkBg ? 'rgba(255, 255, 255, 0.09)' : `${accentColor}14`,
                borderColor: `${accentColor}40`,
                color: priceColor,
              }}
            >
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
                href={ctaHref || '#booking'}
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
