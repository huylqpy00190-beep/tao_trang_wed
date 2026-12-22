import React from 'react';
import { Flame } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import {
  HoverLiftCard,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  withAlpha,
} from '../../../components/motion/index.js';


const DEFAULT_DISHES = [
  {
    name: 'Thăn Ngoại Bò Wagyu Áp Chảo',
    price: '690.000đ',
    badge: 'Best Seller',
    desc: 'Bò Wagyu Úc MB7+, sốt tiêu đen Phú Quốc, khoai tây nghiền nấm Truffle.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cá Hồi Na Uy Nướng Thảo Mộc',
    price: '385.000đ',
    badge: 'Chef Choice',
    desc: 'Cá hồi tươi phi lê áp chảo giòn da, măng tây xanh và sốt chanh dây bơ Pháp.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Mỳ Ý Hải Sản Sốt Cà Chua Nướng',
    price: '295.000đ',
    badge: 'Yêu thích',
    desc: 'Tôm sú, vẹm xanh New Zealand, mực ống tươi cùng lá húng quế Ý.',
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Súp Bí Đỏ Kem Tươi & Sò Điệp',
    price: '185.000đ',
    badge: 'Khai vị',
    desc: 'Sò điệp Hokkaido áp chảo vàng đều trên nền súp bí đỏ Nhật mịn mượt.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Sườn Cừu Pháp Nướng Hương Thảo',
    price: '620.000đ',
    badge: 'Đặc sản',
    desc: 'Sườn cừu non ướp lá Rosemary, tỏi nướng nguyên củ và sốt vang đỏ Bordeaux.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Bánh Lava Chocolate Tan Chảy',
    price: '145.000đ',
    badge: 'Tráng miệng',
    desc: 'Sô-cô-la đen Bỉ 70% nóng hổi dùng kèm kem tươi Vanilla Madagascar.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_DISH_TEMPLATE = {
  name: 'Món Đặc Sản Mới',
  price: '285.000đ',
  badge: 'Món mới',
  desc: 'Nguyên liệu tươi ngon tuyển chọn và chế biến theo công thức độc quyền của Bếp trưởng.',
  image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
};

export const MenuGridCardsConfig = {
  type: 'MenuGridCards',
  category: '04_menu',
  variantCode: '01 · Lưới thẻ',
  iconName: 'Utensils',
  label: '01 · Thực Đơn Lưới Thẻ Có Ảnh',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'THỰC ĐƠN ĐẶC TRƯNG',
    heading: 'Món Ngon Tuyển Chọn Bởi Bếp Trưởng {{business.name}}',
    subheading: 'Chế biến tươi mới ngay khi gọi món với nguồn nguyên liệu chuẩn quốc tế.',
    dishes: DEFAULT_DISHES,
    textColor: '#0f172a',
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả phụ', type: 'textarea' },
    {
      key: 'dishes',
      label: 'Danh sách Thẻ món ăn',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_DISHES,
      defaultItem: NEW_DISH_TEMPLATE,
      fields: [
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'badge', label: 'Nhãn góc ảnh (để trống nếu ẩn)', type: 'text' },
        { key: 'desc', label: 'Mô tả món ăn', type: 'textarea' },
        { key: 'image', label: 'Hình ảnh món ăn', type: 'image' },
      ],
    },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu giá & nhãn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
  ],
};

export default function MenuGridCards(props) {
  let {
    eyebrow = 'THỰC ĐƠN ĐẶC TRƯNG',
    heading = '',
    subheading = '',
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
    { accentColor: '#d97706', backgroundColor: '#ffffff', textColor: '#0f172a' }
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


  const { items: list, addCard, removeCard } = useCanvasCardList({
    propKey: 'dishes',
    resolvedProps: props,
    defaultItems: DEFAULT_DISHES,
    newItemTemplate: NEW_DISH_TEMPLATE,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.04}>
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
                {eyebrow}
              </span>
            </ScrollReveal>
          )}
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.12}
            className="mt-2 text-balance text-2xl font-extrabold sm:text-4xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
          {subheading && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.2}
              className="mt-3 text-pretty text-sm opacity-80 sm:text-base"
              style={{ color: subtitleColor }}
            >
              {subheading}
            </ScrollReveal>
          )}
        </div>

        {list.length > 0 && (
          <StaggerContainer stagger={0.08} className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {list.map((dish, idx) => (
              <StaggerItem key={idx} className="h-full">
                <HoverLiftCard
                  as="article"
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm"
                  style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá thẻ "${dish.name || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />

                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    {dish.image && (
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="agy-dish-img h-full w-full object-cover"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    {dish.badge && (
                      <span
                        className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold shadow transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundColor: badgeBgColor, color: badgeTextColor }}
                      >
                        <Flame className="agy-icon-micro h-3 w-3" />
                        {dish.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-bold transition-colors" style={{ color: cardTitleColor }}>
                          {dish.name}
                        </h3>
                        <span
                          className="shrink-0 whitespace-nowrap rounded-lg px-2 py-0.5 text-base font-extrabold transition-colors duration-300"
                          style={{
                            color: priceColor,
                            backgroundColor: withAlpha(accentColor, 0.1),
                          }}
                        >
                          {dish.price}
                        </span>
                      </div>
                      {dish.desc && (
                        <p className="mt-2 text-xs leading-relaxed opacity-75" style={{ color: cardTextColor }}>
                          {dish.desc}
                        </p>
                      )}
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ món ăn"
          isEmpty={list.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
