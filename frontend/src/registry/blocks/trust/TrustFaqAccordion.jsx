import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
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
} from '../../../components/motion/index.js';


const DEFAULT_FAQS = [
  {
    q: 'Nhà hàng có cần đặt bàn trước không?',
    a: 'Vào khung giờ tối (18:30 – 21:00) và cuối tuần, quý khách nên đặt trước qua {{business.phone}} tối thiểu 2 giờ để chúng tôi chuẩn bị vị trí ngồi ưng ý nhất.',
  },
  {
    q: 'Nhà hàng có phòng VIP riêng tư và bãi đỗ ô tô không?',
    a: 'Chúng tôi có hệ thống 04 phòng VIP cách âm từ 6 – 40 khách cùng khu vực đỗ ô tô miễn phí ngay phía trước {{business.address}}.',
  },
  {
    q: 'Có phục vụ thực đơn chay hoặc điều chỉnh cho người dị ứng không?',
    a: 'Bếp trưởng {{business.name}} luôn sẵn sàng phục vụ các món Chay Âu tinh tế và điều chỉnh gia vị riêng theo yêu cầu sức khỏe của thực khách.',
  },
  {
    q: 'Phí mang rượu vang từ bên ngoài (Corkage Fee) tính như thế nào?',
    a: 'Phí phục vụ ly pha lê & Decanter tiêu chuẩn là 300.000đ/chai, và miễn phí hoàn toàn khi quý khách đặt từ 02 Set Menu trở lên.',
  },
];

const NEW_FAQ_CARD = {
  q: 'Câu hỏi thường gặp mới?',
  a: 'Câu trả lời chi tiết từ đội ngũ chăm sóc khách hàng của {{business.name}}.',
};

function resolveLegacyFaqs(p = {}) {
  if (p.q1 !== undefined || p.q2 !== undefined || p.q3 !== undefined || p.q4 !== undefined) {
    return [
      { q: p.q1 ?? DEFAULT_FAQS[0].q, a: p.a1 ?? DEFAULT_FAQS[0].a },
      { q: p.q2 ?? DEFAULT_FAQS[1].q, a: p.a2 ?? DEFAULT_FAQS[1].a },
      { q: p.q3 ?? DEFAULT_FAQS[2].q, a: p.a3 ?? DEFAULT_FAQS[2].a },
      { q: p.q4 ?? DEFAULT_FAQS[3].q, a: p.a4 ?? DEFAULT_FAQS[3].a },
    ].filter((f) => f.q || f.a);
  }
  return null;
}

export const TrustFaqAccordionConfig = {
  type: 'TrustFaqAccordion',
  category: '08_trust',
  variantCode: '02 · Hỏi đáp FAQ',
  iconName: 'HelpCircle',
  label: '02 · Câu Hỏi Thường Gặp Khi Đặt Bàn (FAQ)',
  isContainer: false,
  defaultProps: {
    sectionId: 'reviews',
    heading: 'Câu Hỏi Thường Gặp Tại {{business.name}}',
    faqs: DEFAULT_FAQS,
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực FAQ', type: 'text' },
    {
      key: 'faqs',
      label: 'Danh sách Thẻ hỏi đáp',
      type: 'cardList',
      itemLabel: 'Câu hỏi',
      addLabel: 'Thêm thẻ',
      titleKey: 'q',
      defaultItems: DEFAULT_FAQS,
      defaultItem: NEW_FAQ_CARD,
      resolveInitial: resolveLegacyFaqs,
      fields: [
        { key: 'q', label: 'Câu hỏi', type: 'text' },
        { key: 'a', label: 'Câu trả lời', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu nhấn', type: 'color' },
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

export default function TrustFaqAccordion(props) {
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
    { accentColor: '#d97706', backgroundColor: '#f8fafc', textColor: '#0f172a' }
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


  const [openIdx, setOpenIdx] = useState(0);

  const { items: faqs, addCard, removeCard } = useCanvasCardList({
    propKey: 'faqs',
    resolvedProps: props,
    legacyBuilder: resolveLegacyFaqs,
    defaultItems: DEFAULT_FAQS,
    newItemTemplate: NEW_FAQ_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-3xl">
        <ScrollReveal
          as="h2"
          direction="up"
          className="mb-8 text-balance text-center text-2xl font-extrabold sm:mb-10 sm:text-3xl"
          style={{ color: titleColor }}
        >
          {heading}
        </ScrollReveal>

        {faqs.length > 0 && (
          <StaggerContainer stagger={0.07} className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <StaggerItem key={idx}>
                  <div
                    className="relative overflow-hidden rounded-2xl border shadow-sm transition-colors duration-300"
                    style={{
                      backgroundColor: cardBgColor,
                      borderColor: isOpen ? accentColor : cardBorderColor,
                    }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá câu hỏi #${idx + 1}`}
                      className="top-3 right-11"
                      onClick={() => removeCard(idx)}
                    />
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold cursor-pointer sm:px-6"
                      style={{ color: cardTitleColor }}
                    >
                      <span className="pr-8">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        style={{ color: accentColor }}
                      />
                    </button>

                    <div className="agy-accordion-grid" data-open={isOpen ? 'true' : 'false'}>
                      <div className="agy-accordion-inner">
                        <div
                          className="border-t px-5 py-4 text-pretty text-xs leading-relaxed opacity-85 sm:px-6 sm:text-sm"
                          style={{
                            color: cardTextColor,
                            borderColor: cardBorderColor,
                          }}
                        >
                          {item.a}
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ câu hỏi"
          isEmpty={faqs.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
