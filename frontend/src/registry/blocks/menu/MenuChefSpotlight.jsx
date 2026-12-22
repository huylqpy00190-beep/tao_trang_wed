import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Flame, Wine, ArrowRight, Sparkles } from 'lucide-react';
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
  ImageMaskReveal,
  ScrollReveal,
  ShineButton,
  SPRING_SNAPPY,
  StaggerContainer,
  StaggerItem,
  useBuilderMotionMode,
} from '../../../components/motion/index.js';

const DEFAULT_SIGNATURES = [
  {
    name: 'Tôm Hùm Bông Nướng Bơ Nhím Biển',
    tag: 'Best Seller #1',
    origin: 'Tôm hùm Nha Trang 1.1kg · Sốt Uni Nhật',
    price: '1.350.000đ',
    pairing: 'Dùng kèm Sauvignon Blanc ướp lạnh 10°C',
    desc: 'Thịt tôm hùm săn ngọt nướng trên lửa than hồng, phủ lớp bơ nhím biển béo ngậy và lá hương thảo tươi.',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Thăn Nội Bò Wagyu MB7 Đốt Rượu Cognac',
    tag: 'Signature Bếp trưởng',
    origin: 'Bò Wagyu Úc ủ khô 35 ngày · Than Binchotan',
    price: '980.000đ',
    pairing: 'Dùng kèm Cabernet Sauvignon hoặc Malbec',
    desc: 'Áp chảo ở độ chín Medium Rare hồng mọng, đốt rượu Cognac trực tiếp tại bàn cùng sốt nấm Truffle đen.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Cua Hoàng Đế Hấp Rượu Sake Thảo Mộc',
    tag: 'Giới hạn mỗi ngày',
    origin: 'Bể hải sản lạnh 4°C · Rượu Sake Junmai',
    price: '2.450.000đ',
    pairing: 'Dùng kèm Sake Junmai Daiginjo hoặc trà Ô Long',
    desc: 'Hấp cách thủy cùng rượu Sake và gừng non để giữ trọn từng thớ thịt cua trắng muốt, ngọt thanh tự nhiên.',
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Cá Tuyết Đen Áp Chảo Sốt Miso Mật Ong',
    tag: 'Được yêu thích',
    origin: 'Cá tuyết Bắc Đại Tây Dương · Tương Miso ủ 2 năm',
    price: '690.000đ',
    pairing: 'Dùng kèm Chardonnay hoặc Champagne Brut',
    desc: 'Ướp sốt Miso trắng 48 giờ trước khi nướng vàng cạnh, lớp thịt cá mềm tan như bơ trên đầu lưỡi.',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
  },
];

const NEW_SIGNATURE = {
  name: 'Tuyệt phẩm đặc sản mới',
  tag: 'Món mới theo mùa',
  origin: 'Nguyên liệu tuyển chọn trong ngày',
  price: '590.000đ',
  pairing: 'Gợi ý rượu vang hoặc đồ uống dùng kèm',
  desc: 'Mô tả hương vị tinh tế, kỹ thuật chế biến và điểm độc đáo của món ăn này.',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
};

export const MenuChefSpotlightConfig = {
  type: 'MenuChefSpotlight',
  category: '04_menu',
  variantCode: '04 · Bàn Chọn Món Đinh',
  iconName: 'ChefHat',
  label: '04 · Thực Đơn Tương Tác Master–Detail Món Bếp Trưởng',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'TUYỆT PHẨM TỪ BẾP TRƯỞNG',
    heading: 'Chạm để khám phá 4 tác phẩm ẩm thực trứ danh tại {{business.name}}',
    subtitle:
      'Mỗi món ăn kèm theo hồ sơ xuất xứ nguyên liệu, kỹ thuật lửa bếp và gợi ý kết hợp đồ uống từ Sommelier.',
    signatures: DEFAULT_SIGNATURES,
    ctaLabel: 'Đặt bàn thưởng thức món này',
    ctaHref: '#booking',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn tiêu điểm', type: 'text' },
    { key: 'subtitle', label: 'Mô tả dẫn nhập', type: 'textarea' },
    {
      key: 'signatures',
      label: 'Danh sách món đinh tương tác',
      type: 'cardList',
      itemLabel: 'Món đinh',
      addLabel: 'Thêm món đinh',
      titleKey: 'name',
      subtitleKey: 'price',
      defaultItems: DEFAULT_SIGNATURES,
      defaultItem: NEW_SIGNATURE,
      fields: [
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'tag', label: 'Nhãn danh hiệu', type: 'text' },
        { key: 'origin', label: 'Xuất xứ nguyên liệu & Kỹ thuật', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'pairing', label: 'Gợi ý kết hợp rượu / đồ uống', type: 'text' },
        { key: 'desc', label: 'Mô tả hương vị', type: 'textarea' },
        { key: 'image', label: 'Ảnh cận cảnh món ăn', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt món', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt món', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền khung chi tiết món', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền khung chi tiết món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuChefSpotlight(props) {
  const {
    eyebrow = '',
    heading = '',
    subtitle = '',
    ctaLabel = 'Đặt bàn thưởng thức món này',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');

  const { items: signatures, addCard, removeCard } = useCanvasCardList({
    propKey: 'signatures',
    resolvedProps: props,
    defaultItems: DEFAULT_SIGNATURES,
    newItemTemplate: NEW_SIGNATURE,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const spotlightLayoutId = useId();
  const { canHover } = useBuilderMotionMode();
  const safeIdx = signatures.length > 0 ? Math.min(activeIdx, signatures.length - 1) : 0;
  const activeDish = signatures[safeIdx] || DEFAULT_SIGNATURES[0];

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
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.04}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
              >
                <ChefHat className="h-3.5 w-3.5" />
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
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subtitle}
            </ScrollReveal>
          )}
        </div>

        {/* Bố cục Master–Detail: Cột trái danh sách chọn món đánh số | Cột phải Sân khấu chi tiết món */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Cột trái: Danh sách chọn món tương tác */}
          <div className="lg:col-span-5">
            <StaggerContainer stagger={0.075} className="space-y-3">
              {signatures.map((dish, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <StaggerItem key={idx}>
                    <HoverLiftCard
                      lift={3}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setActiveIdx(idx);
                      }}
                      className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border p-4 transition-all cursor-pointer"
                      style={{
                        backgroundColor: theme.cardBgColor,
                        borderColor: isSelected ? theme.accentColor : theme.cardBorderColor,
                        boxShadow: isSelected ? `0 0 0 2px ${theme.accentColor}` : undefined,
                      }}
                    >
                      {isSelected && canHover && (
                        <motion.span
                          layoutId={`chef-spotlight-bar-${spotlightLayoutId}`}
                          transition={SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-y-2 left-1 w-1 rounded-full"
                          style={{ backgroundColor: theme.accentColor }}
                        />
                      )}
                      <CanvasCardDeleteButton
                        title={`Xoá món ${dish.name || idx + 1}`}
                        onClick={() => removeCard(idx)}
                      />
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span
                          className="agy-icon-micro flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-black"
                          style={{
                            backgroundColor: isSelected
                              ? theme.badgeBgColor
                              : theme.isDarkCardBg
                                ? 'rgba(255,255,255,0.06)'
                                : '#f1f5f9',
                            color: isSelected ? theme.badgeTextColor : theme.cardTitleColor,
                          }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          {dish.tag && (
                            <div
                              className="text-[10px] font-bold uppercase tracking-wider"
                              style={{ color: theme.priceColor }}
                            >
                              {dish.tag}
                            </div>
                          )}
                          <div
                            className="mt-0.5 text-sm font-extrabold leading-snug sm:text-base"
                            style={{ color: theme.cardTitleColor }}
                          >
                            {dish.name}
                          </div>
                        </div>
                      </div>

                      {dish.price && (
                        <div
                          className="shrink-0 whitespace-nowrap text-sm font-black transition-transform duration-200 group-hover:scale-105"
                          style={{ color: theme.priceColor }}
                        >
                          {dish.price}
                        </div>
                      )}
                    </HoverLiftCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <CanvasAddCardBar
              label="Thêm món đinh Bếp trưởng"
              isEmpty={signatures.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />
          </div>

          {/* Cột phải: Sân khấu trưng bày cận cảnh món đang chọn */}
          {activeDish && (
            <ScrollReveal
              direction="right"
              delay={0.14}
              className="overflow-hidden rounded-3xl border shadow-2xl lg:col-span-7"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              <div key={safeIdx} className="agy-tab-swap">
                {activeDish.image && (
                  <div className="relative h-72 w-full sm:h-96">
                    <ImageMaskReveal
                      src={activeDish.image}
                      alt={activeDish.name}
                      direction="up"
                      hoverZoom
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                    {activeDish.tag && (
                      <span
                        className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-lg"
                        style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {activeDish.tag}
                      </span>
                    )}
                  </div>
                )}

                <div className="space-y-5 p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3
                      className="font-serif text-2xl font-bold sm:text-3xl"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {activeDish.name}
                    </h3>
                    {activeDish.price && (
                      <span
                        className="text-xl font-black sm:text-2xl"
                        style={{ color: theme.priceColor }}
                      >
                        {activeDish.price}
                      </span>
                    )}
                  </div>

                  {activeDish.desc && (
                    <p className="text-sm leading-relaxed sm:text-base" style={{ color: theme.cardTextColor }}>
                      {activeDish.desc}
                    </p>
                  )}

                  <div
                    className="grid grid-cols-1 gap-3 border-t pt-4 sm:grid-cols-2"
                    style={{ borderColor: theme.cardBorderColor }}
                  >
                    {activeDish.origin && (
                      <div className="group flex items-start gap-2.5 text-xs sm:text-sm">
                        <Flame
                          className="agy-icon-micro mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: theme.accentColor }}
                        />
                        <div>
                          <div className="font-bold" style={{ color: theme.cardTitleColor }}>
                            Nguyên liệu & Lửa bếp
                          </div>
                          <div style={{ color: theme.cardTextColor }}>{activeDish.origin}</div>
                        </div>
                      </div>
                    )}

                    {activeDish.pairing && (
                      <div className="group flex items-start gap-2.5 text-xs sm:text-sm">
                        <Wine
                          className="agy-icon-micro mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: theme.accentColor }}
                        />
                        <div>
                          <div className="font-bold" style={{ color: theme.cardTitleColor }}>
                            Gợi ý Pairing
                          </div>
                          <div style={{ color: theme.cardTextColor }}>{activeDish.pairing}</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {ctaLabel && (
                    <div className="pt-2">
                      <ShineButton
                        href={ctaHref}
                        onClick={handleAnchorClick}
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-md no-underline"
                        style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                      >
                        <span>{ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </ShineButton>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
