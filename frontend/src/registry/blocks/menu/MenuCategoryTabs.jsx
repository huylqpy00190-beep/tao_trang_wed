import React, { useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useInView } from 'framer-motion';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  Reveal,
  Stagger,
  StaggerItem,
  useMotionMode,
  withAlpha,
  EASE_KUSINERA,
  SPRING_SNAPPY,
} from '../../../shared/motion/MotionPrimitives.jsx';
import { useBlockEdit } from '../../../renderer/BlockEditContext.jsx';


const DEFAULT_STARTERS = [
  {
    name: 'Carpaccio Bò Wagyu Tươi',
    price: '290.000đ',
    desc: 'Thịt bò thái lát mỏng, phô mai Parmigiano 24 tháng & dầu ô-liu ép lạnh.',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Bruschetta Cà Chua Organic & Burrata',
    price: '195.000đ',
    desc: 'Phô mai tươi Burrata béo ngậy trên bánh mì nướng giòn tỏi thơm.',
    img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=300&q=80',
  },
];

const DEFAULT_MAINS = [
  {
    name: 'Tomahawk Steak Nướng Than Hồng (1kg)',
    price: '1.850.000đ',
    desc: 'Phục vụ tại bàn cho 2–3 thực khách kèm 3 loại sốt đặc chế.',
    img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Risotto Nấm Rừng & Sò Điệp Nhật',
    price: '395.000đ',
    desc: 'Gạo Arborio Ý nấu chậm cùng nước dùng hải sản cô đặc.',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=300&q=80',
  },
];

const DEFAULT_DRINKS = [
  {
    name: 'Tiramisu Truyền Thống Ý',
    price: '145.000đ',
    desc: 'Bánh Sampa thấm đẫm Espresso & rượu Marsala, kem Mascarpone tươi.',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Rượu Vang Đỏ Château Margaux (Ly)',
    price: '320.000đ',
    desc: 'Hương trái cây chín đỏ tinh tế, hậu vị sâu lắng hoàn hảo cho món Steak.',
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=300&q=80',
  },
];

const NEW_TAB_DISH = {
  name: 'Món Đặc Sản Mới',
  price: '265.000đ',
  desc: 'Hương vị tinh tế được chế biến từ nguyên liệu tuyển chọn.',
  img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
};

const DISH_SUB_FIELDS = [
  { key: 'name', label: 'Tên món', type: 'text' },
  { key: 'price', label: 'Giá bán', type: 'text' },
  { key: 'desc', label: 'Mô tả món', type: 'textarea' },
  { key: 'img', label: 'Ảnh món', type: 'image' },
];

export const MenuCategoryTabsConfig = {
  type: 'MenuCategoryTabs',
  category: '04_menu',
  variantCode: '03 · Tab nhóm',
  iconName: 'LayoutList',
  label: '03 · Thực Đơn Phân Nhóm Theo Tab',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    heading: 'Khám Phá Thực Đơn Theo Nhóm Món',
    tab1Label: 'Khai Vị',
    startersItems: DEFAULT_STARTERS,
    tab2Label: 'Món Chính',
    mainsItems: DEFAULT_MAINS,
    tab3Label: 'Tráng Miệng & Rượu Vang',
    drinksItems: DEFAULT_DRINKS,
    ctaNote: 'Đặt bàn trước qua {{business.phone}} để được tư vấn ghép rượu vang phù hợp.',
    textColor: '#ffffff',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'tab1Label', label: 'Tên Tab 1', type: 'text' },
    {
      key: 'startersItems',
      label: 'Thẻ món · Tab 1',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'img',
      defaultItems: DEFAULT_STARTERS,
      defaultItem: NEW_TAB_DISH,
      fields: DISH_SUB_FIELDS,
    },
    { key: 'tab2Label', label: 'Tên Tab 2', type: 'text' },
    {
      key: 'mainsItems',
      label: 'Thẻ món · Tab 2',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'img',
      defaultItems: DEFAULT_MAINS,
      defaultItem: NEW_TAB_DISH,
      fields: DISH_SUB_FIELDS,
    },
    { key: 'tab3Label', label: 'Tên Tab 3', type: 'text' },
    {
      key: 'drinksItems',
      label: 'Thẻ món · Tab 3',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'img',
      defaultItems: DEFAULT_DRINKS,
      defaultItem: NEW_TAB_DISH,
      fields: DISH_SUB_FIELDS,
    },
    { key: 'ctaNote', label: 'Dòng chú thích chân thực đơn', type: 'text' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu Tab đang chọn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền tối sang trọng', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuCategoryTabs(props) {
  let {
    heading = 'Khám Phá Thực Đơn Theo Nhóm Món',
    tab1Label = 'Khai Vị',
    tab2Label = 'Món Chính',
    tab3Label = 'Tráng Miệng & Rượu Vang',
    ctaNote = '',
    textColor,
    accentColor,
    backgroundColor,
    sectionId,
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
      ctaColor: typeof ctaColor !== 'undefined' ? ctaColor : undefined,
      goldAccent: typeof goldAccent !== 'undefined' ? goldAccent : undefined,
    },
    { accentColor: '#f59e0b', backgroundColor: '#0f172a', textColor: '#ffffff', darkCardBgColor: '#1e293b' }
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
  if (typeof ctaColor !== 'undefined') ctaColor = __theme.accentColor;
  if (typeof goldAccent !== 'undefined') goldAccent = __theme.accentColor;
  const __sectionId = resolveSectionId(sectionId, 'menu');


  const [activeTab, setActiveTab] = useState('mains');
  const [hoveredDishIdx, setHoveredDishIdx] = useState(null);

  const startersCtrl = useCanvasCardList({
    propKey: 'startersItems',
    resolvedProps: props,
    legacyBuilder: (p) => (Array.isArray(p.starters) && p.starters.length > 0 ? p.starters : null),
    defaultItems: DEFAULT_STARTERS,
    newItemTemplate: NEW_TAB_DISH,
  });

  const mainsCtrl = useCanvasCardList({
    propKey: 'mainsItems',
    resolvedProps: props,
    legacyBuilder: (p) => (Array.isArray(p.mains) && p.mains.length > 0 ? p.mains : null),
    defaultItems: DEFAULT_MAINS,
    newItemTemplate: NEW_TAB_DISH,
  });

  const drinksCtrl = useCanvasCardList({
    propKey: 'drinksItems',
    resolvedProps: props,
    legacyBuilder: (p) => (Array.isArray(p.drinks) && p.drinks.length > 0 ? p.drinks : null),
    defaultItems: DEFAULT_DRINKS,
    newItemTemplate: NEW_TAB_DISH,
  });

  const tabMap = {
    starters: { label: tab1Label, ctrl: startersCtrl },
    mains: { label: tab2Label, ctrl: mainsCtrl },
    drinks: { label: tab3Label, ctrl: drinksCtrl },
  };

  const currentTab = tabMap[activeTab] || tabMap.mains;

  // Motion: grid món stagger khi cuộn tới, chuyển tab mượt (AnimatePresence) + pill active trượt (layoutId)
  const { nodeId } = useBlockEdit();
  const { canReveal, canInteract } = useMotionMode();
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, amount: 0.1 });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-5xl">
        {props.eyebrow && (
          <Reveal
            as="div"
            className="mb-2 text-center text-xs font-bold uppercase tracking-widest"
            style={{ color: accentColor }}
          >
            {props.eyebrow}
          </Reveal>
        )}
        <Reveal as="h2" className="text-balance text-center text-2xl font-extrabold sm:text-4xl" style={{ color: titleColor }}>
          {heading}
        </Reveal>

        {/* Thanh chuyển Tab */}
        <LayoutGroup id={`menu-tabs-${nodeId || 'live'}`}>
        <Reveal delay={0.1} className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {Object.entries(tabMap).map(([key, group]) => {
            if (!group.label) return null;
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredDishIdx(null);
                  setActiveTab(key);
                }}
                style={{
                  backgroundColor: active
                    ? canInteract
                      ? 'transparent'
                      : buttonBgColor
                    : __theme.isDarkBg
                      ? 'rgba(255,255,255,0.08)'
                      : 'rgba(15,23,42,0.06)',
                  color: active ? buttonTextColor : textColor,
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-bold transition-[opacity,color,box-shadow] duration-300 sm:px-5 cursor-pointer ${
                  active ? (canInteract ? '' : 'shadow-lg') : 'opacity-85 hover:opacity-100'
                }`}
              >
                {active && canInteract && (
                  <motion.span
                    layoutId="menu-tab-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full shadow-lg"
                    style={{ backgroundColor: buttonBgColor }}
                    transition={SPRING_SNAPPY}
                  />
                )}
                <span className="relative z-10">{group.label}</span>
              </button>
            );
          })}
        </Reveal>
        </LayoutGroup>

        {/* Danh sách món trong Tab */}
        <div ref={listRef}>
        <AnimatePresence mode="wait" initial={false}>
        {currentTab.ctrl.items.length > 0 && (
          <Stagger
            key={activeTab}
            show={canReveal ? listInView : undefined}
            stagger={0.06}
            exit={canReveal ? { opacity: 0, y: -6, transition: { duration: 0.13, ease: EASE_KUSINERA } } : undefined}
            className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:gap-5 md:grid-cols-2"
          >
            {currentTab.ctrl.items.map((item, idx) => {
              const isHighlighted = hoveredDishIdx === idx;
              const dishIndex = String(idx + 1).padStart(2, '0');
              return (
              <StaggerItem key={idx} y={18} scale={0.985} className="h-full">
              <div
                onMouseEnter={() => setHoveredDishIdx(idx)}
                onMouseLeave={() => setHoveredDishIdx((prev) => (prev === idx ? null : prev))}
                className="group motion-lift relative flex h-full items-start gap-3 rounded-2xl border p-3.5 backdrop-blur-sm sm:items-center sm:gap-4 sm:p-4"
                style={{
                  backgroundColor: cardBgColor,
                  borderColor: isHighlighted ? withAlpha(accentColor, 0.55) : cardBorderColor,
                }}
              >
                <CanvasCardDeleteButton
                  title={`Xoá thẻ "${item.name || idx + 1}"`}
                  onClick={() => currentTab.ctrl.removeCard(idx)}
                />
                {item.img && (
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="motion-zoom-img h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 left-1 rounded-md bg-slate-950/75 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider backdrop-blur-xs"
                      style={{ color: accentColor }}
                    >
                      {dishIndex}
                    </span>
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                    <h4 className="text-sm font-bold transition-colors sm:text-base" style={{ color: cardTitleColor }}>
                      {item.name}
                    </h4>
                    <span
                      className="shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-sm font-extrabold transition-transform duration-300 group-hover:scale-105 sm:text-base"
                      style={{
                        color: priceColor,
                        backgroundColor: withAlpha(accentColor, 0.12),
                      }}
                    >
                      {item.price}
                    </span>
                  </div>
                  {item.desc && (
                    <p className="mt-1 text-xs leading-relaxed opacity-80" style={{ color: cardTextColor }}>
                      {item.desc}
                    </p>
                  )}
                </div>
              </div>
              </StaggerItem>
              );
            })}
          </Stagger>
        )}
        </AnimatePresence>
        </div>

        <CanvasAddCardBar
          dark
          label={`Thêm thẻ món vào "${currentTab.label}"`}
          isEmpty={currentTab.ctrl.items.length === 0}
          onClick={() => currentTab.ctrl.addCard()}
        />

        {ctaNote && (
          <Reveal as="p" delay={0.15} className="mt-8 text-pretty text-center text-xs opacity-70" style={{ color: cardTextColor }}>
            {ctaNote}
          </Reveal>
        )}
      </div>
    </section>
  );
}
