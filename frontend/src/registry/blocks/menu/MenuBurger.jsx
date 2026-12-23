import React, { useMemo, useState } from 'react';
import { Zap, Flame, Plus, Check, ShoppingBag, ArrowRight } from 'lucide-react';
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
  useBuilderMotionMode,
} from '../../../components/motion/index.js';
import './menusMotion.css';

const DEFAULT_BURGER_ITEMS = [
  {
    name: 'Double Cheddar Smash Wagyu',
    category: 'Smash Burger',
    price: '169.000đ',
    sticker: 'Best Seller',
    desc: '2 lớp bò Wagyu ủ khô ép giòn cạnh trên chảo gang 260°C, 2 lát Cheddar Mỹ tan chảy & sốt khói.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Smoky Maple Bacon & Jalapeño',
    category: 'Smash Burger',
    price: '185.000đ',
    sticker: 'Cay 🔥',
    desc: 'Thịt ba chỉ xông khói áo si-rô phong, ớt Jalapeño ngâm chua cay giòn trên vỏ bánh Potato Brioche.',
    image:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Black Truffle Mushroom Melt',
    category: 'Smash Burger',
    price: '195.000đ',
    sticker: 'Mới',
    desc: 'Bò Smash 150g phủ nấm mỡ áp chảo bơ tỏi, phô mai Thụy Sĩ Gruyère và sốt Aioli nấm Truffle đen.',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Nashville Hot Crispy Chicken',
    category: 'Gà Giòn & Sides',
    price: '149.000đ',
    sticker: 'Cay 🔥',
    desc: 'Đùi gà rút xương tẩm bơ sữa chiên xù giòn rụm, quết dầu ớt Nashville, bắp cải trộn & dưa chuột muối.',
    image:
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Khoai Tây Cắt Tay Phủ Nấm Truffle',
    category: 'Gà Giòn & Sides',
    price: '89.000đ',
    sticker: 'Must Try',
    desc: 'Khoai tây chiên 2 lửa giòn rụm bên ngoài bùi mịn bên trong, rắc phô mai Parmigiano & mùi tây.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Khay Thử 4 Vị Bia Tươi Craft Flight',
    category: 'Bia Thủ Công',
    price: '199.000đ',
    sticker: 'Taproom Hit',
    desc: '4 ly × 180ml rót lạnh 3°C tại vòi: Hazy IPA nhiệt đới, Pale Ale cam bưởi, Stout cacao & Pilsner.',
    image:
      'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_BURGER_ITEM = {
  name: 'Burger Đặc Biệt Mới',
  category: 'Smash Burger',
  price: '159.000đ',
  sticker: 'Mới',
  desc: 'Bò tươi ép giòn cạnh ngay khi gọi kèm phô mai tan chảy và vỏ bánh Brioche nướng bơ.',
  image:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
};

function normalizeBurgerItem(item = {}, idx = 0) {
  const fb = DEFAULT_BURGER_ITEMS[idx % DEFAULT_BURGER_ITEMS.length];
  return {
    ...item,
    name: item.name || fb.name,
    category: item.category || fb.category,
    price: item.price || item.unit || fb.price,
    sticker: item.sticker ?? item.badge ?? item.tag ?? '',
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuBurgerConfig = {
  type: 'MenuBurger',
  category: '04_menu',
  variantCode: '04 · Kinetic Burger',
  iconName: 'Flame',
  label: '04 · Modern Burger & Fast Food (Sidebar & Brutalist Tickets)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'CHẢO GANG 260°C · ÉP TƯƠI TRONG 90 GIÂY',
    heading: 'THỰC ĐƠN SMASH BURGER & BIA TƯƠI TẠI VÒI',
    subheading:
      'Chọn danh mục ở cột bảng bên trái và bấm ghim món vào khay đặt bàn nhanh — thịt bò tươi không cấp đông.',
    allTabLabel: 'Tất cả',
    quickActionLabel: 'Chọn món',
    ctaHref: '#booking',
    dishes: DEFAULT_BURGER_ITEMS,
    backgroundColor: '#fef9c3',
    textColor: '#09090b',
    accentColor: '#ef4444',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn năng lượng phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả phụ', type: 'textarea' },
    { key: 'allTabLabel', label: 'Nhãn nút lọc Tất cả', type: 'text' },
    { key: 'quickActionLabel', label: 'Nhãn nút chọn nhanh trên vé món', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết khi bấm gửi khay đặt món', type: 'text' },
    {
      key: 'dishes',
      label: 'Danh sách vé món Neo-Brutalist (Tickets)',
      type: 'cardList',
      itemLabel: 'Vé món',
      addLabel: 'Thêm vé Burger / Đồ uống',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_BURGER_ITEMS,
      defaultItem: NEW_BURGER_ITEM,
      normalizeItem: normalizeBurgerItem,
      fields: [
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'category', label: 'Danh mục cột trái (VD: Smash Burger, Bia Thủ Công)', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'sticker', label: 'Tem dán góc nghiêng (Best Seller / Cay / Mới)', type: 'text' },
        { key: 'desc', label: 'Mô tả món', type: 'textarea' },
        { key: 'image', label: 'Ảnh món ăn', type: 'image' },
      ],
    },
    { key: 'backgroundColor', label: 'Màu nền poster', type: 'color' },
    { key: 'textColor', label: 'Màu chữ & viền đậm', type: 'color' },
    { key: 'accentColor', label: 'Màu tem & điểm nhấn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền vé món', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Màu viền đậm Neo-Brutalist', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút chọn nhanh', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút chọn nhanh', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuBurger(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    allTabLabel = 'Tất cả',
    quickActionLabel = 'Chọn món',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#ef4444',
    backgroundColor: '#fef9c3',
    textColor: '#09090b',
    darkCardBgColor: '#18181b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items: dishes, addCard, removeCard } = useCanvasCardList({
    propKey: 'dishes',
    resolvedProps: props,
    defaultItems: DEFAULT_BURGER_ITEMS,
    newItemTemplate: NEW_BURGER_ITEM,
    normalizeItem: normalizeBurgerItem,
  });

  const categories = useMemo(() => {
    const unique = [];
    for (const d of dishes) {
      const cat = String(d.category || '').trim();
      if (cat && !unique.includes(cat)) unique.push(cat);
    }
    return [allTabLabel || 'Tất cả', ...unique];
  }, [dishes, allTabLabel]);

  const [activeCat, setActiveCat] = useState(categories[0]);
  const [pickedIndices, setPickedIndices] = useState({});
  const effectiveCat = categories.includes(activeCat) ? activeCat : categories[0];

  const visibleItems = useMemo(() => {
    const mapped = dishes.map((dish, originalIndex) => ({ dish, originalIndex }));
    if (effectiveCat === categories[0]) return mapped;
    return mapped.filter(
      ({ dish }) => String(dish.category || '').trim() === effectiveCat
    );
  }, [dishes, effectiveCat, categories]);

  const pickedCount = Object.values(pickedIndices).filter(Boolean).length;
  const inkBorder = theme.isDarkBg ? '#f4f4f5' : '#09090b';
  const cardSurface = props.cardBgColor || (theme.isDarkBg ? '#18181b' : '#ffffff');

  return (
    <section
      id={resolvedSectionId}
      className="w-full px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        '--brutal-shadow': inkBorder,
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header Poster */}
        <ScrollReveal direction="up" className="max-w-3xl">
          {eyebrow && (
            <div
              className="inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-1 text-[10px] font-black uppercase leading-snug tracking-[0.1em] text-balance sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em]"
              style={{
                borderColor: inkBorder,
                backgroundColor: theme.accentColor,
                color: '#ffffff',
                boxShadow: `3px 3px 0px ${inkBorder}`,
              }}
            >
              <Zap className="h-3.5 w-3.5 shrink-0 fill-current" />
              <span>{eyebrow}</span>
            </div>
          )}

          {heading && (
            <h2
              className="mt-4 text-3xl font-black uppercase leading-[1.16] tracking-tight text-balance sm:text-4xl lg:text-[2.7rem]"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
          )}

          {subheading && (
            <p
              className="mt-2.5 text-sm font-medium leading-relaxed opacity-85 text-pretty sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </ScrollReveal>

        {/* Bố cục độc bản: Sidebar Bảng Phân Loại Đánh Số Bên Trái + Cột Vé Món Đục Lỗ Ngang Bên Phải */}
        <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Cột Trái: Bảng Lọc Danh Mục Drive-Thru + Hộp Khay Đang Chọn */}
          <aside className="space-y-4 lg:sticky lg:top-28">
            <div
              className="rounded-2xl border-[2.5px] p-3.5"
              style={{
                borderColor: inkBorder,
                backgroundColor: cardSurface,
                boxShadow: `5px 5px 0px ${inkBorder}`,
              }}
            >
              <div
                className="mb-2.5 border-b-2 pb-2 text-[11px] font-black uppercase tracking-[0.18em]"
                style={{ borderColor: `${inkBorder}26`, color: theme.cardTitleColor }}
              >
                Bảng Quầy Gọi Món
              </div>

              <div className="flex flex-wrap gap-2 lg:flex-col">
                {categories.map((cat, idx) => {
                  const active = cat === effectiveCat;
                  const countInCat =
                    idx === 0
                      ? dishes.length
                      : dishes.filter((d) => String(d.category || '').trim() === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCat(cat)}
                      className="mbg-brutal-btn flex cursor-pointer items-center justify-between gap-2 whitespace-nowrap rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-black uppercase tracking-wider lg:w-full"
                      style={{
                        borderColor: inkBorder,
                        backgroundColor: active ? theme.accentColor : cardSurface,
                        color: active ? '#ffffff' : theme.cardTitleColor,
                      }}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="font-mono text-[10px] opacity-75">
                          0{idx + 1}
                        </span>
                        <span>{cat}</span>
                      </span>
                      <span
                        className="rounded-md border px-1.5 py-0.5 font-mono text-[10px]"
                        style={{
                          borderColor: active ? '#ffffff' : inkBorder,
                          backgroundColor: active ? 'rgba(0,0,0,0.2)' : 'transparent',
                        }}
                      >
                        {countInCat}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Khay Món Đang Chọn (Interactive Order Tray Summary) */}
            <div
              className="rounded-2xl border-[2.5px] p-4"
              style={{
                borderColor: inkBorder,
                backgroundColor: '#facc15',
                color: '#09090b',
                boxShadow: `5px 5px 0px ${inkBorder}`,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider">
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span>Khay Của Bạn</span>
                </span>
                <span className="whitespace-nowrap rounded-lg border-2 border-black bg-white px-2 py-0.5 font-mono text-xs font-black">
                  {pickedCount} món
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold leading-snug">
                {pickedCount > 0
                  ? `Đã ghim ${pickedCount} món yêu thích — giữ bàn ngay để bếp chuẩn bị nóng hổi!`
                  : 'Bấm "+ Chọn món" trên vé thực đơn để ghim trước món cho bàn của bạn.'}
              </p>
              <a
                href={ctaHref}
                onClick={handleAnchorClick}
                className="mbg-brutal-btn mt-3 inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-black bg-black px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white no-underline"
              >
                <span>Giữ bàn Taproom</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </aside>

          {/* Cột Phải: Lưới 2 Cột Vé Thực Đơn Đục Lỗ Ngang (Perforated Order Tickets) */}
          <div>
            <div
              key={effectiveCat}
              className="grid grid-cols-1 gap-5 xl:grid-cols-2"
            >
              {visibleItems.map(({ dish, originalIndex }, idx) => {
                const isPicked = Boolean(pickedIndices[originalIndex]);
                const isSpicy = /cay|hot|🔥/i.test(dish.sticker || '');
                return (
                  <div
                    key={`${dish.name}-${originalIndex}`}
                    className={isEditMode ? '' : 'mbg-ticket-slam'}
                    style={{ '--pop-delay': `${Math.min(idx * 0.05, 0.32)}s` }}
                  >
                    <article
                      className="mbg-brutal-ticket relative flex h-full flex-col overflow-hidden rounded-2xl border-[2.5px] sm:flex-row"
                      style={{
                        borderColor: inkBorder,
                        backgroundColor: cardSurface,
                      }}
                    >
                      <CanvasCardDeleteButton
                        title="Xoá vé món này"
                        onClick={() => removeCard(originalIndex)}
                      />

                      {/* Ô ảnh vuông bên trái vé */}
                      <div
                        className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b-2 bg-zinc-900 sm:aspect-auto sm:w-36 sm:border-r-2 sm:border-b-0 sm:border-dashed"
                        style={{ borderColor: inkBorder }}
                      >
                        {dish.image && (
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                            loading="lazy"
                          />
                        )}

                        {dish.sticker && (
                          <span
                            className="absolute top-2 left-2 inline-flex -rotate-3 items-center gap-1 whitespace-nowrap rounded-md border-2 px-2 py-0.5 text-[10px] font-black uppercase"
                            style={{
                              borderColor: inkBorder,
                              backgroundColor: isSpicy ? '#ef4444' : '#facc15',
                              color: isSpicy ? '#ffffff' : '#09090b',
                              boxShadow: `2px 2px 0px ${inkBorder}`,
                            }}
                          >
                            {isSpicy && <Flame className="h-2.5 w-2.5 shrink-0 fill-current" />}
                            <span>{dish.sticker}</span>
                          </span>
                        )}
                      </div>

                      {/* Thân vé bên phải: Mã vé + Tên món + Mô tả + Cuống giá bấm chọn */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="whitespace-nowrap font-mono text-[10px] font-black uppercase tracking-[0.16em]"
                              style={{ color: theme.accentColor }}
                            >
                              #{String(originalIndex + 1).padStart(2, '0')} · {dish.category}
                            </span>
                          </div>

                          <h3
                            className="mt-1 text-base font-black leading-[1.2] tracking-tight text-balance sm:text-lg"
                            style={{ color: theme.cardTitleColor }}
                          >
                            {dish.name}
                          </h3>

                          {dish.desc && (
                            <p
                              className="mt-1.5 text-xs font-medium leading-relaxed opacity-85 text-pretty"
                              style={{ color: theme.cardTextColor }}
                            >
                              {dish.desc}
                            </p>
                          )}
                        </div>

                        <div
                          className="mt-3.5 flex items-center justify-between gap-2 border-t-2 border-dashed pt-3"
                          style={{ borderColor: `${inkBorder}2E` }}
                        >
                          {dish.price && (
                            <span
                              className="whitespace-nowrap text-lg font-black tracking-tight"
                              style={{ color: theme.priceColor }}
                            >
                              {dish.price}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setPickedIndices((prev) => ({
                                ...prev,
                                [originalIndex]: !prev[originalIndex],
                              }))
                            }
                            className="mbg-brutal-btn inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl border-2 px-3 py-1.5 text-xs font-black uppercase tracking-wider"
                            style={{
                              borderColor: inkBorder,
                              backgroundColor: isPicked ? '#16a34a' : theme.buttonBgColor,
                              color: isPicked ? '#ffffff' : theme.buttonTextColor,
                            }}
                          >
                            {isPicked ? (
                              <>
                                <Check className="h-3.5 w-3.5 shrink-0" />
                                <span>Đã ghim</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5 shrink-0" />
                                <span>{quickActionLabel}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            <CanvasAddCardBar
              label="Thêm vé món Burger / Bia mới"
              isEmpty={dishes.length === 0}
              dark={theme.isDarkBg}
              onClick={() =>
                addCard({
                  ...NEW_BURGER_ITEM,
                  category:
                    effectiveCat !== categories[0] ? effectiveCat : NEW_BURGER_ITEM.category,
                })
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
