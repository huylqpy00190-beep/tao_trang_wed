import React, { useRef, useState } from 'react';
import {
  Clock,
  Coffee,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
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

const DEFAULT_CAFE_ITEMS = [
  {
    name: 'Bánh Sourdough Vỏ Giòn Ủ Men Tự Nhiên 72 Giờ',
    boardCol: 'Bánh Nướng Lò Củi',
    bakeTime: '06:30 Ra lò',
    price: '95.000đ',
    seasonal: true,
    desc: 'Vỏ giòn thơm mùi lúa mạch nguyên cám nướng lò củi 450°C, dùng kèm bơ mặn Normandie.',
    ingredientsNote: 'Bột lúa mì hữu cơ T65 Pháp, men tự nhiên Levain nuôi 8 năm, muối biển Guérande.',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Croissant Bơ Pháp Ngàn Lớp Hạnh Nhân Rang',
    boardCol: 'Bánh Nướng Lò Củi',
    bakeTime: '07:00 Ra lò',
    price: '78.000đ',
    seasonal: true,
    desc: 'Cán tay 27 lớp bơ AOP Isigny vàng ươm, phủ kem hạnh nhân nướng thơm lừng buổi sáng.',
    ingredientsNote: 'Bơ AOP Isigny Sainte-Mère 84% béo, hạnh nhân lát California, trứng gà ta thả vườn.',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Eggs Benedict Cá Hồi Xông Khói & Quả Bơ Tươi',
    boardCol: 'All-Day Brunch',
    bakeTime: 'Phục vụ cả ngày',
    price: '215.000đ',
    seasonal: true,
    desc: 'Trứng chần lòng đào béo mịn đặt trên bánh Brioche nướng bơ, sốt Hollandaise chanh vàng.',
    ingredientsNote: 'Cá hồi Na Uy xông khói gỗ sồi lạnh, trứng gà hữu cơ, bơ sáp tươi & rau mầm.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Pizza Nấm Truffle Trắng & Phô Mai Burrata Vườn Xanh',
    boardCol: 'All-Day Brunch',
    bakeTime: '11:00 Mẻ nóng',
    price: '285.000đ',
    seasonal: false,
    desc: 'Đế Sourdough nướng củi sồi giòn xốp, đặt nguyên quả Burrata tươi mát và lá Rocket non.',
    ingredientsNote: 'Phô mai Burrata sữa tươi làm trong ngày, dầu nấm Truffle Ý, đế bột lên men chậm.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Pour-Over Arabica Cầu Đất Sơ Chế Mật Ong',
    boardCol: 'Specialty Coffee',
    bakeTime: 'Rang mộc mỗi sáng',
    price: '89.000đ',
    seasonal: true,
    desc: 'Chiết xuất thủ công V60 ở 92°C mở ra tầng hương hoa cam, mơ chín và hậu ngọt đường nâu.',
    ingredientsNote: '100% hạt Arabica Bourbon độ cao 1.650m Cầu Đất, nước lọc khoáng tiêu chuẩn SCA.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Cold Brew Hoa Bưởi & Mật Ong Hoa Rừng Sữa Yến Mạch',
    boardCol: 'Specialty Coffee',
    bakeTime: 'Ủ lạnh 18 giờ',
    price: '85.000đ',
    seasonal: false,
    desc: 'Cà phê ủ lạnh êm mượt kết hợp kem sữa yến mạch thanh nhẹ và hương vỏ bưởi tươi đầu mùa.',
    ingredientsNote: 'Hạt Ethiopia & Đà Lạt ủ lạnh 18h, sữa yến mạch Oatly Barista không đường tinh luyện.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_CAFE_ITEM = {
  name: 'Món Bánh & Brunch Thủ Công Mới',
  boardCol: 'Bánh Nướng Lò Củi',
  bakeTime: '07:30 Ra lò',
  price: '92.000đ',
  seasonal: true,
  desc: 'Nướng mới mỗi sáng bằng bơ Pháp và nguyên liệu theo mùa tại khu vườn.',
  ingredientsNote: 'Bột mì hữu cơ, bơ Pháp nguyên chất, không chất bảo quản.',
  image:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
};

function normalizeCafeItem(item = {}, idx = 0) {
  const fb = DEFAULT_CAFE_ITEMS[idx % DEFAULT_CAFE_ITEMS.length];
  return {
    ...item,
    name: item.name || fb.name,
    boardCol: item.boardCol || item.category || fb.boardCol,
    bakeTime: item.bakeTime || item.badge || item.tag || fb.bakeTime,
    price: item.price || item.unit || fb.price,
    seasonal: typeof item.seasonal === 'boolean' ? item.seasonal : idx < 4,
    desc: item.desc || item.detail || fb.desc,
    ingredientsNote: item.ingredientsNote || item.origin || fb.ingredientsNote,
    image: item.image || item.img || fb.image,
  };
}

export const MenuArtisanBakeryConfig = {
  type: 'MenuArtisanBakery',
  category: '04_menu',
  variantCode: '09 · Artisan Bakery',
  iconName: 'Coffee',
  label: '09 · Artisan Bakery, Brunch & Coffee (Editorial Café Board)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'MẺ BÁNH RA LÒ MỖI SÁNG · ALL-DAY BRUNCH & SPECIALTY COFFEE',
    heading: 'Bảng Thực Đơn Tiệm Bánh Lò Củi & Cà Phê Vườn Nắng Sớm',
    subheading:
      'Lướt xem các món theo mùa vừa ra lò và bấm vào từng món trên bảng để xem chi tiết bột ủ & thành phần.',
    seasonalStripTitle: 'Mẻ Bánh & Đồ Uống Theo Mùa Hôm Nay',
    items: DEFAULT_CAFE_ITEMS,
    ctaLabel: 'Giữ bàn sân vườn Brunch',
    ctaHref: '#booking',
    backgroundColor: '#fbf6ee',
    textColor: '#2c1e16',
    accentColor: '#b86b35',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề bảng thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả phụ', type: 'textarea' },
    { key: 'seasonalStripTitle', label: 'Tiêu đề thanh trượt món theo mùa', type: 'text' },
    {
      key: 'items',
      label: 'Danh sách món Bảng Tiệm Bánh 3 cột',
      type: 'cardList',
      itemLabel: 'Món bánh / Brunch',
      addLabel: 'Thêm món vào bảng Café',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_CAFE_ITEMS,
      defaultItem: NEW_CAFE_ITEM,
      normalizeItem: normalizeCafeItem,
      fields: [
        { key: 'name', label: 'Tên bánh / Brunch / Đồ uống', type: 'text' },
        {
          key: 'boardCol',
          label: 'Tên Cột bảng (Bánh Nướng Lò Củi / All-Day Brunch / Specialty Coffee)',
          type: 'text',
        },
        { key: 'bakeTime', label: 'Khung giờ ra lò (VD: 07:00 Ra lò)', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'seasonal', label: 'Hiển thị trên thanh trượt Theo Mùa', type: 'boolean' },
        { key: 'desc', label: 'Mô tả hương vị ngắn', type: 'textarea' },
        { key: 'ingredientsNote', label: 'Ghi chú thành phần & men ủ (mở rộng khi bấm)', type: 'textarea' },
        { key: 'image', label: 'Ảnh món', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền kem ấm', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu bơ nướng điểm nhấn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền bảng thực đơn', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền khung bảng', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả & thành phần', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuArtisanBakery(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    seasonalStripTitle = 'Mẻ Bánh & Đồ Uống Theo Mùa Hôm Nay',
    ctaLabel = 'Giữ bàn sân vườn Brunch',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#b86b35',
    backgroundColor: '#fbf6ee',
    textColor: '#2c1e16',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();
  const stripRef = useRef(null);

  const { items, addCard, removeCard } = useCanvasCardList({
    propKey: 'items',
    resolvedProps: props,
    defaultItems: DEFAULT_CAFE_ITEMS,
    newItemTemplate: NEW_CAFE_ITEM,
    normalizeItem: normalizeCafeItem,
  });

  const [openNotes, setOpenNotes] = useState({ 0: true });

  const toggleNote = (idx) => {
    setOpenNotes((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const scrollSeasonal = (dir) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 310, behavior: 'smooth' });
  };

  const indexed = items.map((item, originalIndex) => ({ item, originalIndex }));
  const seasonalItems = indexed.filter(({ item }) => item.seasonal);

  // Gom nhóm thành tối đa 3 cột bảng Café
  const colNames = [];
  for (const { item } of indexed) {
    const col = String(item.boardCol || 'Thực đơn trong ngày').trim();
    if (!colNames.includes(col)) colNames.push(col);
  }
  const boardColumns = colNames.map((colTitle) => ({
    colTitle,
    entries: indexed.filter(
      ({ item }) => String(item.boardCol || 'Thực đơn trong ngày').trim() === colTitle
    ),
  }));

  return (
    <section
      id={resolvedSectionId}
      className="w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header Tiệm Bánh */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{
                borderColor: withAlpha(theme.accentColor, 0.38),
                backgroundColor: withAlpha(theme.accentColor, 0.1),
                color: theme.accentColor,
              }}
            >
              <Coffee className="h-3.5 w-3.5 shrink-0" />
              <span>{eyebrow}</span>
            </div>
          )}

          {heading && (
            <h2
              className="mt-3.5 font-serif text-3xl font-bold leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
          )}

          {subheading && (
            <p
              className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed opacity-80 text-pretty sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </ScrollReveal>

        {/* Thanh trượt ngang bánh & đồ uống theo mùa */}
        {seasonalItems.length > 0 && (
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: theme.accentColor }}
              >
                {seasonalStripTitle}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Cuộn sang trái"
                  onClick={() => scrollSeasonal(-1)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:opacity-80"
                  style={{
                    borderColor: theme.cardBorderColor,
                    backgroundColor: theme.cardBgColor,
                    color: theme.cardTitleColor,
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Cuộn sang phải"
                  onClick={() => scrollSeasonal(1)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:opacity-80"
                  style={{
                    borderColor: theme.cardBorderColor,
                    backgroundColor: theme.cardBgColor,
                    color: theme.cardTitleColor,
                  }}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={stripRef}
              className="no-scrollbar flex gap-4 overflow-x-auto pb-2"
            >
              {seasonalItems.map(({ item, originalIndex }) => (
                <div
                  key={`seasonal-${originalIndex}`}
                  className="flex w-[275px] shrink-0 items-center gap-3.5 rounded-2xl border p-3 shadow-sm sm:w-[305px]"
                  style={{
                    backgroundColor: theme.cardBgColor,
                    borderColor: theme.cardBorderColor,
                  }}
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      loading="lazy"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    {item.bakeTime && (
                      <span
                        className="inline-flex items-center gap-1 whitespace-nowrap text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: theme.accentColor }}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isEditMode ? '' : 'mab-warm-pulse'
                          }`}
                          style={{ backgroundColor: theme.accentColor }}
                        />
                        <span>{item.bakeTime}</span>
                      </span>
                    )}
                    <div
                      className="mt-0.5 line-clamp-1 font-serif text-sm font-bold"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {item.name}
                    </div>
                    {item.price && (
                      <div
                        className="mt-1 whitespace-nowrap text-xs font-extrabold"
                        style={{ color: theme.priceColor }}
                      >
                        {item.price}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bảng Thực Đơn Tiệm Bánh 3 Cột (Dual-Direction Slide + Warm Pulse + Grid Accordion) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {boardColumns.map((col, colIdx) => {
            const slideDir = colIdx === 0 ? 'left' : colIdx === 2 ? 'right' : 'up';
            return (
              <ScrollReveal
                key={col.colTitle}
                direction={slideDir}
                delay={colIdx * 0.08}
                className="flex flex-col rounded-3xl border p-5 shadow-sm sm:p-6"
                style={{
                  backgroundColor: theme.cardBgColor,
                  borderColor: theme.cardBorderColor,
                }}
              >
                {/* Đầu cột bảng Café */}
                <div
                  className="flex items-center justify-between border-b pb-3.5"
                  style={{ borderColor: theme.cardBorderColor }}
                >
                  <h3
                    className="font-serif text-xl font-bold leading-snug"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {col.colTitle}
                  </h3>
                  <span
                    className="whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{
                      backgroundColor: withAlpha(theme.accentColor, 0.14),
                      color: theme.accentColor,
                    }}
                  >
                    {col.entries.length} món
                  </span>
                </div>

                {/* Danh sách món trong cột */}
                <div className="mt-4 divide-y" style={{ borderColor: theme.cardBorderColor }}>
                  {col.entries.map(({ item, originalIndex }) => {
                    const isOpen = Boolean(openNotes[originalIndex]);
                    return (
                      <div
                        key={`board-item-${originalIndex}`}
                        className="relative py-4 first:pt-1 last:pb-1"
                        style={{ borderColor: theme.cardBorderColor }}
                      >
                        <CanvasCardDeleteButton
                          title="Xoá món này"
                          onClick={() => removeCard(originalIndex)}
                        />

                        {/* Huy hiệu giờ ra lò nhấp nháy ấm nhẹ */}
                        {item.bakeTime && (
                          <div className="mb-1.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
                            style={{
                              backgroundColor: withAlpha(theme.accentColor, 0.12),
                              color: theme.accentColor,
                            }}
                          >
                            <Clock
                              className={`h-3 w-3 shrink-0 ${
                                isEditMode ? '' : 'mab-warm-pulse'
                              }`}
                            />
                            <span>{item.bakeTime}</span>
                          </div>
                        )}

                        <div className="flex items-baseline justify-between gap-3">
                          <h4
                            className="font-serif text-base font-bold leading-[1.24]"
                            style={{ color: theme.cardTitleColor }}
                          >
                            {item.name}
                          </h4>
                          {item.price && (
                            <span
                              className="shrink-0 whitespace-nowrap text-sm font-extrabold"
                              style={{ color: theme.priceColor }}
                            >
                              {item.price}
                            </span>
                          )}
                        </div>

                        {item.desc && (
                          <p
                            className="mt-1.5 text-xs leading-relaxed opacity-80 text-pretty"
                            style={{ color: theme.cardTextColor }}
                          >
                            {item.desc}
                          </p>
                        )}

                        {/* Mở rộng ghi chú thành phần bằng CSS Grid 0fr -> 1fr */}
                        {item.ingredientsNote && (
                          <div className="mt-2.5">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleNote(originalIndex)}
                              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold transition-opacity hover:opacity-80"
                              style={{ color: theme.accentColor }}
                            >
                              <span>{isOpen ? 'Thu gọn thành phần' : 'Xem bột ủ & thành phần'}</span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            <div
                              className="mab-note-grid"
                              data-open={isOpen ? 'true' : 'false'}
                            >
                              <div className="mab-note-inner">
                                <div
                                  className="mt-2 rounded-xl border px-3 py-2 text-[11.5px] leading-relaxed"
                                  style={{
                                    borderColor: withAlpha(theme.accentColor, 0.25),
                                    backgroundColor: withAlpha(theme.accentColor, 0.06),
                                    color: theme.cardTextColor,
                                  }}
                                >
                                  {item.ingredientsNote}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <CanvasAddCardBar
          label="Thêm món mới vào bảng Café"
          isEmpty={items.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />

        {ctaLabel && (
          <div className="mt-11 flex justify-center">
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] shadow-lg no-underline sm:text-sm"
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
