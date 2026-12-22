import React from 'react';
import { Leaf, Flame, HeartHandshake, ArrowRight } from 'lucide-react';
import { useCanvasCardList, CanvasCardDeleteButton, CanvasAddCardBar } from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  HoverLiftCard,
  ImageMaskReveal,
  ScrollReveal,
  ShineButton,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';

const VALUE_ICONS = [Leaf, Flame, HeartHandshake];

const DEFAULT_VALUES = [
  {
    title: 'Nguyên liệu tuyển chọn',
    desc: 'Rau củ, hải sản và thịt được nhập mới mỗi sáng từ các đối tác uy tín, nói không với hàng đông lạnh kém chất lượng.',
  },
  {
    title: 'Chế biến bằng cả tâm huyết',
    desc: 'Đội ngũ bếp trưởng hơn 15 năm kinh nghiệm trực tiếp chế biến từng món, giữ nguyên hương vị truyền thống lẫn hiện đại.',
  },
  {
    title: 'Phục vụ từ trái tim',
    desc: 'Mỗi thực khách là một người bạn. Chúng tôi lắng nghe và chăm sóc tận tình để bạn luôn cảm thấy như ở nhà.',
  },
];

const NEW_VALUE_TEMPLATE = { title: 'Giá trị mới', desc: 'Mô tả giá trị mới…' };

export const AboutEditorialCardsConfig = {
  type: 'AboutEditorialCards',
  label: '02 · Giới thiệu Editorial 3 Giá trị',
  category: '03_about',
  defaultProps: {
    sectionId: 'about',
    eyebrow: 'Câu chuyện của chúng tôi',
    heading: 'Nơi mỗi bữa ăn là một kỷ niệm đẹp',
    intro:
      'Từ một quán ăn gia đình nhỏ năm 2010, chúng tôi lớn lên cùng tình yêu của thực khách. Ba giá trị dưới đây là kim chỉ nam cho mọi món ăn và cách phục vụ của nhà hàng.',
    heroImage: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600&q=80',
    values: DEFAULT_VALUES,
    ctaLabel: 'Khám phá thực đơn',
    ctaHref: '#menu',
    accentColor: '#b45309',
    backgroundColor: '#fffbeb',
    textColor: '#292524',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ', type: 'text' },
    { key: 'heading', label: 'Tiêu đề', type: 'text' },
    { key: 'intro', label: 'Đoạn giới thiệu phụ', type: 'textarea' },
    { key: 'heroImage', label: 'Ảnh bìa lớn', type: 'image' },
    {
      key: 'values',
      label: 'Danh sách giá trị cốt lõi',
      type: 'cardList',
      fields: [
        { key: 'title', label: 'Tiêu đề thẻ', type: 'text' },
        { key: 'desc', label: 'Mô tả thẻ', type: 'textarea' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút bấm', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút bấm', type: 'text' },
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

export default function AboutEditorialCards(props) {
  let {
    sectionId,
    eyebrow = '',
    heading = '',
    intro = '',
    heroImage = '',
    ctaLabel = '',
    ctaHref = '#menu',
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
    { accentColor: '#b45309', backgroundColor: '#fffbeb', textColor: '#292524' }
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

  const { items: values, addCard, removeCard } = useCanvasCardList({
    propKey: 'values',
    resolvedProps: props,
    defaultItems: DEFAULT_VALUES,
    newItemTemplate: NEW_VALUE_TEMPLATE,
  });

  return (
    <section
      id={__sectionId}
      className="w-full px-4 py-12 sm:px-6 sm:py-16"
      style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP, backgroundColor, color: textColor }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.04}>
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
            delay={0.12}
            className="mt-4 text-balance text-2xl font-extrabold leading-snug sm:text-4xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
          {intro && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.2}
              className="mt-4 text-pretty text-sm leading-relaxed opacity-85 sm:text-base"
              style={{ color: subtitleColor }}
            >
              {intro}
            </ScrollReveal>
          )}
        </div>

        {heroImage && (
          <ImageMaskReveal
            src={heroImage}
            alt={heading}
            direction="center"
            hoverZoom
            className="rounded-3xl shadow-xl"
            imgClassName="h-64 w-full object-cover sm:h-[380px]"
          />
        )}

        {values.length > 0 && (
          <StaggerContainer stagger={0.1} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((value, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <StaggerItem key={idx}>
                  <HoverLiftCard
                    className="group relative h-full rounded-2xl border p-6 shadow-sm sm:p-7"
                    style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá thẻ giá trị "${value.title || idx + 1}"`}
                      onClick={() => removeCard(idx)}
                    />
                    <div
                      className="agy-icon-micro mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl shadow"
                      style={{ backgroundColor: accentColor, color: badgeTextColor }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold" style={{ color: cardTitleColor }}>
                      {value.title}
                    </h3>
                    {value.desc && (
                      <p className="mt-2 text-pretty text-sm leading-relaxed opacity-85" style={{ color: cardTextColor }}>
                        {value.desc}
                      </p>
                    )}
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ giá trị cốt lõi"
          isEmpty={values.length === 0}
          onClick={() => addCard()}
        />

        {ctaLabel && (
          <ScrollReveal direction="up" delay={0.24} className="mt-8 text-center">
            <ShineButton
              href={ctaHref}
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-lg no-underline"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </ShineButton>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
