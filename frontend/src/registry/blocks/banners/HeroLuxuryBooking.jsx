import React from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';


export const HeroLuxuryBookingConfig = {
  type: 'HeroLuxuryBooking',
  category: '02_banners',
  variantCode: '03 · Fine Dining',
  iconName: 'Crown',
  label: '03 · Banner Luxury Kèm Thanh Đặt Bàn Nhanh',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    eyebrow: 'EST. 2018 · FINE DINING EXPERIENCE',
    title: 'Nghệ Thuật Ẩm Thực Tinh Hoa Tại {{business.name}}',
    subtitle: 'Thưởng thức thực đơn Tasting Menu 7 món được chế biến riêng bởi Bếp trưởng cùng bộ sưu tập hơn 120 nhãn rượu vang thượng hạng.',
    backgroundImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
    textColor: '#ffffff',
    goldAccent: '#f59e0b',
    quickCtaLabel: 'Kiểm tra bàn trống',
    paddingY: 112,
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Dòng chữ thương hiệu nhỏ', type: 'text' },
    { key: 'title', label: 'Tiêu đề Luxury', type: 'textarea' },
    { key: 'subtitle', label: 'Mô tả trải nghiệm', type: 'textarea' },
    { key: 'backgroundImage', label: 'Ảnh nền Fine Dining', type: 'image' },
    { key: 'quickCtaLabel', label: 'Nút thanh đặt bàn nhanh', type: 'text' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'goldAccent', label: 'Màu vàng ánh kim', type: 'color' },
    { key: 'paddingY', label: 'Khoảng đệm trên / dưới (Padding Y)', type: 'slider', min: 48, max: 220, step: 8, unit: 'px' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function HeroLuxuryBooking({
    eyebrow = 'FINE DINING EXPERIENCE',
    title = '',
    subtitle = '',
    backgroundImage = '',
    textColor,
    goldAccent,
    quickCtaLabel = 'Kiểm tra bàn trống',
    sectionId,
    primaryColor,
    accentColor,
    backgroundColor,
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
    paddingY = 112,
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
    { accentColor: '#f59e0b', textColor: '#ffffff', backgroundColor: '#0f172a' }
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
  const __sectionId = resolveSectionId(sectionId, 'hero');
  const responsivePy = `clamp(52px, 8vw, ${Number(paddingY) || 112}px)`;

  return (
    <section id={__sectionId}
      className="relative w-full overflow-hidden bg-slate-950 bg-cover bg-center px-4 sm:px-6"
      style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP, 
        backgroundImage: backgroundImage ? `url("${backgroundImage}")` : undefined,
        color: textColor,
        paddingTop: responsivePy,
        paddingBottom: responsivePy,
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950/95" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <span
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] sm:mb-4 sm:text-xs sm:tracking-[0.3em]"
          style={{ color: goldAccent }}
        >
          {eyebrow}
        </span>

        <h1
          className="w-full max-w-4xl break-words text-balance font-serif text-[1.7rem] font-bold leading-snug sm:text-5xl sm:leading-tight"
          style={{ color: titleColor }}
        >
          {title}
        </h1>

        <p
          className="mt-4 w-full max-w-2xl break-words text-pretty text-sm leading-relaxed opacity-85 sm:mt-5 sm:text-base"
          style={{ color: subtitleColor }}
        >
          {subtitle}
        </p>

        {/* Thanh đặt bàn nhanh ngay dưới chân Hero */}
        <div className="mt-8 grid w-full max-w-4xl grid-cols-1 gap-2.5 rounded-2xl border border-white/15 bg-slate-900/90 p-3.5 text-white backdrop-blur-md sm:mt-12 sm:grid-cols-2 sm:gap-3 sm:p-4 lg:grid-cols-4">
          <div className="flex items-center gap-2.5 rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-left">
            <Calendar className="h-4 w-4 shrink-0" style={{ color: goldAccent }} />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Ngày dùng bữa</div>
              <div className="text-xs font-semibold text-white">Tối nay, 19:30</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-left">
            <Users className="h-4 w-4 shrink-0" style={{ color: goldAccent }} />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Số lượng khách</div>
              <div className="text-xs font-semibold text-white">02 Người lớn</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-left">
            <Clock className="h-4 w-4 shrink-0" style={{ color: goldAccent }} />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Khu vực bàn</div>
              <div className="text-xs font-semibold text-white">Sảnh chính / Ban công</div>
            </div>
          </div>

          <a
            href="#booking"
            className="flex items-center justify-center rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02] no-underline"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
          >
            {quickCtaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
