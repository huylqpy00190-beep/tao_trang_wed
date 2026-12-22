import React from 'react';
import { Quote } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  HoverLiftCard,
  ImageMaskReveal,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';


export const HighlightChefStoryConfig = {
  type: 'HighlightChefStory',
  category: '05_highlights',
  variantCode: '02 · Bếp trưởng',
  iconName: 'ChefHat',
  label: '02 · Câu Chuyện Thương Hiệu & Bếp Trưởng',
  isContainer: false,
  defaultProps: {
    sectionId: 'highlights',
    eyebrow: 'CÂU CHUYỆN CỦA CHÚNG TÔI',
    heading: 'Hành Trình Đưa Tinh Hoa Ẩm Thực Thủ Công Đến {{business.name}}',
    story: 'Mỗi món ăn tại {{business.name}} được chăm chút như một tác phẩm nghệ thuật. Chúng tôi tin rằng bữa ăn ngon nhất bắt đầu từ sự tôn trọng nguyên liệu bản địa tươi mới kết hợp kỹ thuật nấu chậm chuẩn Pháp.',
    quote: '“Ẩm thực không chỉ là hương vị trên đầu lưỡi, mà là khoảnh khắc gắn kết ấm áp bên bàn ăn.”',
    chefName: 'Chef Minh Quân — Executive Chef',
    chefImage: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80',
    accentColor: '#b45309',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn phụ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề câu chuyện', type: 'textarea' },
    { key: 'story', label: 'Nội dung câu chuyện', type: 'textarea' },
    { key: 'quote', label: 'Câu trích dẫn tâm đắc', type: 'textarea' },
    { key: 'chefName', label: 'Tên & chức danh Bếp trưởng', type: 'text' },
    { key: 'chefImage', label: 'Ảnh Bếp trưởng / Gian bếp', type: 'image' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
  ],
};

export default function HighlightChefStory({
    eyebrow = 'CÂU CHUYỆN CỦA CHÚNG TÔI',
    heading = '',
    story = '',
    quote = '',
    chefName = '',
    chefImage = '',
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
    { accentColor: '#b45309', backgroundColor: '#ffffff', textColor: '#0f172a' }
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
  const __sectionId = resolveSectionId(sectionId, 'highlights');

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
        <ScrollReveal direction="left" delay={0.08} className="lg:col-span-5">
          <ImageMaskReveal
            src={chefImage}
            alt={chefName}
            direction="up"
            hoverZoom
            className="rounded-3xl shadow-xl"
            imgClassName="h-72 w-full object-cover sm:h-[440px]"
          />
        </ScrollReveal>

        <StaggerContainer stagger={0.09} className="space-y-4 sm:space-y-5 lg:col-span-7">
          {eyebrow && (
            <StaggerItem as="span" className="inline-block text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
              {eyebrow}
            </StaggerItem>
          )}
          <StaggerItem as="h2" className="text-balance font-serif text-2xl font-bold leading-snug sm:text-4xl" style={{ color: titleColor }}>{heading}</StaggerItem>
          <StaggerItem as="p" className="text-pretty text-sm leading-relaxed opacity-80 sm:text-base" style={{ color: subtitleColor }}>{story}</StaggerItem>

          {quote && (
            <StaggerItem>
              <HoverLiftCard
                as="blockquote"
                lift={4}
                className="group rounded-2xl border-l-4 p-5 italic shadow-sm"
                style={{ borderColor: accentColor, backgroundColor: cardBgColor, color: cardTitleColor }}
              >
                <Quote className="agy-icon-micro mb-2 h-5 w-5 opacity-75" style={{ color: accentColor }} />
                <p className="text-sm leading-relaxed opacity-90">{quote}</p>
                {chefName && <footer className="mt-2 not-italic text-xs font-bold" style={{ color: cardTitleColor }}>— {chefName}</footer>}
              </HoverLiftCard>
            </StaggerItem>
          )}
        </StaggerContainer>
      </div>
    </section>
  );
}
