import React from 'react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  AnimatedCounter,
  HoverLiftCard,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';


const DEFAULT_STATS = [
  { num: '12+', label: 'Năm Phục Vụ Thực Khách' },
  { num: '68.000+', label: 'Bữa Tiệc Hạnh Phúc' },
  { num: '95+', label: 'Món Đặc Sản & Rượu Vang' },
  { num: '4.9 ★', label: 'Điểm Đánh Giá Google Maps' },
];

const NEW_STAT_CARD = {
  num: '100%',
  label: 'Nguyên Liệu Tươi Tuyển Chọn',
};

function resolveLegacyStats(p = {}) {
  if (
    p.stat1Number !== undefined ||
    p.stat2Number !== undefined ||
    p.stat3Number !== undefined ||
    p.stat4Number !== undefined
  ) {
    return [
      { num: p.stat1Number ?? DEFAULT_STATS[0].num, label: p.stat1Label ?? DEFAULT_STATS[0].label },
      { num: p.stat2Number ?? DEFAULT_STATS[1].num, label: p.stat2Label ?? DEFAULT_STATS[1].label },
      { num: p.stat3Number ?? DEFAULT_STATS[2].num, label: p.stat3Label ?? DEFAULT_STATS[2].label },
      { num: p.stat4Number ?? DEFAULT_STATS[3].num, label: p.stat4Label ?? DEFAULT_STATS[3].label },
    ].filter((s) => s.num || s.label);
  }
  return null;
}

export const HighlightStatsCounterConfig = {
  type: 'HighlightStatsCounter',
  category: '05_highlights',
  variantCode: '03 · Con số',
  iconName: 'BarChart3',
  label: '03 · Dải Băng Con Số Ấn Tượng',
  isContainer: false,
  defaultProps: {
    sectionId: 'highlights',
    stats: DEFAULT_STATS,
    backgroundColor: '#0f172a',
    accentColor: '#f59e0b',
    textColor: '#ffffff',
  },
  inspectorSchema: [
    {
      key: 'stats',
      label: 'Danh sách Thẻ chỉ số',
      type: 'cardList',
      itemLabel: 'Chỉ số',
      addLabel: 'Thêm thẻ',
      titleKey: 'label',
      subtitleKey: 'num',
      defaultItems: DEFAULT_STATS,
      defaultItem: NEW_STAT_CARD,
      resolveInitial: resolveLegacyStats,
      fields: [
        { key: 'num', label: 'Con số nổi bật (VD: 12+, 4.9 ★)', type: 'text' },
        { key: 'label', label: 'Nhãn mô tả chỉ số', type: 'text' },
      ],
    },
    { key: 'accentColor', label: 'Màu con số', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền dải băng', type: 'color' },
    { key: 'textColor', label: 'Màu chữ nhãn', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
  ],
};

export default function HighlightStatsCounter(props) {
  let {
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
  const __sectionId = resolveSectionId(sectionId, 'highlights');


  const { items: stats, addCard, removeCard } = useCanvasCardList({
    propKey: 'stats',
    resolvedProps: props,
    legacyBuilder: resolveLegacyStats,
    defaultItems: DEFAULT_STATS,
    newItemTemplate: NEW_STAT_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-14" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-6xl">
        {stats.length > 0 && (
          <StaggerContainer stagger={0.095} className="grid grid-cols-2 gap-4 text-center sm:gap-8 md:grid-cols-4">
            {stats.map((item, idx) => (
              <StaggerItem key={idx}>
                <HoverLiftCard
                  lift={5}
                  className="group relative min-w-0 rounded-2xl border p-3 space-y-1.5 sm:p-4"
                  style={{
                    borderColor: __theme.isDarkBg ? 'rgba(255,255,255,0.1)' : cardBorderColor,
                    backgroundColor: __theme.isDarkBg ? 'rgba(255,255,255,0.03)' : cardBgColor,
                  }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá "${item.label || idx + 1}"`}
                    className="top-1 right-1"
                    onClick={() => removeCard(idx)}
                  />
                  <div className="break-words text-2xl font-black tracking-tight transition-transform duration-300 group-hover:scale-105 sm:text-4xl" style={{ color: accentColor }}>
                    <AnimatedCounter value={item.num} />
                  </div>
                  <div className="break-words text-[11px] font-medium uppercase tracking-wider opacity-80 sm:text-xs" style={{ color: subtitleColor }}>
                    {item.label}
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          dark={__theme.isDarkBg}
          label="Thêm thẻ chỉ số"
          isEmpty={stats.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
