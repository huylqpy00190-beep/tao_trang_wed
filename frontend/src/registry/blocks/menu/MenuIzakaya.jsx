import React, { useMemo, useState } from 'react';
import { Flame, ArrowRight } from 'lucide-react';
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

const DEFAULT_IZAKAYA_PLATES = [
  {
    name: 'Dẻ Sườn Bò Mỹ Ướp Sốt Lê Hàn Nướng Than',
    category: 'Xiên & Thịt nướng',
    price: '269.000đ',
    plaqueNote: 'Best Seller · Hút khói âm bàn',
    desc: 'Ướp lê tươi nghiền, tỏi nướng và dầu mè 24 giờ cho thớ thịt mềm ngọt xèo xèo trên vỉ gang nóng.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Combo Xiên Yakitori Gà Đồi & Hành Baro Sốt Tare',
    category: 'Xiên & Thịt nướng',
    price: '165.000đ',
    plaqueNote: 'Set 5 xiên · Than Binchotan',
    desc: 'Đùi gà, mề giòn, cánh gà nướng phết nước sốt Tare cô đặc 3 lần thơm lừng khói than trắng.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85',
  },
  {
    name: 'Ba Chỉ Bò Cuộn Nấm Kim Châm & Phô Mai Kéo Sợi',
    category: 'Xiên & Thịt nướng',
    price: '189.000đ',
    plaqueNote: 'Món khoái khẩu hội nhóm',
    desc: 'Thịt bò thái mỏng nướng xém chấm đẫm khay phô mai Mozzarella nóng chảy ngay trên bếp.',
    image:
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Gà Rán Giòn Sốt Tỏi Mật Ong & Bánh Gạo Cay',
    category: 'Món nhắm',
    price: '155.000đ',
    plaqueNote: 'Cực hợp bia lạnh',
    desc: 'Vỏ gà mỏng giòn rụm áo đều sốt mật ong tỏi phi, ăn kèm Tokbokki dẻo mềm rắc mè trắng.',
    image:
      'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Nồi Lẩu Uyên Ương 2 Ngăn Mala Tứ Xuyên & Collagen',
    category: 'Lẩu & Sake',
    price: '389.000đ',
    plaqueNote: 'Phục vụ 3 – 4 người',
    desc: 'Một bên cay tê thảo quả dậy mùi, một bên nước hầm xương trắng sữa ngọt thanh nhúng bò & hải sản.',
    image:
      'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    name: 'Tháp Bia Tươi Highball Quýt Yuzu & Sake Lạnh',
    category: 'Lẩu & Sake',
    price: '249.000đ',
    plaqueNote: 'Cụng ly sảng khoái',
    desc: 'Phối lạnh sủi tăm giải ngấy tức thì cho bàn tiệc thịt nướng và các món nhắm cay đậm.',
    image:
      'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_IZAKAYA_PLATE = {
  name: 'Món Chia Sẻ Izakaya Mới',
  category: 'Món nhắm',
  price: '175.000đ',
  plaqueNote: 'Món mới ra mắt',
  desc: 'Lên món nóng hổi cho bàn tiệc tụ tập bạn bè thêm rộn ràng.',
  image:
    'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
};

function normalizeIzakayaPlate(item = {}, idx = 0) {
  const fb = DEFAULT_IZAKAYA_PLATES[idx % DEFAULT_IZAKAYA_PLATES.length];
  return {
    ...item,
    name: item.name || fb.name,
    category: item.category || fb.category,
    price: item.price || item.unit || fb.price,
    plaqueNote: item.plaqueNote || item.badge || item.tag || fb.plaqueNote,
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuIzakayaConfig = {
  type: 'MenuIzakaya',
  category: '04_menu',
  variantCode: '11 · Izakaya Tapas',
  iconName: 'LayoutGrid',
  label: '11 · Izakaya & Tapas Sharing (Hanging Nafuda Wall & Bento)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'QUÁN NƯỚNG & MÓN NHẮM ĐÊM · NAFUDA WOODEN WALL',
    heading: 'Bảng Thẻ Gỗ Treo Quầy Nướng & Khay Món Nhắm Cụng Ly',
    subheading:
      'Lấy cảm hứng từ giàn thẻ gỗ Nafuda treo trước quầy bếp than Nhật — Hàn: chọn nhanh món đinh trên giàn gỗ hoặc lọc theo nhóm bên dưới.',
    allChipLabel: 'Tất cả món nhắm',
    plates: DEFAULT_IZAKAYA_PLATES,
    ctaLabel: 'Giữ bàn tụ tập hội bạn',
    ctaHref: '#booking',
    backgroundColor: '#16131a',
    textColor: '#faf7f2',
    accentColor: '#ff5a36',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn Izakaya', type: 'text' },
    { key: 'subheading', label: 'Mô tả phụ', type: 'textarea' },
    { key: 'allChipLabel', label: 'Nhãn chip lọc Tất cả', type: 'text' },
    {
      key: 'plates',
      label: 'Danh sách thẻ gỗ Nafuda & Khay món chia sẻ',
      type: 'cardList',
      itemLabel: 'Món Izakaya',
      addLabel: 'Thêm thẻ món Izakaya',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_IZAKAYA_PLATES,
      defaultItem: NEW_IZAKAYA_PLATE,
      normalizeItem: normalizeIzakayaPlate,
      fields: [
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'category', label: 'Nhóm chip lọc (Thịt nướng / Lẩu 2 ngăn / Món nhắm)', type: 'text' },
        { key: 'price', label: 'Giá trên bảng gỗ', type: 'text' },
        { key: 'plaqueNote', label: 'Ghi chú ngắn dưới món', type: 'text' },
        { key: 'desc', label: 'Mô tả hương vị', type: 'textarea' },
        { key: 'image', label: 'Ảnh món ăn', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền quán đêm', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu đỏ cam đèn lồng', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền khay Tapas', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền khay Tapas', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu chữ giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuIzakaya(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    allChipLabel = 'Tất cả món nhắm',
    ctaLabel = 'Giữ bàn tụ tập hội bạn',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#ff5a36',
    backgroundColor: '#16131a',
    textColor: '#faf7f2',
    darkCardBgColor: '#221d28',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items: plates, addCard, removeCard } = useCanvasCardList({
    propKey: 'plates',
    resolvedProps: props,
    defaultItems: DEFAULT_IZAKAYA_PLATES,
    newItemTemplate: NEW_IZAKAYA_PLATE,
    normalizeItem: normalizeIzakayaPlate,
  });

  const chips = useMemo(() => {
    const unique = [];
    for (const p of plates) {
      const c = String(p.category || '').trim();
      if (c && !unique.includes(c)) unique.push(c);
    }
    return [allChipLabel || 'Tất cả', ...unique];
  }, [plates, allChipLabel]);

  const [activeChip, setActiveChip] = useState(chips[0]);
  const [focusedIdx, setFocusedIdx] = useState(0);
  const effectiveChip = chips.includes(activeChip) ? activeChip : chips[0];

  const visiblePlates = useMemo(() => {
    const mapped = plates.map((plate, originalIndex) => ({ plate, originalIndex }));
    if (effectiveChip === chips[0]) return mapped;
    return mapped.filter(
      ({ plate }) => String(plate.category || '').trim() === effectiveChip
    );
  }, [plates, effectiveChip, chips]);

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
      {/* Ánh đèn lồng đỏ cam ấm phía trên */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 z-0 h-72 w-[560px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${withAlpha(theme.accentColor, 0.22)} 0%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header & Bộ Lọc Chip Đèn Lồng */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal direction="up" className="max-w-2xl">
            {eyebrow && (
              <div
                className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em]"
                style={{
                  borderColor: withAlpha(theme.accentColor, 0.5),
                  backgroundColor: withAlpha(theme.accentColor, 0.14),
                  color: theme.accentColor,
                }}
              >
                <Flame className="h-3.5 w-3.5 shrink-0" />
                <span>{eyebrow}</span>
              </div>
            )}

            {heading && (
              <h2
                className="mt-3.5 text-3xl font-extrabold leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]"
                style={{ color: theme.titleColor }}
              >
                {heading}
              </h2>
            )}

            {subheading && (
              <p
                className="mt-2.5 text-sm leading-relaxed opacity-85 text-pretty sm:text-base"
                style={{ color: theme.subtitleColor }}
              >
                {subheading}
              </p>
            )}
          </ScrollReveal>

          {chips.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {chips.map((chip) => {
                const selected = chip === effectiveChip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setActiveChip(chip)}
                    className={`cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-transform active:scale-95 ${
                      selected ? 'scale-[1.03] shadow-lg' : ''
                    }`}
                    style={{
                      borderColor: selected
                        ? theme.accentColor
                        : withAlpha(theme.textColor, 0.16),
                      backgroundColor: selected
                        ? theme.accentColor
                        : withAlpha(theme.cardBgColor, 0.7),
                      color: selected ? '#16131a' : theme.textColor,
                    }}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Tầng 1: Giàn Thanh Gỗ Treo Quầy Bếp Nhật (Hanging Wooden Nafuda Wall Slats) */}
        {visiblePlates.length > 0 && (
          <div className="mt-10">
            {/* Thanh xà gỗ ngang treo thẻ Nafuda */}
            <div
              className="h-2.5 w-full rounded-full border shadow-inner"
              style={{
                backgroundColor: '#5c3a1e',
                borderColor: '#8c5a2b',
              }}
            />

            <div
              key={`nafuda-${effectiveChip}`}
              className="no-scrollbar flex items-stretch gap-3 overflow-x-auto px-1 pt-2 pb-3"
            >
              {visiblePlates.map(({ plate, originalIndex }, idx) => {
                const isPinned = focusedIdx === originalIndex;
                return (
                  <button
                    key={`slat-${originalIndex}`}
                    type="button"
                    onClick={() => setFocusedIdx(originalIndex)}
                    className={`miz-nafuda-slat relative flex w-[142px] shrink-0 cursor-pointer flex-col items-center justify-between rounded-t-md rounded-b-xl border-2 px-3 pt-3 pb-3.5 text-center shadow-lg sm:w-[158px] ${
                      isEditMode ? '!animate-none' : ''
                    }`}
                    style={{
                      '--swing-delay': `${Math.min(idx * 0.065, 0.38)}s`,
                      backgroundColor: isPinned ? '#f3dfc1' : '#e6cfa8',
                      borderColor: isPinned ? theme.accentColor : '#8c5a2b',
                      color: '#261608',
                    }}
                  >
                    {/* Đinh đồng treo thẻ gỗ lên xà */}
                    <span
                      aria-hidden="true"
                      className="mb-2 h-2.5 w-2.5 rounded-full border border-[#4d2f14] bg-[#784b22] shadow-inner"
                    />

                    <span className="line-clamp-2 text-xs font-black leading-snug text-balance sm:text-[13px]">
                      {plate.name}
                    </span>

                    {plate.price && (
                      <span
                        className="mt-2.5 inline-block whitespace-nowrap rounded border px-2 py-0.5 font-mono text-[11px] font-black"
                        style={{
                          borderColor: '#8c5a2b',
                          backgroundColor: isPinned ? theme.accentColor : '#29180a',
                          color: isPinned ? '#ffffff' : '#fbead1',
                        }}
                      >
                        {plate.price}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tầng 2: Lưới 2 Cột Khay Bento Món Nhắm Chia Sẻ Nằm Ngang (2-Column Horizontal Sharing Tapas Tiles) */}
        <div
          key={`bento-${effectiveChip}`}
          className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          {visiblePlates.map(({ plate, originalIndex }, idx) => {
            const isHighlighted = focusedIdx === originalIndex;
            return (
              <article
                key={`${plate.name}-${originalIndex}`}
                onClick={() => setFocusedIdx(originalIndex)}
                className={`miz-tapas-row group relative flex cursor-pointer flex-col gap-4 overflow-hidden rounded-2xl border p-4 shadow-md sm:flex-row sm:items-center ${
                  isEditMode ? '!animate-none' : ''
                }`}
                style={{
                  '--swing-delay': `${Math.min(idx * 0.055, 0.34)}s`,
                  backgroundColor: props.cardBgColor || theme.cardBgColor,
                  borderColor: isHighlighted
                    ? theme.accentColor
                    : props.cardBorderColor || withAlpha(theme.textColor, 0.12),
                }}
              >
                <CanvasCardDeleteButton
                  title="Xoá món nhắm này"
                  onClick={() => removeCard(originalIndex)}
                />

                {/* Ô ảnh vuông bên trái khay Bento */}
                <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-stone-900 sm:h-28 sm:w-32">
                  {plate.image && (
                    <img
                      src={plate.image}
                      alt={plate.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  {plate.category && (
                    <span
                      className="absolute top-2 left-2 whitespace-nowrap rounded px-2 py-0.5 text-[10px] font-bold uppercase"
                      style={{
                        backgroundColor: 'rgba(22, 19, 26, 0.86)',
                        color: theme.accentColor,
                      }}
                    >
                      {plate.category}
                    </span>
                  )}
                </div>

                {/* Thông tin món + Thẻ giá gỗ gắn bên phải */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className="text-base font-extrabold leading-[1.24] text-balance sm:text-lg"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {plate.name}
                    </h3>

                    {plate.price && (
                      <span
                        className="miz-plaque-tag inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border-2 px-2.5 py-1 text-xs font-black shadow"
                        style={{
                          backgroundColor: '#ebd5b3',
                          borderColor: '#8c5a2b',
                          color: '#29180a',
                        }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#6b421b]" />
                        <span>{plate.price}</span>
                      </span>
                    )}
                  </div>

                  {plate.desc && (
                    <p
                      className="mt-1.5 text-xs leading-relaxed opacity-80 text-pretty"
                      style={{ color: theme.cardTextColor }}
                    >
                      {plate.desc}
                    </p>
                  )}

                  {plate.plaqueNote && (
                    <div
                      className="mt-2.5 flex items-center justify-between text-[11px] font-bold"
                      style={{ color: theme.accentColor }}
                    >
                      <span>{plate.plaqueNote}</span>
                      <span className="font-serif opacity-65" style={{ color: theme.cardTextColor }}>
                        居酒屋
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <CanvasAddCardBar
          label="Thêm món nhắm / thẻ gỗ mới"
          isEmpty={plates.length === 0}
          dark={theme.isDarkBg}
          onClick={() =>
            addCard({
              ...NEW_IZAKAYA_PLATE,
              category:
                effectiveChip !== chips[0] ? effectiveChip : NEW_IZAKAYA_PLATE.category,
            })
          }
        />

        {ctaLabel && (
          <div className="mt-11 flex justify-center">
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              periodic
              className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] shadow-lg no-underline sm:text-sm"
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
