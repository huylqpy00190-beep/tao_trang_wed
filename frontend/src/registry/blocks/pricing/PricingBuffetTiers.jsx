import React from 'react';
import { Sparkles } from 'lucide-react';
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


const DEFAULT_PLANS = [
  {
    title: 'Buffet Tiêu Chuẩn (45+ Món)',
    price: '369.000đ',
    unit: '/ người lớn',
    desc: 'Thịt bò Mỹ nướng tảng, hàu nướng phô mai, quầy salad, sushi & tráng miệng không giới hạn.',
    vip: false,
  },
  {
    title: 'Buffet Thượng Hạng Hải Sản & Wagyu (75+ Món)',
    price: '549.000đ',
    unit: '/ người lớn',
    desc: 'Bao gồm toàn bộ gói Tiêu Chuẩn + Cua biển hấp, Tôm càng xanh, Sashimi cá hồi & Bò Wagyu.',
    vip: true,
  },
];

const NEW_BUFFET_CARD = {
  title: 'Hạng Vé Buffet Mới',
  price: '429.000đ',
  unit: '/ người lớn',
  desc: 'Thưởng thức thực đơn hải sản tươi sống và quầy tráng miệng cao cấp không giới hạn.',
  vip: false,
};

function resolveLegacyPlans(p = {}) {
  if (p.plan1Title !== undefined || p.plan2Title !== undefined) {
    return [
      {
        title: p.plan1Title ?? DEFAULT_PLANS[0].title,
        price: p.plan1Price ?? DEFAULT_PLANS[0].price,
        unit: '/ người lớn',
        desc: p.plan1Desc ?? DEFAULT_PLANS[0].desc,
        vip: false,
      },
      {
        title: p.plan2Title ?? DEFAULT_PLANS[1].title,
        price: p.plan2Price ?? DEFAULT_PLANS[1].price,
        unit: '/ người lớn',
        desc: p.plan2Desc ?? DEFAULT_PLANS[1].desc,
        vip: true,
      },
    ].filter((pl) => pl.title || pl.price);
  }
  return null;
}

export const PricingBuffetTiersConfig = {
  type: 'PricingBuffetTiers',
  category: '06_pricing',
  variantCode: '02 · Vé Buffet',
  iconName: 'Ticket',
  label: '02 · Bảng Giá Vé Buffet Ngang So Sánh',
  isContainer: false,
  defaultProps: {
    sectionId: 'pricing',
    heading: 'Bảng Giá Buffet Nướng & Hải Sản Tươi Sống',
    note: 'Miễn phí cho trẻ em dưới 1m · Giảm 10% cho đoàn từ 10 khách đặt trước qua {{business.phone}}.',
    plans: DEFAULT_PLANS,
    accentColor: '#ea580c',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Buffet', type: 'text' },
    { key: 'note', label: 'Chính sách ưu đãi trẻ em & đoàn', type: 'textarea' },
    {
      key: 'plans',
      label: 'Danh sách Thẻ vé Buffet',
      type: 'cardList',
      itemLabel: 'Hạng vé',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      subtitleKey: 'price',
      defaultItems: DEFAULT_PLANS,
      defaultItem: NEW_BUFFET_CARD,
      resolveInitial: resolveLegacyPlans,
      fields: [
        { key: 'title', label: 'Tên hạng vé', type: 'text' },
        { key: 'price', label: 'Giá vé', type: 'text' },
        { key: 'unit', label: 'Đơn vị (VD: / người lớn)', type: 'text' },
        { key: 'desc', label: 'Quyền lợi chi tiết', type: 'textarea' },
        { key: 'vip', label: 'Đánh dấu Best Value (VIP)', type: 'boolean' },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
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
  ],
};

export default function PricingBuffetTiers(props) {
  let {
    heading = '',
    note = '',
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
    { accentColor: '#ea580c', backgroundColor: '#ffffff', textColor: '#0f172a' }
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


  const { items: plans, addCard, removeCard } = useCanvasCardList({
    propKey: 'plans',
    resolvedProps: props,
    legacyBuilder: resolveLegacyPlans,
    defaultItems: DEFAULT_PLANS,
    newItemTemplate: NEW_BUFFET_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center sm:mb-10">
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.05}
            className="text-balance text-2xl font-extrabold sm:text-4xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
          {note && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.14}
              className="mt-2 text-pretty text-xs opacity-70 sm:text-sm"
              style={{ color: subtitleColor }}
            >
              {note}
            </ScrollReveal>
          )}
        </div>

        {plans.length > 0 && (
          <StaggerContainer stagger={0.1} className="space-y-4 sm:space-y-5">
            {plans.map((plan, idx) => (
              <StaggerItem key={idx}>
                <HoverLiftCard
                  lift={5}
                  className={`group relative flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 shadow-sm sm:flex-row sm:items-center sm:gap-6 sm:p-6 ${
                    plan.vip ? 'agy-featured-shimmer shadow-lg' : ''
                  }`}
                  style={{
                    backgroundColor: plan.vip ? featuredCardBgColor : cardBgColor,
                    borderColor: plan.vip ? featuredPriceColor : cardBorderColor,
                    '--featured-glow': featuredPriceColor || accentColor,
                  }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá "${plan.title || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />

                  <div className="max-w-2xl space-y-1.5">
                    {plan.vip && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase"
                        style={{ backgroundColor: badgeBgColor, color: badgeTextColor }}
                      >
                        <Sparkles className="agy-icon-micro h-3 w-3" /> Best Value
                      </span>
                    )}
                    <h3
                      className="text-base font-bold sm:text-lg"
                      style={{ color: plan.vip ? featuredCardTitleColor : cardTitleColor }}
                    >
                      {plan.title}
                    </h3>
                    {plan.desc && (
                      <p
                        className="text-pretty text-xs leading-relaxed opacity-75 sm:text-sm"
                        style={{ color: plan.vip ? featuredCardTextColor : cardTextColor }}
                      >
                        {plan.desc}
                      </p>
                    )}
                  </div>

                  <div className="flex w-full shrink-0 items-center justify-between gap-4 border-t border-slate-200/80 pt-3 sm:w-auto sm:justify-end sm:border-0 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <div
                        className="whitespace-nowrap text-xl font-black transition-transform duration-300 group-hover:scale-105 sm:text-2xl"
                        style={{ color: plan.vip ? featuredPriceColor : priceColor }}
                      >
                        {plan.price}
                      </div>
                      <div
                        className="text-[11px] opacity-65"
                        style={{ color: plan.vip ? featuredCardTextColor : cardTextColor }}
                      >
                        {plan.unit || '/ người lớn'}
                      </div>
                    </div>
                    <ShineButton
                      href="#booking"
                      onClick={handleAnchorClick}
                      periodic={Boolean(plan.vip)}
                      style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
                      className="shrink-0 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold shadow no-underline"
                    >
                      <span>Giữ chỗ</span>
                    </ShineButton>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ hạng vé Buffet"
          isEmpty={plans.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
