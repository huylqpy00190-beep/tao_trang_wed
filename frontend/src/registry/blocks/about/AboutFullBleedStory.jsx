import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { useCanvasCardList, CanvasCardDeleteButton, CanvasAddCardBar } from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  AnimatedCounter,
  DualArrow,
  ImageMaskReveal,
  Pressable,
  ScrollReveal,
  ScrollWordReveal,
  ShineButton,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';

const DEFAULT_STATS = [
  { value: '15+', label: 'Năm hoạt động' },
  { value: '120+', label: 'Món trong thực đơn' },
  { value: '50k+', label: 'Thực khách hài lòng' },
];

const NEW_STAT_TEMPLATE = { value: '0', label: 'Chỉ số mới' };

export const AboutFullBleedStoryConfig = {
  type: 'AboutFullBleedStory',
  label: '03 · Giới thiệu Full-bleed Tuyên ngôn',
  category: '03_about',
  defaultProps: {
    sectionId: 'about',
    eyebrow: 'Tuyên ngôn ẩm thực',
    heading: 'Ăn ngon – Sống trọn khoảnh khắc',
    quote:
      'Chúng tôi tin rằng một bữa ăn ngon không chỉ làm đầy chiếc bụng, mà còn làm ấm lòng người. Từ nguyên liệu sạch, bàn tay người bếp đến nụ cười khi phục vụ — tất cả đều là tình yêu gửi trọn trong từng món ăn.',
    founderName: 'Chị Hương Trần',
    founderRole: 'Chủ nhà hàng & Người viết thực đơn',
    backgroundImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=80',
    primaryCtaLabel: 'Xem thực đơn',
    primaryCtaHref: '#menu',
    secondaryCtaLabel: 'Đặt bàn ngay',
    secondaryCtaHref: '#booking',
    stats: DEFAULT_STATS,
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ', type: 'text' },
    { key: 'heading', label: 'Tiêu đề', type: 'text' },
    { key: 'quote', label: 'Đoạn tuyên ngôn / câu chuyện', type: 'textarea' },
    { key: 'founderName', label: 'Tên người sáng lập', type: 'text' },
    { key: 'founderRole', label: 'Chức danh', type: 'text' },
    { key: 'backgroundImage', label: 'Ảnh nền toàn khối', type: 'image' },
    {
      key: 'stats',
      label: 'Danh sách chỉ số nổi bật',
      type: 'cardList',
      fields: [
        { key: 'value', label: 'Con số', type: 'text' },
        { key: 'label', label: 'Nhãn chỉ số', type: 'text' },
      ],
    },
    { key: 'primaryCtaLabel', label: 'Nhãn nút chính', type: 'text' },
    { key: 'primaryCtaHref', label: 'Liên kết nút chính', type: 'text' },
    { key: 'secondaryCtaLabel', label: 'Nhãn nút phụ', type: 'text' },
    { key: 'secondaryCtaHref', label: 'Liên kết nút phụ', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'secondaryButtonBgColor', label: 'Nền nút phụ', type: 'color', group: 'featuredButton' },
    { key: 'secondaryButtonTextColor', label: 'Chữ nút phụ', type: 'color', group: 'featuredButton' },
  ],
};

export default function AboutFullBleedStory(props) {
  let {
    sectionId,
    eyebrow = '',
    heading = '',
    quote = '',
    founderName = '',
    founderRole = '',
    backgroundImage = '',
    primaryCtaLabel = '',
    primaryCtaHref = '#menu',
    secondaryCtaLabel = '',
    secondaryCtaHref = '#booking',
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
    { accentColor: '#f59e0b', backgroundColor: '#0f172a', textColor: '#f8fafc' }
  );
  accentColor = __theme.accentColor;
  primaryColor = __theme.primaryColor;
  backgroundColor = __theme.backgroundColor;
  bgColor = __theme.backgroundColor;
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

  const { items: stats, addCard, removeCard } = useCanvasCardList({
    propKey: 'stats',
    resolvedProps: props,
    defaultItems: DEFAULT_STATS,
    newItemTemplate: NEW_STAT_TEMPLATE,
  });

  return (
    <section
      id={__sectionId}
      className="relative w-full overflow-hidden bg-slate-950 px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor,
        color: textColor,
      }}
    >
      {backgroundImage && (
        <ImageMaskReveal
          src={backgroundImage}
          alt=""
          direction="center"
          hoverZoom={false}
          className="pointer-events-none absolute inset-0"
          imgClassName="h-full w-full object-cover"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/70 to-slate-950/90" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {eyebrow && (
          <ScrollReveal
            as="span"
            direction="up"
            delay={0.05}
            className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
            style={{ backgroundColor: badgeBgColor, color: badgeTextColor }}
          >
            {eyebrow}
          </ScrollReveal>
        )}
        <ScrollReveal
          as="h2"
          direction="up"
          delay={0.14}
          className="mt-5 text-balance text-3xl font-extrabold leading-tight sm:text-5xl"
          style={{ color: titleColor }}
        >
          {heading}
        </ScrollReveal>
        {quote && (
          <ScrollWordReveal
            as="p"
            text={quote}
            className="mt-5 max-w-3xl text-pretty text-base leading-relaxed sm:text-lg"
            style={{ color: subtitleColor }}
          />
        )}
        {founderName && (
          <ScrollReveal direction="up" delay={0.26} className="mt-6">
            <div className="text-base font-bold" style={{ color: titleColor }}>
              {founderName}
            </div>
            {founderRole && (
              <div className="mt-0.5 text-sm opacity-80" style={{ color: subtitleColor }}>
                {founderRole}
              </div>
            )}
          </ScrollReveal>
        )}

        {(primaryCtaLabel || secondaryCtaLabel) && (
          <ScrollReveal
            direction="up"
            delay={0.34}
            className="mt-9 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
          >
            {primaryCtaLabel && (
              <ShineButton
                href={primaryCtaHref}
                style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold shadow-lg transition-shadow duration-300 hover:shadow-2xl no-underline"
              >
                <span>{primaryCtaLabel}</span>
                <DualArrow icon={ArrowRight} className="h-4 w-4" />
              </ShineButton>
            )}
            {secondaryCtaLabel && (
              <Pressable
                href={secondaryCtaHref}
                style={{
                  backgroundColor: secondaryButtonBgColor,
                  color: secondaryButtonTextColor,
                  borderColor: secondaryButtonTextColor,
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-7 py-3.5 text-sm font-bold backdrop-blur-sm no-underline"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {secondaryCtaLabel}
              </Pressable>
            )}
          </ScrollReveal>
        )}

        {stats.length > 0 && (
          <StaggerContainer
            stagger={0.12}
            className={`mt-12 grid w-full max-w-2xl gap-4 border-t border-white/15 pt-8 sm:mt-14 sm:gap-6 ${
              stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'
            }`}
          >
            {stats.map((stat, idx) => (
              <StaggerItem key={idx} className="relative min-w-0 text-center">
                <CanvasCardDeleteButton
                  title={`Xoá chỉ số "${stat.label || idx + 1}"`}
                  onClick={() => removeCard(idx)}
                />
                <div className="break-words text-2xl font-black sm:text-4xl" style={{ color: accentColor }}>
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="mt-1 break-words text-[11px] font-medium uppercase tracking-wider opacity-85 sm:text-xs" style={{ color: subtitleColor }}>
                  {stat.label}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          dark
          label="Thêm chỉ số nổi bật"
          isEmpty={stats.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
