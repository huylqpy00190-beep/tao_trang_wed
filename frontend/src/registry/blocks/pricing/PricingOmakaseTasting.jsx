import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Wine, Sun, Moon, ArrowRight } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';
import {
  HoverLiftCard,
  ScrollReveal,
  ShineButton,
  SPRING_SNAPPY,
  StaggerContainer,
  StaggerItem,
  useBuilderMotionMode,
} from '../../../components/motion/index.js';

const DEFAULT_COURSES = [
  {
    step: 'Chương 01 · Amuse-Bouche',
    dishName: 'Hàu Pháp Fine de Claire & Trứng Cá Hồi Ikura',
    desc: 'Dùng lạnh cùng đá bào giấm Yuzu và lá tía tô non đánh thức vị giác.',
    tierTag: 'Phục vụ cả Trưa & Tối',
  },
  {
    step: 'Chương 02 · Súp Nóng',
    dishName: 'Súp Bào Ngư Nấm Matsutake Hầm Chậm',
    desc: 'Nước dùng trong vắt hầm 24 giờ cùng táo đỏ và sò điệp khô Hokkaido.',
    tierTag: 'Phục vụ cả Trưa & Tối',
  },
  {
    step: 'Chương 03 · Hải Sản Biển Sâu',
    dishName: 'Tôm Hùm Bông Nướng Bơ Thảo Mộc & Măng Tây Trắng',
    desc: 'Tôm hùm sống nướng than Binchotan, rưới sốt Bisque cô đặc.',
    tierTag: 'Đặc quyền Set Tối Thượng Hạng',
  },
  {
    step: 'Chương 04 · Món Chính Lửa Than',
    dishName: 'Thăn Nội Bò Wagyu MB7 hoặc Cá Tuyết Đen Sốt Miso',
    desc: 'Thực khách tùy chọn món chính theo khẩu vị cùng khoai tây nghiền Truffle.',
    tierTag: 'Phục vụ cả Trưa & Tối',
  },
  {
    step: 'Chương 05 · Tráng Miệng & Trà',
    dishName: 'Bánh Mousse Chanh Dây Vàng 24K & Trà Ô Long Nướng',
    desc: 'Khép lại bữa tiệc bằng vị chua thanh nhẹ và hương trà ấm dịu.',
    tierTag: 'Phục vụ cả Trưa & Tối',
  },
];

const NEW_COURSE = {
  step: 'Chương mới · Món theo mùa',
  dishName: 'Tên món trong hành trình Tasting',
  desc: 'Mô tả nguyên liệu và cảm hứng chế biến của chương ẩm thực này.',
  tierTag: 'Phục vụ cả Trưa & Tối',
};

function normalizeCourseItem(item = {}, idx = 0) {
  const fallback = DEFAULT_COURSES[idx % DEFAULT_COURSES.length] || DEFAULT_COURSES[0];
  return {
    ...item,
    step: item.step || item.courseTag || fallback.step,
    dishName: item.dishName || item.name || fallback.dishName,
    desc:
      item.desc ||
      (item.menuFlow ? String(item.menuFlow).split('|').map((s) => s.trim()).join(' · ') : '') ||
      fallback.desc,
    tierTag: item.tierTag || item.wineAddon || fallback.tierTag,
  };
}

export const PricingOmakaseTastingConfig = {
  type: 'PricingOmakaseTasting',
  category: '06_pricing',
  variantCode: '04 · Tờ Thực Đơn Trưa/Tối',
  iconName: 'Crown',
  label: '04 · Bảng Giá Tờ Thực Đơn Tasting Chuyển Đổi Ca Trưa / Tối',
  isContainer: false,
  defaultProps: {
    sectionId: 'pricing',
    eyebrow: 'TASTING MENU THEO CHƯƠNG',
    heading: 'Trải nghiệm hành trình 5 chương mỹ vị tại {{business.name}}',
    subtitle:
      'Chuyển đổi giữa Set Bữa Trưa Tinh Tuyển và Set Bữa Tối Thượng Hạng để xem mức giá theo từng khung giờ.',
    lunchLabel: 'Set Trưa Tinh Tuyển (4 Chương)',
    lunchPrice: '790.000đ',
    lunchTime: '11:00 – 14:00 (Thứ 2 – Chủ Nhật)',
    dinnerLabel: 'Set Tối Thượng Hạng (Đủ 5 Chương)',
    dinnerPrice: '1.490.000đ',
    dinnerTime: '17:30 – 22:00 ( Bao gồm Tôm Hùm Bông )',
    winePairingLabel: 'Kết hợp 03 ly Rượu Vang Sommelier (+390.000đ / khách)',
    courses: DEFAULT_COURSES,
    ctaLabel: 'Đặt bàn Tasting Menu',
    ctaHref: '#booking',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn Tasting', type: 'text' },
    { key: 'subtitle', label: 'Mô tả dẫn nhập', type: 'textarea' },
    { key: 'lunchLabel', label: 'Tên gói Ca Trưa', type: 'text' },
    { key: 'lunchPrice', label: 'Giá gói Ca Trưa / khách', type: 'text' },
    { key: 'lunchTime', label: 'Khung giờ áp dụng Ca Trưa', type: 'text' },
    { key: 'dinnerLabel', label: 'Tên gói Ca Tối', type: 'text' },
    { key: 'dinnerPrice', label: 'Giá gói Ca Tối / khách', type: 'text' },
    { key: 'dinnerTime', label: 'Khung giờ áp dụng Ca Tối', type: 'text' },
    { key: 'winePairingLabel', label: 'Nhãn tùy chọn Wine Pairing', type: 'text' },
    {
      key: 'courses',
      label: 'Danh sách các chương món ăn trên Tờ Thực Đơn',
      type: 'cardList',
      itemLabel: 'Chương món',
      addLabel: 'Thêm chương món',
      titleKey: 'dishName',
      subtitleKey: 'step',
      defaultItems: DEFAULT_COURSES,
      defaultItem: NEW_COURSE,
      normalizeItem: normalizeCourseItem,
      fields: [
        { key: 'step', label: 'Số thứ tự Chương', type: 'text' },
        { key: 'dishName', label: 'Tên món ăn chính của Chương', type: 'text' },
        { key: 'desc', label: 'Mô tả thành phần & hương vị', type: 'textarea' },
        { key: 'tierTag', label: 'Ghi chú áp dụng (Trưa / Tối)', type: 'text' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt Tasting Menu', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'accentColor', label: 'Màu vàng kim / điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền tờ thực đơn', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền tờ thực đơn', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function PricingOmakaseTasting(props) {
  const {
    eyebrow = '',
    heading = '',
    subtitle = '',
    lunchLabel = 'Set Trưa Tinh Tuyển',
    lunchPrice = '790.000đ',
    lunchTime = '11:00 – 14:00',
    dinnerLabel = 'Set Tối Thượng Hạng',
    dinnerPrice = '1.490.000đ',
    dinnerTime = '17:30 – 22:00',
    winePairingLabel = '',
    ctaLabel = 'Đặt bàn Tasting Menu',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'pricing');

  const { items: courses, addCard, removeCard } = useCanvasCardList({
    propKey: 'courses',
    resolvedProps: props,
    defaultItems: DEFAULT_COURSES,
    newItemTemplate: NEW_COURSE,
    normalizeItem: normalizeCourseItem,
  });

  const [shift, setShift] = useState('dinner');
  const [withWine, setWithWine] = useState(false);
  const shiftSwitchId = useId();
  const { canHover } = useBuilderMotionMode();

  const isDinner = shift === 'dinner';
  const activePrice = isDinner ? dinnerPrice : lunchPrice;
  const activeLabel = isDinner ? dinnerLabel : lunchLabel;
  const activeTime = isDinner ? dinnerTime : lunchTime;

  return (
    <section
      id={resolvedSectionId}
      className="w-full px-4 py-14 sm:px-6 sm:py-20"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header & Bộ công tắc chuyển Ca Trưa / Ca Tối */}
        <div className="text-center space-y-4">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.04}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
              >
                <Crown className="h-3.5 w-3.5" />
                {eyebrow}
              </span>
            </ScrollReveal>
          )}
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.12}
            className="font-serif text-balance text-2xl font-bold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </ScrollReveal>
          {subtitle && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.2}
              className="mx-auto max-w-2xl text-sm sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subtitle}
            </ScrollReveal>
          )}

          {/* Switch Ca Trưa <-> Ca Tối với active pill trượt mượt */}
          <ScrollReveal direction="up" delay={0.26} className="pt-2">
            <div
              className="grid w-full grid-cols-1 gap-1.5 rounded-2xl border p-1.5 sm:inline-grid sm:w-auto sm:grid-cols-2"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              <button
                type="button"
                onClick={() => setShift('lunch')}
                className="relative inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm cursor-pointer"
                style={{
                  backgroundColor: !isDinner ? (canHover ? 'transparent' : theme.buttonBgColor) : 'transparent',
                  color: !isDinner ? theme.buttonTextColor : theme.cardTitleColor,
                }}
              >
                {!isDinner && canHover && (
                  <motion.span
                    layoutId={`omakase-shift-${shiftSwitchId}`}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-xl shadow"
                    style={{ backgroundColor: theme.buttonBgColor }}
                  />
                )}
                <Sun className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10">Ca Trưa · {lunchPrice}</span>
              </button>
              <button
                type="button"
                onClick={() => setShift('dinner')}
                className="relative inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm cursor-pointer"
                style={{
                  backgroundColor: isDinner ? (canHover ? 'transparent' : theme.buttonBgColor) : 'transparent',
                  color: isDinner ? theme.buttonTextColor : theme.cardTitleColor,
                }}
              >
                {isDinner && canHover && (
                  <motion.span
                    layoutId={`omakase-shift-${shiftSwitchId}`}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-xl shadow"
                    style={{ backgroundColor: theme.buttonBgColor }}
                  />
                )}
                <Moon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10">Ca Tối · {dinnerPrice}</span>
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Tờ Thực Đơn Fine Dining đóng khung viền đôi đối xứng + Shimmer tinh tế */}
        <ScrollReveal direction="up" delay={0.18}>
          <HoverLiftCard
            lift={5}
            className="agy-featured-shimmer rounded-3xl border-2 p-6 shadow-2xl sm:p-10"
            style={{
              backgroundColor: theme.cardBgColor,
              borderColor: theme.accentColor,
              '--featured-glow': theme.accentColor,
            }}
          >
            {/* Đầu tờ Menu */}
            <div
              key={shift}
              className="agy-tab-swap flex flex-col items-center justify-between gap-4 border-b pb-6 text-center sm:flex-row sm:text-left"
              style={{ borderColor: theme.cardBorderColor }}
            >
              <div>
                <div
                  className="text-xs font-extrabold uppercase tracking-widest"
                  style={{ color: theme.priceColor }}
                >
                  {activeTime}
                </div>
                <h3
                  className="mt-1 font-serif text-xl font-bold sm:text-2xl"
                  style={{ color: theme.cardTitleColor }}
                >
                  {activeLabel}
                </h3>
              </div>

              <div className="text-center sm:text-right">
                <div className="font-serif text-3xl font-black" style={{ color: theme.priceColor }}>
                  {activePrice}
                </div>
                <div className="text-xs font-medium" style={{ color: theme.cardTextColor }}>
                  / Thực khách {withWine ? '(+ Wine Pairing)' : '(Chưa gồm VAT)'}
                </div>
              </div>
            </div>

            {/* Tiến trình từng chương món ăn */}
            <StaggerContainer stagger={0.075} className="divide-y py-4" style={{ borderColor: theme.cardBorderColor }}>
              {courses.map((course, idx) => (
                <StaggerItem
                  key={idx}
                  className="group relative flex flex-col justify-between gap-2 py-5 transition-colors duration-200 sm:flex-row sm:items-start sm:gap-6"
                  style={{ borderColor: theme.cardBorderColor }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá ${course.step || idx + 1}`}
                    onClick={() => removeCard(idx)}
                  />

                  <div className="sm:w-48 shrink-0">
                    <div
                      className="font-mono text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: theme.priceColor }}
                    >
                      {course.step}
                    </div>
                    {course.tierTag && (
                      <div
                        className="mt-1 text-[11px] font-medium"
                        style={{ color: theme.cardTextColor }}
                      >
                        {course.tierTag}
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div
                      className="font-serif text-lg font-bold transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {course.dishName}
                    </div>
                    {course.desc && (
                      <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: theme.cardTextColor }}>
                        {course.desc}
                      </p>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <CanvasAddCardBar
              label="Thêm chương món vào Tờ Tasting Menu"
              isEmpty={courses.length === 0}
              dark={theme.isDarkCardBg}
              onClick={() => addCard()}
            />

            {/* Tuỳ chọn Wine Pairing & Nút Đặt Bàn */}
            <div
              className="mt-4 flex flex-col items-stretch justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
              style={{ borderColor: theme.cardBorderColor }}
            >
              {winePairingLabel && (
                <button
                  type="button"
                  onClick={() => setWithWine((v) => !v)}
                  className="group inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-left text-xs font-bold transition-all cursor-pointer"
                  style={{
                    borderColor: withWine ? theme.accentColor : theme.cardBorderColor,
                    backgroundColor: withWine ? theme.badgeBgColor : 'transparent',
                    color: withWine ? theme.badgeTextColor : theme.cardTitleColor,
                  }}
                >
                  <Wine className="agy-icon-micro h-4 w-4 shrink-0" />
                  <span>{winePairingLabel}</span>
                </button>
              )}

              {ctaLabel && (
                <ShineButton
                  href={ctaHref}
                  onClick={handleAnchorClick}
                  periodic
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-lg no-underline"
                  style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </ShineButton>
              )}
            </div>
          </HoverLiftCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
