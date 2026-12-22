import React from 'react';
import { Star } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  HoverLiftCard,
} from '../../../components/motion/index.js';


const DEFAULT_REVIEWS = [
  {
    name: 'Chị Ngọc Lan — Doanh nhân',
    text: 'Không gian cực kỳ sang trọng và ấm cúng. Món bò Wagyu nướng mềm tan, nhân viên tư vấn rượu vang rất tinh tế cho buổi kỷ niệm ngày cưới của vợ chồng mình.',
  },
  {
    name: 'Anh Hoàng Nam — Food Reviewer',
    text: 'Một trong những nhà hàng chăm chút từ khai vị đến tráng miệng chuẩn mực nhất tại khu trung tâm. Súp nấm Truffle và cá hồi áp chảo thực sự xuất sắc.',
  },
  {
    name: 'Chị Thu Hà — Giám đốc Sự kiện',
    text: 'Công ty mình đã đặt phòng VIP 30 khách tại {{business.name}}, khâu chuẩn bị âm thanh và lên món đồng đều, nóng hổi khiến đối tác nước ngoài rất ấn tượng.',
  },
];

const NEW_REVIEW_CARD = {
  name: 'Khách hàng thân thiết',
  text: 'Món ăn tuyệt hảo, không gian ấm áp và phong cách phục vụ vô cùng chu đáo.',
};

function resolveLegacyReviews(p = {}) {
  if (p.r1Name !== undefined || p.r2Name !== undefined || p.r3Name !== undefined) {
    return [
      { name: p.r1Name ?? DEFAULT_REVIEWS[0].name, text: p.r1Text ?? DEFAULT_REVIEWS[0].text },
      { name: p.r2Name ?? DEFAULT_REVIEWS[1].name, text: p.r2Text ?? DEFAULT_REVIEWS[1].text },
      { name: p.r3Name ?? DEFAULT_REVIEWS[2].name, text: p.r3Text ?? DEFAULT_REVIEWS[2].text },
    ].filter((r) => r.name || r.text);
  }
  return null;
}

export const TrustTestimonialsConfig = {
  type: 'TrustTestimonials',
  category: '08_trust',
  variantCode: '01 · Đánh giá',
  iconName: 'MessageSquareQuote',
  label: '01 · Cảm Nhận Thực Khách 5 Sao',
  isContainer: false,
  defaultProps: {
    sectionId: 'reviews',
    heading: 'Thực Khách Nói Gì Về {{business.name}}?',
    reviews: DEFAULT_REVIEWS,
    accentColor: '#f59e0b',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Đánh giá', type: 'text' },
    {
      key: 'reviews',
      label: 'Danh sách Thẻ đánh giá',
      type: 'cardList',
      itemLabel: 'Đánh giá',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      defaultItems: DEFAULT_REVIEWS,
      defaultItem: NEW_REVIEW_CARD,
      resolveInitial: resolveLegacyReviews,
      fields: [
        { key: 'name', label: 'Tên & chức danh khách hàng', type: 'text' },
        { key: 'text', label: 'Nội dung nhận xét', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu ngôi sao', type: 'color' },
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

export default function TrustTestimonials(props) {
  let {
    heading = '',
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
    { accentColor: '#f59e0b', backgroundColor: '#ffffff', textColor: '#0f172a' }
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
  const __sectionId = resolveSectionId(sectionId, 'reviews');


  const { items: reviews, addCard, removeCard } = useCanvasCardList({
    propKey: 'reviews',
    resolvedProps: props,
    legacyBuilder: resolveLegacyReviews,
    defaultItems: DEFAULT_REVIEWS,
    newItemTemplate: NEW_REVIEW_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-7xl">
        <ScrollReveal
          as="h2"
          direction="up"
          className="mb-8 text-balance text-center text-2xl font-extrabold sm:mb-12 sm:text-4xl"
          style={{ color: titleColor }}
        >
          {heading}
        </ScrollReveal>

        {reviews.length > 0 && (
          <StaggerContainer stagger={0.1} className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {reviews.map((rev, idx) => (
              <StaggerItem key={idx} className="h-full">
                <HoverLiftCard
                  className="group relative flex h-full flex-col justify-between rounded-2xl border p-6 shadow-sm sm:p-7"
                  style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá đánh giá của "${rev.name || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />
                  <div>
                    <div className="mb-4 flex items-center gap-1" style={{ color: accentColor }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="agy-star-seq h-4 w-4 fill-current"
                          style={{ '--star-delay': `${idx * 0.09 + s * 0.06}s` }}
                        />
                      ))}
                    </div>
                    <p className="text-pretty text-sm leading-relaxed opacity-85" style={{ color: cardTextColor }}>“{rev.text}”</p>
                  </div>

                  <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs font-bold" style={{ color: cardTextColor }}>
                    {rev.name}
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ đánh giá"
          isEmpty={reviews.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
