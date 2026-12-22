import React from 'react';
import { Star, Award, ArrowRight } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';


export const HeroSplitConfig = {
  type: 'HeroSplit',
  category: '02_banners',
  variantCode: '02 · Chia đôi',
  iconName: 'Columns2',
  label: '02 · Banner Chia Đôi 50/50 & Thẻ Đánh Giá',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    contentPosition: 'left',
    badgeText: 'ẨM THỰC ĐƯƠNG ĐẠI · MICHELIN SELECTED',
    title: 'Hương vị nguyên bản đánh thức mọi giác quan tại {{business.name}}',
    subtitle: 'Từ nguyên liệu tươi tuyển chọn mỗi sáng đến ngọn lửa than hoa rực hồng — trải nghiệm bữa tối đáng nhớ tại {{business.address}}.',
    primaryCta: 'Đặt bàn giữ chỗ',
    secondaryCta: 'Xem thực đơn mùa mới',
    featureImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    ratingScore: '4.9 / 5.0',
    ratingCaption: 'Hơn 2.400+ thực khách hài lòng',
    textColor: '#0f172a',
    backgroundColor: '#fffbeb',
    accentColor: '#d97706',
    paddingY: 72,
  },
  inspectorSchema: [
    {
      key: 'contentPosition',
      label: 'Bố cục Chữ & Hình (Đổi Trái / Phải)',
      type: 'select',
      options: [
        { value: 'left', label: 'Chữ Trái · Hình Phải' },
        { value: 'right', label: 'Hình Trái · Chữ Phải' },
      ],
    },
    { key: 'badgeText', label: 'Nhãn huy hiệu phía trên', type: 'text' },
    { key: 'title', label: 'Tiêu đề chính', type: 'textarea' },
    { key: 'subtitle', label: 'Mô tả chi tiết', type: 'textarea' },
    { key: 'primaryCta', label: 'Nút hành động chính', type: 'text' },
    { key: 'secondaryCta', label: 'Nút hành động phụ', type: 'text' },
    { key: 'featureImage', label: 'Ảnh món ăn chủ đạo', type: 'image' },
    { key: 'ratingScore', label: 'Điểm đánh giá nổi', type: 'text' },
    { key: 'ratingCaption', label: 'Chú thích đánh giá', type: 'text' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'paddingY', label: 'Khoảng đệm dọc', type: 'slider', min: 40, max: 140, step: 8, unit: 'px' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'secondaryButtonBgColor', label: 'Nền nút phụ', type: 'color', group: 'featuredButton' },
    { key: 'secondaryButtonTextColor', label: 'Chữ nút phụ', type: 'color', group: 'featuredButton' },
  ],
};

export default function HeroSplit({
    contentPosition = 'left',
    badgeText = 'ẨM THỰC ĐƯƠNG ĐẠI',
    title = '',
    subtitle = '',
    primaryCta = 'Đặt bàn giữ chỗ',
    secondaryCta = 'Xem thực đơn',
    featureImage = '',
    ratingScore = '4.9 / 5.0',
    ratingCaption = 'Hơn 2.400+ thực khách hài lòng',
    textColor,
    backgroundColor,
    accentColor,
    paddingY = 72,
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
    { accentColor: '#d97706', backgroundColor: '#fffbeb', textColor: '#0f172a' }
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

  const responsivePy = `clamp(36px, 6vw, ${Number(paddingY) || 72}px)`;

  return (
    <section id={__sectionId}
      className="w-full overflow-hidden px-4 sm:px-6"
      style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor, paddingTop: responsivePy, paddingBottom: responsivePy }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Cột nội dung */}
        <div
          className={`min-w-0 max-w-2xl space-y-4 sm:space-y-6 lg:col-span-7 ${
            contentPosition === 'right' ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {badgeText && (
            <div
              className="inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs"
              style={{ backgroundColor: badgeBgColor, color: badgeTextColor }}
            >
              <Award className="h-3.5 w-3.5 shrink-0" />
              <span className="leading-snug">{badgeText}</span>
            </div>
          )}

          <h1
            className="max-w-full break-words text-balance text-[1.65rem] font-black leading-[1.24] tracking-tight sm:text-4xl sm:leading-[1.18] xl:text-[2.85rem]"
            style={{ color: titleColor }}
          >
            {title}
          </h1>

          <p
            className="w-full max-w-xl break-words text-pretty text-sm leading-relaxed opacity-80 sm:text-lg"
            style={{ color: subtitleColor }}
          >
            {subtitle}
          </p>

          <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 sm:pt-2">
            <a
              href="#booking"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg transition-transform hover:scale-[1.02] no-underline"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
            >
              <span>{primaryCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>

            {secondaryCta && (
              <a
                href="#menu"
                className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-slate-300 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-slate-50 no-underline"
               style={{ backgroundColor: secondaryButtonBgColor === 'transparent' ? '#ffffff' : secondaryButtonBgColor, color: secondaryButtonTextColor }}>
                {secondaryCta}
              </a>
            )}
          </div>
        </div>

        {/* Cột hình ảnh + Thẻ đánh giá nổi */}
        <div
          className={`relative pb-4 sm:pb-0 lg:col-span-5 ${
            contentPosition === 'right' ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="overflow-hidden rounded-2xl shadow-xl sm:rounded-3xl sm:shadow-2xl">
            <img
              src={featureImage}
              alt={title}
              className="h-60 w-full object-cover sm:h-[420px]"
            />
          </div>

          <div className="absolute -bottom-1 left-3 right-3 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 text-slate-900 shadow-xl sm:-bottom-5 sm:left-6 sm:right-auto sm:gap-3.5 sm:px-5 sm:py-3.5">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white sm:h-11 sm:w-11"
              style={{ backgroundColor: accentColor }}
            >
              <Star className="h-4 w-4 fill-current sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <div className="whitespace-nowrap text-sm font-extrabold text-slate-900 sm:text-base">
                {ratingScore}
              </div>
              <div className="text-xs leading-snug text-slate-500">{ratingCaption}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
