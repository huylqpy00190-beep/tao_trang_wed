import React from 'react';
import { Check } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';
import {
  HoverLiftCard,
  ScrollReveal,
  ShineButton,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';


const DEFAULT_TIERS = [
  {
    name: 'Business Lunch Set',
    price: '350.000đ',
    unit: '/ khách',
    items: 'Súp nấm Truffle khai vị | Cá hồi Na Uy hoặc Mỳ Ý hải sản | Tráng miệng Panna Cotta & Trà thảo mộc',
    featured: false,
  },
  {
    name: 'Romantic Couple Set',
    price: '1.290.000đ',
    unit: '/ 2 khách',
    items: 'Hàu Pháp & Salad Burrata | Thăn ngoại Bò Wagyu + Sườn cừu nướng | 02 Ly rượu vang đỏ Pháp | Bánh Lava Chocolate & Hoa tươi bàn tiệc',
    featured: true,
  },
  {
    name: 'Chef Tasting Royal',
    price: '1.890.000đ',
    unit: '/ khách',
    items: 'Thực đơn 7 món cao cấp theo mùa | Tôm hùm đút lò & Bò Wagyu MB9 | Ghép rượu vang Sommelier | Phòng riêng VIP yên tĩnh',
    featured: false,
  },
];

const NEW_TIER_CARD = {
  name: 'Family Sharing Set',
  price: '1.590.000đ',
  unit: '/ 4 khách',
  items: 'Khai vị tổng hợp 3 món | Sườn nướng tảng & Hải sản đút lò | Tráng miệng trái cây & Rượu vang nhẹ',
  featured: false,
};

function resolveLegacyTiers(p = {}) {
  if (p.tier1Name !== undefined || p.tier2Name !== undefined || p.tier3Name !== undefined) {
    return [
      {
        name: p.tier1Name ?? DEFAULT_TIERS[0].name,
        price: p.tier1Price ?? DEFAULT_TIERS[0].price,
        unit: '/ khách',
        items: p.tier1Items ?? DEFAULT_TIERS[0].items,
        featured: false,
      },
      {
        name: p.tier2Name ?? DEFAULT_TIERS[1].name,
        price: p.tier2Price ?? DEFAULT_TIERS[1].price,
        unit: '/ 2 khách',
        items: p.tier2Items ?? DEFAULT_TIERS[1].items,
        featured: true,
      },
      {
        name: p.tier3Name ?? DEFAULT_TIERS[2].name,
        price: p.tier3Price ?? DEFAULT_TIERS[2].price,
        unit: '/ khách',
        items: p.tier3Items ?? DEFAULT_TIERS[2].items,
        featured: false,
      },
    ].filter((t) => t.name || t.price);
  }
  return null;
}

export const PricingSetMenu3Config = {
  type: 'PricingSetMenu3',
  category: '06_pricing',
  variantCode: '01 · 3 Set Menu',
  iconName: 'CreditCard',
  label: '01 · Bảng Giá 3 Gói Set Menu Độc Quyền',
  isContainer: false,
  defaultProps: {
    sectionId: 'pricing',
    heading: 'Thực Đơn Set Menu Trọn Gói Tại {{business.name}}',
    subheading: 'Tiết kiệm tới 20% khi đặt trước Set Menu thiết kế cân bằng dinh dưỡng & hương vị.',
    tiers: DEFAULT_TIERS,
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Set Menu', type: 'text' },
    { key: 'subheading', label: 'Mô tả ngắn', type: 'textarea' },
    {
      key: 'tiers',
      label: 'Danh sách Thẻ gói giá',
      type: 'cardList',
      itemLabel: 'Gói giá',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      defaultItems: DEFAULT_TIERS,
      defaultItem: NEW_TIER_CARD,
      resolveInitial: resolveLegacyTiers,
      fields: [
        { key: 'name', label: 'Tên gói Set Menu', type: 'text' },
        { key: 'price', label: 'Mức giá', type: 'text' },
        { key: 'unit', label: 'Đơn vị tính (VD: / khách, / 2 khách)', type: 'text' },
        { key: 'items', label: 'Danh sách món (ngăn cách bởi dấu |)', type: 'textarea' },
        { key: 'featured', label: 'Đánh dấu Gói nổi bật', type: 'boolean' },
      ],
    },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'featuredCardBgColor', label: 'Nền thẻ nổi bật', type: 'color', group: 'featuredButton' },
    { key: 'featuredCardTitleColor', label: 'Tiêu đề thẻ nổi bật', type: 'color', group: 'featuredButton' },
    { key: 'featuredCardTextColor', label: 'Nội dung thẻ nổi bật', type: 'color', group: 'featuredButton' },
    { key: 'featuredPriceColor', label: 'Màu giá thẻ nổi bật', type: 'color', group: 'featuredButton' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'secondaryButtonBgColor', label: 'Nền nút phụ', type: 'color', group: 'featuredButton' },
    { key: 'secondaryButtonTextColor', label: 'Chữ nút phụ', type: 'color', group: 'featuredButton' },
  ],
};

export default function PricingSetMenu3(props) {
  let {
    heading = '',
    subheading = '',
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
    { accentColor: '#d97706', backgroundColor: '#f8fafc', textColor: '#0f172a', darkCardBgColor: '#1e293b' }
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


  const { items: tiers, addCard, removeCard } = useCanvasCardList({
    propKey: 'tiers',
    resolvedProps: props,
    legacyBuilder: resolveLegacyTiers,
    defaultItems: DEFAULT_TIERS,
    newItemTemplate: NEW_TIER_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.05}
            className="text-balance text-2xl font-extrabold sm:text-4xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
          {subheading && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.14}
              className="mt-2 text-pretty text-sm opacity-75 sm:text-base"
              style={{ color: subtitleColor }}
            >
              {subheading}
            </ScrollReveal>
          )}
        </div>

        {tiers.length > 0 && (
          <StaggerContainer
            stagger={0.1}
            className="grid grid-cols-1 items-stretch gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {tiers.map((tier, idx) => {
              const perks = String(tier.items || '')
                .split('|')
                .map((s) => s.trim())
                .filter(Boolean);

              return (
                <StaggerItem key={idx} className="flex">
                  <HoverLiftCard
                    lift={7}
                    style={
                      tier.featured
                        ? {
                            backgroundColor: featuredCardBgColor,
                            color: featuredCardTitleColor,
                            borderColor: featuredPriceColor,
                            '--featured-glow': featuredPriceColor || accentColor,
                          }
                        : {
                            backgroundColor: cardBgColor,
                            color: cardTitleColor,
                            borderColor: cardBorderColor,
                          }
                    }
                    className={`group relative flex w-full flex-col justify-between rounded-3xl p-6 sm:p-8 ${
                      tier.featured
                        ? 'agy-featured-shimmer shadow-2xl lg:-translate-y-2'
                        : 'border shadow-sm'
                    }`}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá gói "${tier.name || idx + 1}"`}
                      onClick={() => removeCard(idx)}
                    />

                    {tier.featured && (
                      <span
                        className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-[11px] font-bold uppercase tracking-wider shadow transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundColor: badgeBgColor, color: badgeTextColor }}
                      >
                        Được Đặt Nhiều Nhất
                      </span>
                    )}

                    <div>
                      <h3
                        className="text-lg font-bold"
                        style={{ color: tier.featured ? featuredCardTitleColor : cardTitleColor }}
                      >
                        {tier.name}
                      </h3>
                      <div className="mt-4 flex items-baseline gap-1.5">
                        <span
                          className="whitespace-nowrap text-3xl font-black transition-transform duration-300 group-hover:scale-[1.03]"
                          style={{ color: tier.featured ? featuredPriceColor : priceColor }}
                        >
                          {tier.price}
                        </span>
                        {tier.unit && (
                          <span
                            className="text-xs"
                            style={{ color: tier.featured ? featuredCardTextColor : cardTextColor }}
                          >
                            {tier.unit}
                          </span>
                        )}
                      </div>

                      <ul className="mt-6 list-none space-y-3 p-0">
                        {perks.map((perk, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-sm">
                            <Check
                              className="agy-icon-micro mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: tier.featured ? featuredPriceColor : priceColor }}
                            />
                            <span style={{ color: tier.featured ? featuredCardTextColor : cardTextColor }}>
                              {perk}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <ShineButton
                      href="#booking"
                      onClick={handleAnchorClick}
                      periodic={Boolean(tier.featured)}
                      style={{
                        backgroundColor: tier.featured ? buttonBgColor : secondaryButtonBgColor,
                        borderColor: tier.featured ? buttonBgColor : cardBorderColor,
                        color: tier.featured
                          ? buttonTextColor
                          : secondaryButtonBgColor === 'transparent'
                            ? cardTitleColor
                            : secondaryButtonTextColor,
                      }}
                      className={`mt-8 block w-full rounded-xl border py-3 text-center text-sm font-bold no-underline ${
                        tier.featured ? 'shadow-md' : 'hover:bg-black/[0.03]'
                      }`}
                    >
                      <span>Đặt Set Này Ngay</span>
                    </ShineButton>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ gói Set Menu"
          isEmpty={tiers.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
