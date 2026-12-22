import React from 'react';
import { Leaf, ChefHat, Wine, Sparkles, Award, Utensils } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  HoverLiftCard,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';


const FEATURE_ICONS = [Leaf, ChefHat, Wine, Sparkles, Award, Utensils];

const DEFAULT_FEATURES = [
  {
    title: 'Nguyên Liệu Tươi Tuyển Chọn',
    desc: 'Rau củ hữu cơ Đà Lạt thu hoạch trong ngày kết hợp hải sản và thịt bò nhập khẩu chính ngạch.',
  },
  {
    title: 'Bếp Trưởng 15 Năm Kinh Nghiệm',
    desc: 'Kỹ thuật chế biến chuẩn Âu – Á tinh tế, giữ trọn vị ngọt tự nhiên trong từng thớ thịt.',
  },
  {
    title: 'Hầm Rượu Vang & Phòng VIP',
    desc: 'Không gian riêng tư ấm cúng, Sommelier tư vấn rượu vang ghép cặp hoàn hảo cho buổi tiệc.',
  },
];

const NEW_FEATURE_CARD = {
  title: 'Điểm Nhấn Dịch Vụ Mới',
  desc: 'Mô tả ngắn gọn về giá trị khác biệt và trải nghiệm dành cho thực khách.',
};

function resolveLegacyFeatures(p = {}) {
  if (p.f1Title !== undefined || p.f2Title !== undefined || p.f3Title !== undefined) {
    return [
      { title: p.f1Title ?? DEFAULT_FEATURES[0].title, desc: p.f1Desc ?? DEFAULT_FEATURES[0].desc },
      { title: p.f2Title ?? DEFAULT_FEATURES[1].title, desc: p.f2Desc ?? DEFAULT_FEATURES[1].desc },
      { title: p.f3Title ?? DEFAULT_FEATURES[2].title, desc: p.f3Desc ?? DEFAULT_FEATURES[2].desc },
    ].filter((c) => c.title || c.desc);
  }
  return null;
}

export const HighlightFeatures3Config = {
  type: 'HighlightFeatures3',
  category: '05_highlights',
  variantCode: '01 · 3 Giá trị',
  iconName: 'Sparkles',
  label: '01 · 3 Điểm Nhấn Giá Trị Cốt Lõi',
  isContainer: false,
  defaultProps: {
    sectionId: 'highlights',
    heading: 'Điều Gì Làm Nên Khác Biệt Tại {{business.name}}?',
    cards: DEFAULT_FEATURES,
    accentColor: '#d97706',
    backgroundColor: '#fffbeb',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    {
      key: 'cards',
      label: 'Danh sách Thẻ điểm nhấn',
      type: 'cardList',
      itemLabel: 'Thẻ điểm nhấn',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      defaultItems: DEFAULT_FEATURES,
      defaultItem: NEW_FEATURE_CARD,
      resolveInitial: resolveLegacyFeatures,
      fields: [
        { key: 'title', label: 'Tiêu đề điểm nhấn', type: 'text' },
        { key: 'desc', label: 'Mô tả chi tiết', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu biểu tượng', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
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

export default function HighlightFeatures3(props) {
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
  const __sectionId = resolveSectionId(sectionId, 'highlights');


  const { items: cards, addCard, removeCard } = useCanvasCardList({
    propKey: 'cards',
    resolvedProps: props,
    legacyBuilder: resolveLegacyFeatures,
    defaultItems: DEFAULT_FEATURES,
    newItemTemplate: NEW_FEATURE_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-7xl">
        {heading && (
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.06}
            className="mx-auto mb-8 max-w-2xl text-balance text-center text-2xl font-extrabold sm:mb-12 sm:text-3xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
        )}

        {cards.length > 0 && (
          <StaggerContainer stagger={0.095} className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {cards.map((card, i) => {
              const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
              return (
                <StaggerItem key={i} className="h-full">
                  <HoverLiftCard
                    className="group relative h-full rounded-2xl border p-6 shadow-sm sm:p-7"
                    style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá thẻ "${card.title || i + 1}"`}
                      onClick={() => removeCard(i)}
                    />
                    <div
                      className="agy-icon-micro mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold" style={{ color: cardTitleColor }}>{card.title}</h3>
                    {card.desc && (
                      <p className="mt-2 text-pretty text-sm leading-relaxed opacity-75" style={{ color: cardTextColor }}>
                        {card.desc}
                      </p>
                    )}
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ điểm nhấn"
          isEmpty={cards.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
