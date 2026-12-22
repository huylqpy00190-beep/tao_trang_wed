import React from 'react';
import { Award, ShieldCheck, Medal, Trophy, Star } from 'lucide-react';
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


const AWARD_ICONS = [Trophy, Award, Medal, ShieldCheck];

const DEFAULT_AWARDS = [
  { title: 'Michelin Selected 2025' },
  { title: 'TripAdvisor Travelers’ Choice' },
  { title: 'Top 10 Bistro & Steakhouse' },
  { title: 'Chứng Nhận An Toàn Thực Phẩm Quốc Tế' },
];

const NEW_AWARD_CARD = {
  title: 'Giải Thưởng Ẩm Thực Uy Tín',
};

function resolveLegacyAwards(p = {}) {
  if (
    p.award1 !== undefined ||
    p.award2 !== undefined ||
    p.award3 !== undefined ||
    p.award4 !== undefined
  ) {
    return [
      { title: p.award1 ?? DEFAULT_AWARDS[0].title },
      { title: p.award2 ?? DEFAULT_AWARDS[1].title },
      { title: p.award3 ?? DEFAULT_AWARDS[2].title },
      { title: p.award4 ?? DEFAULT_AWARDS[3].title },
    ].filter((a) => a.title);
  }
  return null;
}

export const TrustAwardsPressConfig = {
  type: 'TrustAwardsPress',
  category: '08_trust',
  variantCode: '03 · Giải thưởng',
  iconName: 'Award',
  label: '03 · Giải Thưởng Ẩm Thực & Báo Chí Vinh Danh',
  isContainer: false,
  defaultProps: {
    sectionId: 'reviews',
    eyebrow: 'CHỨNG NHẬN & VINH DANH',
    heading: '{{business.name}} Tự Hào Được Ghi Nhận Bởi Các Tổ Chức Ẩm Thực Uy Tín',
    awards: DEFAULT_AWARDS,
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn nhỏ', type: 'text' },
    { key: 'heading', label: 'Tiêu đề giải thưởng', type: 'text' },
    {
      key: 'awards',
      label: 'Danh sách Thẻ danh hiệu',
      type: 'cardList',
      itemLabel: 'Danh hiệu',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      defaultItems: DEFAULT_AWARDS,
      defaultItem: NEW_AWARD_CARD,
      resolveInitial: resolveLegacyAwards,
      fields: [{ key: 'title', label: 'Tên danh hiệu / Giải thưởng', type: 'text' }],
    },
    { key: 'accentColor', label: 'Màu biểu tượng vàng', type: 'color' },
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

export default function TrustAwardsPress(props) {
  let {
    eyebrow = 'CHỨNG NHẬN & VINH DANH',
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


  const { items: badges, addCard, removeCard } = useCanvasCardList({
    propKey: 'awards',
    resolvedProps: props,
    legacyBuilder: resolveLegacyAwards,
    defaultItems: DEFAULT_AWARDS,
    newItemTemplate: NEW_AWARD_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-14" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-6xl text-center">
        <ScrollReveal direction="up">
          {eyebrow && (
            <div className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: accentColor }}>
              {eyebrow}
            </div>
          )}
          <h2 className="mx-auto mt-2 max-w-2xl text-balance text-xl font-bold sm:text-3xl" style={{ color: titleColor }}>
            {heading}
          </h2>
        </ScrollReveal>

        {badges.length > 0 && (
          <StaggerContainer stagger={0.09} className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-4">
            {badges.map((badge, i) => {
              const Icon = AWARD_ICONS[i % AWARD_ICONS.length];
              return (
                <StaggerItem key={i} className="h-full">
                  <HoverLiftCard
                    className="group relative flex h-full flex-col items-center justify-between gap-3 rounded-2xl border p-5 sm:p-6"
                    style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá "${badge.title || i + 1}"`}
                      onClick={() => removeCard(i)}
                    />
                    <div className="flex flex-col items-center gap-2.5">
                      <Icon
                        className="agy-icon-micro h-8 w-8"
                        style={{ color: accentColor }}
                      />
                      <div className="flex items-center gap-0.5" style={{ color: accentColor }}>
                        {[0, 1, 2].map((s) => (
                          <Star
                            key={s}
                            className="agy-star-seq h-2.5 w-2.5 fill-current opacity-85"
                            style={{ '--star-delay': `${i * 0.08 + s * 0.07}s` }}
                          />
                        ))}
                      </div>
                    </div>
                    <span
                      className="text-balance text-xs font-bold leading-snug opacity-95 sm:text-sm"
                      style={{ color: cardTitleColor }}
                    >
                      {badge.title}
                    </span>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          dark
          label="Thêm thẻ giải thưởng"
          isEmpty={badges.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
