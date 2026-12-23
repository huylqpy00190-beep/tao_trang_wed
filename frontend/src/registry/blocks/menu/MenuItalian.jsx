import React, { useId, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Flame, ArrowRight } from 'lucide-react';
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
  SPRING_SNAPPY,
  useBuilderMotionMode,
  withAlpha,
} from '../../../components/motion/index.js';
import './menusMotion.css';

const DEFAULT_TRATTORIA_DISHES = [
  {
    name: 'Burrata Tươi Puglia & Cà Chua Nướng Lò Củi',
    category: 'Khai vị',
    price: '235.000đ',
    badge: 'Đặc sản Ý',
    desc: 'Phô mai tươi béo mịn dùng kèm sốt Pesto húng quế, dầu ô-liu ép lạnh và bánh mì Sourdough.',
    image:
      'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Carpaccio Bò Nướng Tảng & Phô Mai Parmigiano',
    category: 'Khai vị',
    price: '285.000đ',
    badge: 'Best Seller',
    desc: 'Thăn bò thái lát mỏng, rau Rocket tươi, hạt thông rang bơ và Parmigiano ủ 24 tháng.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Tagliatelle Tươi Cán Tay Sốt Hải Sản San Marzano',
    category: 'Pasta',
    price: '315.000đ',
    badge: 'Cán tươi mỗi ngày',
    desc: 'Tôm sú biển, vẹm xanh, mực ống xào rượu vang trắng và cà chua Ý San Marzano hầm chậm.',
    image:
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Pappardelle Bò Hầm Rượu Vang & Nấm Truffle',
    category: 'Pasta',
    price: '345.000đ',
    badge: 'Chef Pick',
    desc: 'Sợi mỳ bản rộng trứng tươi quyện sốt Ragù bò hầm 8 giờ cùng hương nấm Truffle thơm nồng.',
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Pizza Margherita Di Bufala Lò Củi Sồi 485°C',
    category: 'Pizza',
    price: '275.000đ',
    badge: 'Lò củi 90 giây',
    desc: 'Đế bột ủ lạnh 48 giờ phồng xốp viền đốm báo, phô mai Mozzarella sữa trâu và lá Basil tươi.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Tiramisu Truyền Thống Mascarpone & Rượu Marsala',
    category: 'Tráng miệng',
    price: '155.000đ',
    badge: 'Ngọt ngào',
    desc: 'Bánh Savoiardi thấm Espresso rang mộc, kem phô mai Mascarpone đánh bông và bột cacao Bỉ.',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_ITALIAN_DISH = {
  name: 'Món Ý Thủ Công Mới',
  category: 'Pasta',
  price: '265.000đ',
  badge: 'Món mới',
  desc: 'Chế biến nóng sốt từ nguyên liệu tươi tuyển chọn trong ngày cho bữa tiệc gia đình ấm cúng.',
  image:
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85',
};

function normalizeItalianDish(item = {}, idx = 0) {
  const fb = DEFAULT_TRATTORIA_DISHES[idx % DEFAULT_TRATTORIA_DISHES.length];
  return {
    ...item,
    name: item.name || fb.name,
    category: item.category || fb.category,
    price: item.price || item.unit || fb.price,
    badge: item.badge ?? item.tag ?? '',
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuItalianConfig = {
  type: 'MenuItalian',
  category: '04_menu',
  variantCode: '02 · Modern Italian',
  iconName: 'Utensils',
  label: '02 · Modern Italian Trattoria (Arch Cards & Sliding Tabs)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'LA CUCINA FAMIGLIA · THỰC ĐƠN ĐẠI TIỆC',
    heading: 'Món Ngon Nóng Sốt Cho Bàn Tiệc Sum Vầy',
    subheading:
      'Lọc nhanh từng nhóm món yêu thích — tất cả đều chế biến tươi ngay khi gọi từ bếp mở và lò củi rực lửa.',
    allTabLabel: 'Tất cả món',
    dishes: DEFAULT_TRATTORIA_DISHES,
    ctaLabel: 'Đặt bàn gia đình ngay',
    ctaHref: '#booking',
    backgroundColor: '#fffaf3',
    textColor: '#231814',
    accentColor: '#c84b31',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả thực đơn', type: 'textarea' },
    { key: 'allTabLabel', label: 'Nhãn Tab xem tất cả', type: 'text' },
    {
      key: 'dishes',
      label: 'Danh sách món ăn khung vòm (Arch Cards)',
      type: 'cardList',
      itemLabel: 'Món ăn',
      addLabel: 'Thêm món ăn',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_TRATTORIA_DISHES,
      defaultItem: NEW_ITALIAN_DISH,
      normalizeItem: normalizeItalianDish,
      fields: [
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'category', label: 'Danh mục Tab (VD: Khai vị, Pasta, Pizza)', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'badge', label: 'Nhãn nổi bật (để trống nếu ẩn)', type: 'text' },
        { key: 'desc', label: 'Mô tả hương vị', type: 'textarea' },
        { key: 'image', label: 'Ảnh món ăn', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu điểm nhấn & Tab chọn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ món vòm', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ món', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuItalian(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    allTabLabel = 'Tất cả món',
    ctaLabel = 'Đặt bàn gia đình ngay',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#c84b31',
    backgroundColor: '#fffaf3',
    textColor: '#231814',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const pillGroupId = useId();
  const { isEditMode, canHover } = useBuilderMotionMode();

  const { items: dishes, addCard, removeCard } = useCanvasCardList({
    propKey: 'dishes',
    resolvedProps: props,
    defaultItems: DEFAULT_TRATTORIA_DISHES,
    newItemTemplate: NEW_ITALIAN_DISH,
    normalizeItem: normalizeItalianDish,
  });

  const categories = useMemo(() => {
    const unique = [];
    for (const d of dishes) {
      const cat = String(d.category || '').trim();
      if (cat && !unique.includes(cat)) unique.push(cat);
    }
    return [allTabLabel || 'Tất cả', ...unique];
  }, [dishes, allTabLabel]);

  const [activeTab, setActiveTab] = useState(categories[0]);
  const effectiveTab = categories.includes(activeTab) ? activeTab : categories[0];

  const visibleDishes = useMemo(() => {
    const mapped = dishes.map((dish, originalIndex) => ({ dish, originalIndex }));
    if (effectiveTab === categories[0]) return mapped;
    return mapped.filter(
      ({ dish }) => String(dish.category || '').trim() === effectiveTab
    );
  }, [dishes, effectiveTab, categories]);

  return (
    <section
      id={resolvedSectionId}
      className="w-full px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Tiêu đề căn tâm ấm áp */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{
                borderColor: withAlpha(theme.accentColor, 0.35),
                backgroundColor: withAlpha(theme.accentColor, 0.1),
                color: theme.accentColor,
              }}
            >
              <UtensilsCrossed className="h-3.5 w-3.5 shrink-0" />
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

        {/* Thanh Tab Viên Thuốc với Sliding Active Pill */}
        {categories.length > 1 && (
          <div className="mt-9 flex justify-center">
            <div
              role="tablist"
              aria-label="Lọc danh mục thực đơn"
              className="no-scrollbar inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border p-1.5 shadow-sm"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              {categories.map((cat) => {
                const selected = cat === effectiveTab;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(cat)}
                    className="relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors sm:px-5 sm:text-sm"
                    style={{
                      color: selected ? theme.buttonTextColor : theme.cardTitleColor,
                    }}
                  >
                    {selected &&
                      (canHover && !isEditMode ? (
                        <motion.span
                          layoutId={`mit-sliding-pill-${pillGroupId}`}
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 z-0 rounded-full shadow-md"
                          style={{ backgroundColor: theme.accentColor }}
                        />
                      ) : (
                        <span
                          className="absolute inset-0 z-0 rounded-full shadow-md"
                          style={{ backgroundColor: theme.accentColor }}
                        />
                      ))}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Lưới Thẻ Ảnh Bo Vòm La Mã (Roman Arch Frame) */}
        <div
          key={effectiveTab}
          className="mt-11 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleDishes.map(({ dish, originalIndex }, idx) => (
            <article
              key={`${dish.name}-${originalIndex}`}
              className="mit-arch-card group relative flex flex-col justify-between overflow-hidden rounded-t-[130px] rounded-b-3xl border p-3.5 shadow-sm sm:rounded-t-[150px] sm:p-4"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              <CanvasCardDeleteButton
                title="Xoá món ăn này"
                onClick={() => removeCard(originalIndex)}
              />

              {/* Vệt sáng ấm lướt qua thẻ khi hover */}
              <span aria-hidden="true" className="mit-warm-sheen absolute inset-0 z-10" />

              <div>
                {/* Khung ảnh Vòm La Mã + Arch Mask Reveal */}
                <div
                  className={`relative aspect-[4/3.35] w-full overflow-hidden rounded-t-[120px] rounded-b-2xl bg-amber-100/50 sm:rounded-t-[136px] ${
                    isEditMode ? '' : 'mit-arch-reveal'
                  }`}
                  style={{ '--arch-delay': `${Math.min(idx * 0.06, 0.36)}s` }}
                >
                  {dish.image && (
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="mit-arch-img h-full w-full object-cover"
                      loading="lazy"
                    />
                  )}

                  {dish.badge && (
                    <span
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold shadow-md backdrop-blur-md"
                      style={{
                        backgroundColor: theme.accentColor,
                        color: theme.buttonTextColor,
                      }}
                    >
                      <Flame className="h-3 w-3 shrink-0" />
                      <span>{dish.badge}</span>
                    </span>
                  )}
                </div>

                {/* Thông tin món */}
                <div className="mt-4 px-1.5">
                  {dish.category && (
                    <span
                      className="block whitespace-nowrap text-[10.5px] font-bold uppercase tracking-[0.18em]"
                      style={{ color: theme.accentColor }}
                    >
                      {dish.category}
                    </span>
                  )}

                  <div className="mt-1 flex items-start justify-between gap-3">
                    <h3
                      className="font-serif text-lg font-bold leading-[1.24] text-balance"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {dish.name}
                    </h3>

                    {dish.price && (
                      <span
                        className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-sm font-extrabold"
                        style={{
                          backgroundColor: withAlpha(theme.accentColor, 0.12),
                          color: theme.priceColor,
                        }}
                      >
                        {dish.price}
                      </span>
                    )}
                  </div>

                  {dish.desc && (
                    <p
                      className="mt-2 text-xs leading-relaxed opacity-80 text-pretty sm:text-[13px]"
                      style={{ color: theme.cardTextColor }}
                    >
                      {dish.desc}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <CanvasAddCardBar
          label="Thêm món mới vào thực đơn"
          isEmpty={dishes.length === 0}
          dark={theme.isDarkBg}
          onClick={() =>
            addCard({
              ...NEW_ITALIAN_DISH,
              category:
                effectiveTab !== categories[0] ? effectiveTab : NEW_ITALIAN_DISH.category,
            })
          }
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
