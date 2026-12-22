import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { useCanvasCardList, CanvasCardDeleteButton, CanvasAddCardBar } from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  AnimatedCounter,
  ImageMaskReveal,
  ScrollReveal,
  ShineButton,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';

const DEFAULT_FACTS = [
  { text: 'Nguyên liệu tươi mỗi ngày từ nông trại địa phương' },
  { text: 'Bếp trưởng 15 năm kinh nghiệm ẩm thực Á – Âu' },
  { text: 'Không gian 120 chỗ, phù hợp gia đình & tiệc nhỏ' },
];

const NEW_FACT_TEMPLATE = { text: 'Điểm nổi bật mới…' };

export const AboutSplitStoryConfig = {
  type: 'AboutSplitStory',
  label: '01 · Giới thiệu Ảnh & Câu chuyện',
  category: '03_about',
  defaultProps: {
    sectionId: 'about',
    eyebrow: 'Giới thiệu nhà hàng',
    heading: 'Hương vị Á – Âu giữa lòng thành phố',
    paragraph1:
      'Thành lập từ năm 2010, nhà hàng là điểm hẹn quen thuộc của những thực khách yêu thích ẩm thực Á – Âu tinh tế. Mỗi món ăn đều được chế biến từ nguyên liệu tươi chọn lọc, giữ trọn vị ngon tự nhiên.',
    paragraph2:
      'Không chỉ ngon miệng, chúng tôi chăm chút từng chi tiết — từ cách bài trí bàn ăn, ánh sáng ấm cúng đến nụ cười của đội ngũ phục vụ — để mỗi bữa ăn là một trải nghiệm đáng nhớ.',
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
    badgeValue: '15+',
    badgeLabel: 'Năm kinh nghiệm',
    facts: DEFAULT_FACTS,
    ctaLabel: 'Đặt bàn ngay',
    ctaHref: '#booking',
    founderName: 'Anh Tuấn Nguyễn',
    founderRole: 'Sáng lập & Bếp trưởng',
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ', type: 'text' },
    { key: 'heading', label: 'Tiêu đề', type: 'text' },
    { key: 'paragraph1', label: 'Đoạn văn 1', type: 'textarea' },
    { key: 'paragraph2', label: 'Đoạn văn 2', type: 'textarea' },
    { key: 'imageUrl', label: 'Ảnh giới thiệu', type: 'image' },
    { key: 'badgeValue', label: 'Số nổi bật trên ảnh', type: 'text' },
    { key: 'badgeLabel', label: 'Chú thích số nổi bật', type: 'text' },
    {
      key: 'facts',
      label: 'Danh sách điểm nổi bật',
      type: 'cardList',
      fields: [{ key: 'text', label: 'Nội dung', type: 'text' }],
    },
    { key: 'ctaLabel', label: 'Nhãn nút bấm', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút bấm', type: 'text' },
    { key: 'founderName', label: 'Tên người sáng lập', type: 'text' },
    { key: 'founderRole', label: 'Chức danh', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function AboutSplitStory(props) {
  let {
    sectionId,
    eyebrow = '',
    heading = '',
    paragraph1 = '',
    paragraph2 = '',
    imageUrl = '',
    badgeValue = '',
    badgeLabel = '',
    ctaLabel = '',
    ctaHref = '#booking',
    founderName = '',
    founderRole = '',
    accentColor,
    backgroundColor,
    textColor,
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
    },
    { accentColor: '#d97706', backgroundColor: '#ffffff', textColor: '#0f172a' }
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
  const __sectionId = resolveSectionId(sectionId, 'about');

  const { items: facts, addCard, removeCard } = useCanvasCardList({
    propKey: 'facts',
    resolvedProps: props,
    defaultItems: DEFAULT_FACTS,
    newItemTemplate: NEW_FACT_TEMPLATE,
  });

  return (
    <section
      id={__sectionId}
      className="w-full px-4 py-12 sm:px-6 sm:py-16"
      style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP, backgroundColor, color: textColor }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative">
          <div
            className="absolute -top-4 -left-4 hidden h-28 w-28 rounded-3xl opacity-20 sm:block"
            style={{ backgroundColor: accentColor }}
          />
          {imageUrl && (
            <ImageMaskReveal
              src={imageUrl}
              alt={heading}
              direction="up"
              hoverZoom
              className="relative rounded-3xl shadow-xl"
              imgClassName="h-80 w-full object-cover sm:h-[440px]"
            />
          )}
          {badgeValue && (
            <ScrollReveal
              direction="scale"
              delay={0.28}
              className="absolute -bottom-5 left-5 rounded-2xl border px-5 py-3.5 shadow-lg sm:left-8"
              style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
            >
              <div className="text-2xl font-black leading-none" style={{ color: cardTitleColor }}>
                <AnimatedCounter value={badgeValue} />
              </div>
              {badgeLabel && (
                <div className="mt-1 text-xs font-medium" style={{ color: cardTextColor }}>
                  {badgeLabel}
                </div>
              )}
            </ScrollReveal>
          )}
        </div>

        <div className="pt-4 sm:pt-0">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.05}>
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: badgeBgColor, color: badgeTextColor }}
              >
                {eyebrow}
              </span>
            </ScrollReveal>
          )}
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.14}
            className="mt-4 text-balance text-2xl font-extrabold leading-snug sm:text-4xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
          {paragraph1 && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.22}
              className="mt-4 text-pretty text-sm leading-relaxed opacity-90 sm:text-base"
              style={{ color: subtitleColor }}
            >
              {paragraph1}
            </ScrollReveal>
          )}
          {paragraph2 && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.3}
              className="mt-3 text-pretty text-sm leading-relaxed opacity-80"
              style={{ color: subtitleColor }}
            >
              {paragraph2}
            </ScrollReveal>
          )}

          {facts.length > 0 && (
            <StaggerContainer as="ul" stagger={0.08} delayChildren={0.24} className="mt-6 space-y-3">
              {facts.map((fact, idx) => (
                <StaggerItem as="li" key={idx} className="group relative flex items-start gap-3 pr-8">
                  <CanvasCardDeleteButton
                    title={`Xoá điểm nổi bật "${fact.text || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />
                  <span
                    className="agy-icon-micro mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: accentColor, color: badgeTextColor }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm font-medium leading-relaxed" style={{ color: subtitleColor }}>
                    {fact.text}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}

          <CanvasAddCardBar
            label="Thêm điểm nổi bật"
            isEmpty={facts.length === 0}
            onClick={() => addCard()}
          />

          <ScrollReveal direction="up" delay={0.36} className="mt-7 flex flex-wrap items-center gap-5">
            {ctaLabel && (
              <ShineButton
                href={ctaHref}
                style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-lg no-underline"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </ShineButton>
            )}
            {founderName && (
              <div>
                <div className="text-sm font-bold" style={{ color: titleColor }}>
                  {founderName}
                </div>
                {founderRole && (
                  <div className="text-xs opacity-75" style={{ color: subtitleColor }}>
                    {founderRole}
                  </div>
                )}
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
