import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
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
  ScrollReveal,
  ShineButton,
  useBuilderMotionMode,
  withAlpha,
} from '../../../components/motion/index.js';
import './menusMotion.css';

const DEFAULT_ASIAN_SIGNATURES = [
  {
    name: 'Chả Cá Lăng Sông Đà Nướng Nghệ & Thì Là Non',
    badge: 'Di Sản Bắc Bộ',
    price: '385.000đ',
    desc: 'Cá lăng ướp riềng mẻ nghệ tươi nướng trên than hoa, phục vụ tại bàn cùng bún rối và mắm tôm đánh sủi.',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Cơm Chiên Cua Cà Mau Nấu Nồi Đất & Trứng Cá Chuồn',
    badge: 'Chef Signature',
    price: '440.000đ',
    desc: 'Hạt cơm ST25 săn tơi áp đáy nồi đất giòn rụm, quyện thịt càng cua tươi ngọt và gạch cua chưng hành phi.',
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Thăn Bò Nướng Thảo Mộc Tây Bắc & Sốt Hạt Mắc Khén',
    badge: 'Đương Đại',
    price: '590.000đ',
    desc: 'Bò mềm mọng ướp hạt dổi rừng, nướng khói quế chi dùng kèm măng trúc non áp chảo bơ tỏi.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85',
  },
];

const DEFAULT_CLASSIC_DISHES = [
  {
    group: 'Khai Vị & Cuốn Thanh Tao',
    name: 'Gỏi Bưởi Hồng Tôm Sú Biển & Dừa Nướng Giòn',
    price: '215.000đ',
    desc: 'Tép bưởi Da Xanh mọng nước trộn tôm sú hấp nước dừa xiêm, rau răm và nước mắm kẹo tắc.',
  },
  {
    group: 'Khai Vị & Cuốn Thanh Tao',
    name: 'Há Cảo Tôm Hùm & Sò Điệp Khói Trà Ô Long',
    price: '265.000đ',
    desc: 'Vỏ bột trong suốt gói thủ công 18 nếp gấp, xông hương lá trà Ô Long Bảo Lộc ngay trong xửng tre.',
  },
  {
    group: 'Khai Vị & Cuốn Thanh Tao',
    name: 'Súp Bào Ngư Nấm Đông Cô Hầm Gà Ác Thảo Mộc',
    price: '340.000đ',
    desc: 'Nước dùng trong vắt ninh 12 giờ cùng kỷ tử, táo đỏ và bào ngư tươi giòn ngọt.',
  },
  {
    group: 'Món Chính & Lửa Bếp Việt',
    name: 'Vịt Quay Da Giòn Ướp Ngũ Vị & Bánh Bao Lá Dứa',
    price: '480.000đ',
    desc: 'Vịt ủ gió 24 giờ quay lò gạch da giòn tan như pha lê, chấm tương hoisin mận chín nhà làm.',
  },
  {
    group: 'Món Chính & Lửa Bếp Việt',
    name: 'Tôm Càng Xanh Nướng Muối Hồng & Sốt Trứng Muối',
    price: '560.000đ',
    desc: 'Tôm càng sông chẻ đôi nướng than hồng giữ trọn gạch son béo ngậy quyện lá cà ri giòn.',
  },
  {
    group: 'Món Chính & Lửa Bếp Việt',
    name: 'Chè Sen Nhãn Lồng Hưng Yên & Thạch Hoa Nhài Lạnh',
    price: '125.000đ',
    desc: 'Hạt sen bở tơi lồng trong cùi nhãn dày giòn ngọt, ướp hương hoa nhài tươi thanh khiết.',
  },
];

const NEW_SIGNATURE_SLIDE = {
  name: 'Món Signature Á Đông Mới',
  badge: 'Chef Signature',
  price: '420.000đ',
  desc: 'Kết hợp nguyên liệu bản địa tuyển chọn và kỹ nghệ trình bày đương đại tinh tế.',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
};

const NEW_CLASSIC_ROW = {
  group: 'Món Chính & Lửa Bếp Việt',
  name: 'Món Mỹ Vị Truyền Thống Mới',
  price: '280.000đ',
  desc: 'Chế biến công phu giữ trọn hồn cốt gia vị Việt và Á Đông.',
};

function normalizeSigSlide(item = {}, idx = 0) {
  const fb = DEFAULT_ASIAN_SIGNATURES[idx % DEFAULT_ASIAN_SIGNATURES.length];
  return {
    ...item,
    name: item.name || fb.name,
    badge: item.badge || item.tag || fb.badge,
    price: item.price || item.unit || fb.price,
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

function normalizeClassicRow(item = {}, idx = 0) {
  const fb = DEFAULT_CLASSIC_DISHES[idx % DEFAULT_CLASSIC_DISHES.length];
  return {
    ...item,
    group: item.group || item.category || fb.group,
    name: item.name || fb.name,
    price: item.price || item.unit || fb.price,
    desc: item.desc || item.detail || fb.desc,
  };
}

export const MenuAsianFusionConfig = {
  type: 'MenuAsianFusion',
  category: '04_menu',
  variantCode: '10 · Asian Fusion',
  iconName: 'GalleryHorizontal',
  label: '10 · Modern Vietnamese & Asian Fusion (Silk Stage & Chapter Scroll)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'MỸ VỊ ĐÔNG DƯƠNG · SILK & BAMBOO CULINARY',
    heading: 'Cuộn Lụa Tôn Vinh Món Đinh & Sổ Thực Đơn Đông Dương',
    subheading:
      'Chuyển từng cuộn tranh món Signature ở sân khấu phía trên và chọn chương món trong cuốn thực đơn di sản bên dưới.',
    signatures: DEFAULT_ASIAN_SIGNATURES,
    menuList: DEFAULT_CLASSIC_DISHES,
    ctaLabel: 'Đặt bàn phòng tiệc Đông Dương',
    ctaHref: '#booking',
    backgroundColor: '#131b18',
    textColor: '#f5efe6',
    accentColor: '#d6a354',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả triết lý ẩm thực', type: 'textarea' },
    {
      key: 'signatures',
      label: 'Sân khấu Cuộn Lụa Signature (Chuyển slide ngang)',
      type: 'cardList',
      itemLabel: 'Cuộn Signature',
      addLabel: 'Thêm món lên Cuộn Lụa',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_ASIAN_SIGNATURES,
      defaultItem: NEW_SIGNATURE_SLIDE,
      normalizeItem: normalizeSigSlide,
      fields: [
        { key: 'name', label: 'Tên món Signature', type: 'text' },
        { key: 'badge', label: 'Huy hiệu ánh kim (VD: Di sản Bắc Bộ)', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'desc', label: 'Câu chuyện & hương vị món', type: 'textarea' },
        { key: 'image', label: 'Ảnh toàn cảnh món Signature', type: 'image' },
      ],
    },
    {
      key: 'menuList',
      label: 'Sổ thực đơn phân chương (Phía dưới)',
      type: 'cardList',
      itemLabel: 'Món thực đơn',
      addLabel: 'Thêm món vào chương',
      titleKey: 'name',
      subtitleKey: 'price',
      defaultItems: DEFAULT_CLASSIC_DISHES,
      defaultItem: NEW_CLASSIC_ROW,
      normalizeItem: normalizeClassicRow,
      fields: [
        { key: 'group', label: 'Tên Chương món (VD: Khai Vị & Cuốn Di Sản)', type: 'text' },
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'desc', label: 'Mô tả nguyên liệu', type: 'textarea' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền xanh ngọc trầm', type: 'color' },
    { key: 'textColor', label: 'Màu chữ lụa sáng', type: 'color' },
    { key: 'accentColor', label: 'Màu đồng ánh kim', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền khung Cuộn Lụa & Sổ món', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Màu đường viền đồng mảnh', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuAsianFusion(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    ctaLabel = 'Đặt bàn phòng tiệc Đông Dương',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d6a354',
    backgroundColor: '#131b18',
    textColor: '#f5efe6',
    darkCardBgColor: '#1a2521',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const {
    items: signatures,
    addCard: addSignature,
    removeCard: removeSignature,
  } = useCanvasCardList({
    propKey: 'signatures',
    resolvedProps: props,
    defaultItems: DEFAULT_ASIAN_SIGNATURES,
    newItemTemplate: NEW_SIGNATURE_SLIDE,
    normalizeItem: normalizeSigSlide,
  });

  const {
    items: menuList,
    addCard: addClassicRow,
    removeCard: removeClassicRow,
  } = useCanvasCardList({
    propKey: 'menuList',
    resolvedProps: props,
    defaultItems: DEFAULT_CLASSIC_DISHES,
    newItemTemplate: NEW_CLASSIC_ROW,
    normalizeItem: normalizeClassicRow,
  });

  const [slideIdx, setSlideIdx] = useState(0);
  const safeSlideIdx =
    signatures.length > 0 ? ((slideIdx % signatures.length) + signatures.length) % signatures.length : 0;
  const currentSig = signatures[safeSlideIdx] || DEFAULT_ASIAN_SIGNATURES[0];

  // Gom nhóm các chương thực đơn phía dưới
  const indexedClassic = menuList.map((row, originalIndex) => ({ row, originalIndex }));
  const chapterNames = [];
  for (const { row } of indexedClassic) {
    const g = String(row.group || 'Thực Đơn Tuyển Chọn').trim();
    if (!chapterNames.includes(g)) chapterNames.push(g);
  }
  const [activeChapter, setActiveChapter] = useState(chapterNames[0] || '');
  const effectiveChapter = chapterNames.includes(activeChapter)
    ? activeChapter
    : chapterNames[0] || '';

  const activeChapterRows = indexedClassic.filter(
    ({ row }) => String(row.group || 'Thực Đơn Tuyển Chọn').trim() === effectiveChapter
  );

  const bronzeLine = withAlpha(theme.accentColor, 0.34);

  return (
    <section
      id={resolvedSectionId}
      className="relative w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Đông Dương */}
        <ScrollReveal direction="up" className="max-w-3xl">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span style={{ color: theme.accentColor }}>{eyebrow}</span>
            </div>
          )}

          {heading && (
            <h2
              className="mt-3 font-serif text-3xl font-normal leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
          )}

          {subheading && (
            <p
              className="mt-3 max-w-2xl text-sm leading-relaxed opacity-85 text-pretty sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </ScrollReveal>

        {/* Tầng 1: Sân khấu Băng Chuyền 1 Khung Tranh Cuộn Lụa Lớn (Single Panoramic Silk Scroll Stage) */}
        {signatures.length > 0 && (
          <div
            className="relative mt-10 border p-4 sm:p-6"
            style={{
              borderColor: bronzeLine,
              backgroundColor: props.cardBgColor || theme.cardBgColor,
            }}
          >
            {/* Khớp góc kiến trúc Đông Dương */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 h-3.5 w-3.5 border-t border-l"
              style={{ borderColor: theme.accentColor }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 h-3.5 w-3.5 border-t border-r"
              style={{ borderColor: theme.accentColor }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b border-l"
              style={{ borderColor: theme.accentColor }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-2 h-3.5 w-3.5 border-r border-b"
              style={{ borderColor: theme.accentColor }}
            />

            <CanvasCardDeleteButton
              title="Xoá cuộn món Signature đang xem"
              onClick={() => removeSignature(safeSlideIdx)}
            />

            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Khung ảnh mở cuộn lụa ngang + Thanh trúc lướt (Horizontal Silk Unroll) */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border bg-stone-950 lg:col-span-7"
                style={{ borderColor: bronzeLine }}
              >
                {currentSig?.image && (
                  <img
                    key={`${currentSig.image}-${safeSlideIdx}`}
                    src={currentSig.image}
                    alt={currentSig.name}
                    className={`h-full w-full object-cover ${
                      isEditMode ? '' : 'maf-silk-unroll'
                    }`}
                  />
                )}
                {!isEditMode && (
                  <div
                    key={`rod-${safeSlideIdx}`}
                    aria-hidden="true"
                    className="maf-rod-track absolute inset-0"
                  >
                    <span
                      className="block h-full w-1.5 shadow-lg"
                      style={{ backgroundColor: theme.accentColor }}
                    />
                  </div>
                )}
              </div>

              {/* Câu chuyện món Signature & Điều hướng cuộn tranh */}
              <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {currentSig?.badge && (
                      <span
                        className="maf-foil-badge inline-flex items-center whitespace-nowrap border px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.2em]"
                        style={{
                          borderColor: withAlpha(theme.accentColor, 0.7),
                          backgroundColor: withAlpha(theme.accentColor, 0.12),
                          color: theme.accentColor,
                        }}
                      >
                        {currentSig.badge}
                      </span>
                    )}

                    <span
                      className="whitespace-nowrap font-mono text-xs opacity-70"
                      style={{ color: theme.cardTextColor }}
                    >
                      CUỘN {String(safeSlideIdx + 1).padStart(2, '0')} /{' '}
                      {String(signatures.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h3
                    className="mt-3.5 font-serif text-2xl font-normal leading-[1.22] text-balance sm:text-3xl"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {currentSig?.name}
                  </h3>

                  {currentSig?.price && (
                    <div
                      className="mt-2 whitespace-nowrap font-serif text-xl font-bold"
                      style={{ color: theme.priceColor }}
                    >
                      {currentSig.price}
                    </div>
                  )}

                  {currentSig?.desc && (
                    <p
                      className="mt-3 text-xs leading-relaxed opacity-85 text-pretty sm:text-sm"
                      style={{ color: theme.cardTextColor }}
                    >
                      {currentSig.desc}
                    </p>
                  )}
                </div>

                {/* Bộ chọn số thứ tự cuộn tranh + Nút Trái/Phải */}
                <div
                  className="flex items-center justify-between gap-3 border-t pt-4"
                  style={{ borderColor: withAlpha(theme.accentColor, 0.2) }}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    {signatures.map((s, idx) => {
                      const active = idx === safeSlideIdx;
                      return (
                        <button
                          key={`${s.name}-dot-${idx}`}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          className="cursor-pointer whitespace-nowrap border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors"
                          style={{
                            borderColor: active ? theme.accentColor : bronzeLine,
                            backgroundColor: active ? theme.accentColor : 'transparent',
                            color: active ? '#131b18' : theme.cardTitleColor,
                          }}
                        >
                          0{idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Cuộn món trước"
                      onClick={() => setSlideIdx((p) => p - 1)}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors hover:bg-white/5"
                      style={{ borderColor: bronzeLine, color: theme.accentColor }}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Cuộn món kế tiếp"
                      onClick={() => setSlideIdx((p) => p + 1)}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors hover:bg-white/5"
                      style={{ borderColor: bronzeLine, color: theme.accentColor }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm món mới lên Cuộn Lụa Signature"
          isEmpty={signatures.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addSignature()}
        />

        {/* Tầng 2: Sổ Thực Đơn Phân Chương Đông Dương (Tabbed Chapter Scroll) */}
        <div
          className="mt-10 border p-6 sm:p-9"
          style={{
            borderColor: bronzeLine,
            backgroundColor: withAlpha(theme.cardBgColor, 0.52),
          }}
        >
          {/* Thanh chuyển Chương thực đơn */}
          {chapterNames.length > 0 && (
            <div
              className="no-scrollbar flex items-center gap-3 overflow-x-auto border-b pb-4"
              style={{ borderColor: bronzeLine }}
            >
              {chapterNames.map((chName, cIdx) => {
                const selected = chName === effectiveChapter;
                return (
                  <button
                    key={chName}
                    type="button"
                    onClick={() => setActiveChapter(chName)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border px-4 py-2 font-serif text-sm font-semibold transition-all sm:text-base"
                    style={{
                      borderColor: selected ? theme.accentColor : 'transparent',
                      backgroundColor: selected
                        ? withAlpha(theme.accentColor, 0.16)
                        : 'transparent',
                      color: selected ? theme.accentColor : theme.cardTitleColor,
                    }}
                  >
                    <span className="font-mono text-xs opacity-70">0{cIdx + 1}.</span>
                    <span>{chName}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Danh sách món trong Chương đang mở (chia 2 cột thanh thoát không ảnh) */}
          <div
            key={effectiveChapter}
            className="mt-6 grid grid-cols-1 gap-x-12 gap-y-5 md:grid-cols-2"
          >
            {activeChapterRows.map(({ row, originalIndex }) => (
              <div
                key={`classic-${originalIndex}`}
                className="relative border-b pb-4"
                style={{ borderColor: withAlpha(theme.accentColor, 0.15) }}
              >
                <CanvasCardDeleteButton
                  title="Xoá dòng món này"
                  onClick={() => removeClassicRow(originalIndex)}
                />

                <div className="flex items-baseline gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rotate-45"
                    style={{ backgroundColor: theme.accentColor }}
                  />
                  <h4
                    className="font-serif text-base font-semibold leading-[1.24] sm:text-lg"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {row.name}
                  </h4>
                  <span
                    aria-hidden="true"
                    className="hidden min-w-[18px] flex-1 border-b border-dotted opacity-35 sm:inline-block"
                    style={{ borderColor: theme.accentColor }}
                  />
                  {row.price && (
                    <span
                      className="shrink-0 whitespace-nowrap font-serif text-sm font-bold sm:text-base"
                      style={{ color: theme.priceColor }}
                    >
                      {row.price}
                    </span>
                  )}
                </div>

                {row.desc && (
                  <p
                    className="mt-1.5 pl-4 text-xs leading-relaxed opacity-75 text-pretty"
                    style={{ color: theme.cardTextColor }}
                  >
                    {row.desc}
                  </p>
                )}
              </div>
            ))}
          </div>

          <CanvasAddCardBar
            label="Thêm món vào Chương đang chọn"
            isEmpty={menuList.length === 0}
            dark={theme.isDarkBg}
            onClick={() =>
              addClassicRow({
                ...NEW_CLASSIC_ROW,
                group: effectiveChapter || NEW_CLASSIC_ROW.group,
              })
            }
          />
        </div>

        {ctaLabel && (
          <div className="mt-11 flex justify-center">
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              periodic
              className="inline-flex items-center gap-2 border border-transparent px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] shadow-lg no-underline sm:text-sm"
              style={{
                backgroundColor: theme.buttonBgColor,
                color: theme.buttonTextColor,
              }}
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </ShineButton>
          </div>
        )}
      </div>
    </section>
  );
}
