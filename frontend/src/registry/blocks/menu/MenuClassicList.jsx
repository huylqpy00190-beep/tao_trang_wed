import React from 'react';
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
} from '../../../components/motion/index.js';


const LEFT_COL = [
  { name: 'Gan Ngỗng Pháp Áp Chảo', price: '420.000đ', detail: 'Sốt táo xanh caramel, bánh mì Brioche nướng bơ' },
  { name: 'Hàu Pháp Fine de Claire (6 con)', price: '360.000đ', detail: 'Dùng kèm chanh vàng, sốt giấm hành tím truyền thống' },
  { name: 'Salad Cá Ngừ Đại Dương Áp Tái', price: '245.000đ', detail: 'Rau rocket hữu cơ, quả bơ, sốt mè rang Nhật Bản' },
  { name: 'Súp Nấm Truffle Đen Rừng Ý', price: '210.000đ', detail: 'Nấm tổng hợp hầm kem tươi và dầu nấm Truffle nguyên chất' },
];

const RIGHT_COL = [
  { name: 'Thăn Nội Bò Mỹ Black Angus (250g)', price: '650.000đ', detail: 'Nướng than gỗ sồi, khoai tây đút lò phô mai Parmesan' },
  { name: 'Tôm Hùm Bông Đút Lò Phô Mai', price: '890.000đ', detail: 'Tôm hùm tươi sống, sốt kem Cognac & phô mai Gruyère' },
  { name: 'Ức Vịt Pháp Áp Chảo Sốt Cam', price: '390.000đ', detail: 'Da vịt giòn, cà rốt baby glazes mật ong rừng' },
  { name: 'Cá Tuyết Đen Hấp Xì Dầu Thượng Hạng', price: '580.000đ', detail: 'Cá tuyết Bắc Cực, gừng sợi, hành lá và nước tương ủ lâu năm' },
];

const NEW_MENU_ROW = {
  name: 'Món Mới Tuyển Chọn',
  price: '290.000đ',
  detail: 'Chế biến theo phong cách Âu tinh tế từ nguyên liệu tươi trong ngày',
};

export const MenuClassicListConfig = {
  type: 'MenuClassicList',
  category: '04_menu',
  variantCode: '02 · Cổ điển',
  iconName: 'BookOpen',
  label: '02 · Thực Đơn Âu 2 Cột Chấm Dòng',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    heading: 'Thực Đơn À La Carte — {{business.name}}',
    subheading: 'Giá chưa bao gồm VAT. Vui lòng báo trước với nhân viên nếu quý khách có dị ứng thực phẩm.',
    leftGroupTitle: 'Khai Vị & Súp Nóng',
    leftItems: LEFT_COL,
    rightGroupTitle: 'Món Chính Đặc Sắc',
    rightItems: RIGHT_COL,
    textColor: '#0f172a',
    backgroundColor: '#fafaf9',
    accentColor: '#b45309',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Thực đơn', type: 'text' },
    { key: 'subheading', label: 'Ghi chú thực đơn', type: 'textarea' },
    { key: 'leftGroupTitle', label: 'Tiêu đề cột trái', type: 'text' },
    {
      key: 'leftItems',
      label: 'Món ăn Cột trái',
      type: 'cardList',
      itemLabel: 'Món',
      addLabel: 'Thêm món',
      titleKey: 'name',
      subtitleKey: 'price',
      defaultItems: LEFT_COL,
      defaultItem: NEW_MENU_ROW,
      fields: [
        { key: 'name', label: 'Tên món', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'detail', label: 'Mô tả thành phần', type: 'textarea' },
      ],
    },
    { key: 'rightGroupTitle', label: 'Tiêu đề cột phải', type: 'text' },
    {
      key: 'rightItems',
      label: 'Món ăn Cột phải',
      type: 'cardList',
      itemLabel: 'Món',
      addLabel: 'Thêm món',
      titleKey: 'name',
      subtitleKey: 'price',
      defaultItems: RIGHT_COL,
      defaultItem: NEW_MENU_ROW,
      fields: [
        { key: 'name', label: 'Tên món', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'detail', label: 'Mô tả thành phần', type: 'textarea' },
      ],
    },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền giấy thực đơn', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
  ],
};

export default function MenuClassicList(props) {
  let {
    heading = 'Thực Đơn À La Carte',
    subheading = '',
    leftGroupTitle = 'Khai Vị & Súp Nóng',
    rightGroupTitle = 'Món Chính Đặc Sắc',
    textColor,
    backgroundColor,
    accentColor,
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
    { accentColor: '#b45309', backgroundColor: '#fafaf9', textColor: '#0f172a' }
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


  const leftList = useCanvasCardList({
    propKey: 'leftItems',
    resolvedProps: props,
    defaultItems: LEFT_COL,
    newItemTemplate: NEW_MENU_ROW,
  });

  const rightList = useCanvasCardList({
    propKey: 'rightItems',
    resolvedProps: props,
    defaultItems: RIGHT_COL,
    newItemTemplate: NEW_MENU_ROW,
  });

  const renderColumn = (groupTitle, cardCtrl, revealDir) => (
    <ScrollReveal direction={revealDir} delay={0.1}>
      <HoverLiftCard
        lift={4}
        className="h-full rounded-2xl border p-5 shadow-sm sm:p-7"
        style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
      >
        <h3
          className="mb-5 border-b pb-3 font-serif text-lg font-bold sm:mb-6 sm:text-xl"
          style={{ color: accentColor, borderColor: `${accentColor}33` }}
        >
          {groupTitle}
        </h3>
        <StaggerContainer stagger={0.065} className="space-y-4 sm:space-y-5">
          {cardCtrl.items.map((item, idx) => (
            <StaggerItem
              key={idx}
              className="group relative -mx-2 rounded-xl px-2 py-1.5 pr-7 transition-colors duration-200 hover:bg-black/[0.025] sm:pr-8"
            >
              <CanvasCardDeleteButton
                title={`Xoá "${item.name || idx + 1}"`}
                className="top-1 right-1"
                onClick={() => cardCtrl.removeCard(idx)}
              />
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-bold transition-transform duration-200 group-hover:translate-x-0.5" style={{ color: cardTitleColor }}>
                  {item.name}
                </span>
                <span
                  className="hidden flex-1 border-b border-dotted border-slate-300 transition-colors duration-200 sm:block"
                  style={{ borderColor: `${accentColor}45` }}
                />
                <span
                  className="shrink-0 whitespace-nowrap font-extrabold transition-transform duration-200 group-hover:scale-105"
                  style={{ color: priceColor }}
                >
                  {item.price}
                </span>
              </div>
              {item.detail && (
                <p className="mt-1 text-xs leading-relaxed opacity-70" style={{ color: cardTextColor }}>
                  {item.detail}
                </p>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>

        <CanvasAddCardBar
          label="Thêm món vào cột này"
          isEmpty={cardCtrl.items.length === 0}
          onClick={() => cardCtrl.addCard()}
        />
      </HoverLiftCard>
    </ScrollReveal>
  );

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.05}
            className="text-balance font-serif text-2xl font-bold sm:text-4xl"
            style={{ color: titleColor }}
          >
            {heading}
          </ScrollReveal>
          {subheading && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.14}
              className="mx-auto mt-2 max-w-xl text-pretty text-xs opacity-75"
              style={{ color: subtitleColor }}
            >
              {subheading}
            </ScrollReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {renderColumn(leftGroupTitle, leftList, 'left')}
          {renderColumn(rightGroupTitle, rightList, 'right')}
        </div>
      </div>
    </section>
  );
}
