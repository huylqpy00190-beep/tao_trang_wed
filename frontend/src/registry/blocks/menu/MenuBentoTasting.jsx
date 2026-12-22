import React, { useState } from 'react';
import { Scale, Check, Plus, Sparkles, ArrowRight } from 'lucide-react';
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
  StaggerContainer,
  StaggerItem,
  withAlpha,
} from '../../../components/motion/index.js';

const DEFAULT_MARKET_ITEMS = [
  {
    name: 'Tôm Hùm Bông Nha Trang',
    status: 'Đang bơi tại bể',
    unit: '195.000đ / 100g (Size 1.0 – 1.4kg)',
    styles: 'Sashimi & Cháo đầu tôm | Nướng phô mai đút lò | Hấp tỏi bơ chanh',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Cua Thịt Cà Mau Dây Nhỏ',
    status: 'Nhập mới sáng nay',
    unit: '89.000đ / 100g (Bao chắc thịt 100%)',
    styles: 'Rang me miền Nam | Sốt tiêu đen Singapore | Hấp bia sả tươi',
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Cá Mú Đỏ Thiên Nhiên Phú Quốc',
    status: 'Đang bơi tại bể',
    unit: '145.000đ / 100g (Size 1.2 – 1.8kg)',
    styles: 'Hấp xì dầu Hồng Kông | Phi lê nhúng lẩu thanh | Nướng muối ớt xanh',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Bào Ngư Hàn Quốc Sống',
    status: 'Bể lạnh 12°C',
    unit: '135.000đ / Con (Size lớn 10 con/kg)',
    styles: 'Nướng mỡ hành đậu phộng | Sốt dầu hào nấm đông cô | Tiềm thuốc bắc',
    image:
      'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Thăn Ngoại Bò Wagyu Cắt Tại Bàn',
    status: 'Tủ ủ khô Dry-Aged',
    unit: '360.000đ / 100g (Cắt tối thiểu 250g)',
    styles: 'Nướng than Binchotan | Áp chảo bơ thảo mộc | Sốt tiêu xanh Phú Quốc',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
  },
];

const NEW_MARKET_ITEM = {
  name: 'Nguyên liệu tươi sống mới',
  status: 'Tươi trong ngày',
  unit: '120.000đ / 100g',
  styles: 'Hấp Hồng Kông | Nướng than hoa | Sốt bơ tỏi',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
};

function normalizeMarketItem(item = {}, idx = 0) {
  const fallback = DEFAULT_MARKET_ITEMS[idx % DEFAULT_MARKET_ITEMS.length] || DEFAULT_MARKET_ITEMS[0];
  return {
    ...item,
    name: item.name || fallback.name,
    status: item.status || item.dietary || item.tag || fallback.status,
    unit: item.unit || item.price || fallback.unit,
    styles: item.styles || fallback.styles,
    image: item.image || fallback.image,
  };
}

export const MenuBentoTastingConfig = {
  type: 'MenuBentoTasting',
  category: '04_menu',
  variantCode: '05 · Quầy Tươi & Thời Giá',
  iconName: 'Scale',
  label: '05 · Bảng Quầy Hải Sản Tươi Sống & Chọn Kiểu Chế Biến',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'QUẦY TƯƠI SỐNG & THỜI GIÁ NIÊM YẾT',
    heading: 'Chọn nguyên liệu tươi tại bể & kiểu chế biến yêu thích',
    noteText:
      'Cam kết cân điện tử minh bạch tại bàn trước khi vào bếp · Miễn phí công chế biến 01 kiểu đầu tiên.',
    items: DEFAULT_MARKET_ITEMS,
    ctaLabel: 'Gửi danh sách món giữ trước',
    ctaHref: '#booking',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    accentColor: '#0f766e',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề bảng quầy tươi sống', type: 'text' },
    { key: 'noteText', label: 'Ghi chú cam kết cân định lượng', type: 'textarea' },
    {
      key: 'items',
      label: 'Danh sách mặt hàng tươi sống & kiểu chế biến',
      type: 'cardList',
      itemLabel: 'Món tươi sống',
      addLabel: 'Thêm mặt hàng mới',
      titleKey: 'name',
      subtitleKey: 'unit',
      imageKey: 'image',
      defaultItems: DEFAULT_MARKET_ITEMS,
      defaultItem: NEW_MARKET_ITEM,
      normalizeItem: normalizeMarketItem,
      fields: [
        { key: 'name', label: 'Tên hải sản / Nguyên liệu', type: 'text' },
        { key: 'status', label: 'Trạng thái tươi sống', type: 'text' },
        { key: 'unit', label: 'Đơn giá niêm yết & Quy cách', type: 'text' },
        {
          key: 'styles',
          label: 'Các kiểu chế biến (ngăn cách bởi dấu |)',
          type: 'textarea',
        },
        { key: 'image', label: 'Ảnh thực tế nguyên liệu', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Giữ món trước', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Giữ món', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Ghi chú phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền bảng niêm yết', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền dòng niêm yết', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu đơn giá niêm yết', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuBentoTasting(props) {
  const {
    eyebrow = '',
    heading = '',
    noteText = '',
    ctaLabel = 'Gửi danh sách món giữ trước',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#0f766e',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');

  const { items, addCard, removeCard } = useCanvasCardList({
    propKey: 'items',
    resolvedProps: props,
    defaultItems: DEFAULT_MARKET_ITEMS,
    newItemTemplate: NEW_MARKET_ITEM,
    normalizeItem: normalizeMarketItem,
  });

  // Lưu kiểu chế biến khách chọn và danh sách món khách đánh dấu giữ trước
  const [selectedStyles, setSelectedStyles] = useState({});
  const [pickedRows, setPickedRows] = useState({});

  const togglePickRow = (idx) => {
    setPickedRows((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const pickedCount = Object.values(pickedRows).filter(Boolean).length;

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
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Bảng Niêm Yết Quầy Tươi */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            {eyebrow && (
              <ScrollReveal direction="up" delay={0.04}>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                  style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                >
                  <Scale className="h-3.5 w-3.5" />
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
          </div>

          {noteText && (
            <ScrollReveal
              direction="right"
              delay={0.18}
              className="max-w-md rounded-2xl border px-4 py-3 text-xs leading-relaxed"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
                color: theme.cardTextColor,
              }}
            >
              <Sparkles
                className="mr-1.5 inline h-3.5 w-3.5"
                style={{ color: theme.accentColor }}
              />
              {noteText}
            </ScrollReveal>
          )}
        </div>

        {/* Bảng Dữ Liệu Quầy Tươi Sống (Market Board Table) */}
        <div
          className="overflow-hidden rounded-3xl border shadow-lg"
          style={{
            backgroundColor: theme.cardBgColor,
            borderColor: theme.cardBorderColor,
          }}
        >
          {/* Tiêu đề cột Desktop */}
          <div
            className="hidden grid-cols-12 border-b px-6 py-3.5 text-[11px] font-extrabold uppercase tracking-wider lg:grid"
            style={{
              borderColor: theme.cardBorderColor,
              color: theme.cardTextColor,
              backgroundColor: theme.isDarkCardBg
                ? 'rgba(255,255,255,0.03)'
                : 'rgba(15,23,42,0.025)',
            }}
          >
            <div className="col-span-4">Nguyên liệu & Trạng thái bể</div>
            <div className="col-span-3">Đơn giá niêm yết</div>
            <div className="col-span-3">Chọn kiểu chế biến</div>
            <div className="col-span-2 text-right">Giữ trước</div>
          </div>

          {/* Các dòng hải sản / nguyên liệu */}
          <StaggerContainer stagger={0.07} className="divide-y" style={{ borderColor: theme.cardBorderColor }}>
            {items.map((item, idx) => {
              const styleOptions = String(item.styles || '')
                .split('|')
                .map((s) => s.trim())
                .filter(Boolean);
              const chosenStyle = selectedStyles[idx] ?? styleOptions[0] ?? '';
              const isPicked = Boolean(pickedRows[idx]);

              return (
                <StaggerItem
                  key={idx}
                  className="group relative grid grid-cols-1 items-center gap-3.5 p-4 transition-colors duration-200 hover:bg-black/[0.02] sm:grid-cols-12 sm:gap-4 sm:p-5 lg:px-6"
                  style={{
                    borderColor: theme.cardBorderColor,
                    backgroundColor: isPicked ? withAlpha(theme.accentColor, 0.06) : undefined,
                  }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá mặt hàng ${item.name || idx + 1}`}
                    onClick={() => removeCard(idx)}
                  />

                  {/* Cột 1: Ảnh + Tên + Nhãn Bể */}
                  <div className="flex items-center gap-3.5 sm:col-span-8 lg:col-span-4">
                    {item.image && (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow-sm sm:h-16 sm:w-16">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="agy-dish-img h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div
                        className="text-sm font-extrabold sm:text-base"
                        style={{ color: theme.cardTitleColor }}
                      >
                        {item.name}
                      </div>
                      {item.status && (
                        <span
                          className="mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                          style={{
                            backgroundColor: theme.badgeBgColor,
                            color: theme.badgeTextColor,
                          }}
                        >
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                          {item.status}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Cột 2: Đơn giá */}
                  <div className="sm:col-span-4 sm:text-right lg:col-span-3 lg:text-left">
                    <div className="text-sm font-black" style={{ color: theme.priceColor }}>
                      {item.unit}
                    </div>
                  </div>

                  {/* Cột 3: Nút chọn kiểu chế biến */}
                  <div className="flex flex-wrap gap-1.5 sm:col-span-8 lg:col-span-3">
                    {styleOptions.map((st, sIdx) => {
                      const active = chosenStyle === st;
                      return (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={() => setSelectedStyles((p) => ({ ...p, [idx]: st }))}
                          className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer"
                          style={{
                            borderColor: active ? theme.accentColor : theme.cardBorderColor,
                            backgroundColor: active ? theme.badgeBgColor : 'transparent',
                            color: active ? theme.badgeTextColor : theme.cardTextColor,
                          }}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>

                  {/* Cột 4: Nút đánh dấu giữ món */}
                  <div className="flex justify-start sm:col-span-4 sm:justify-end lg:col-span-2">
                    <button
                      type="button"
                      onClick={() => togglePickRow(idx)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all sm:w-auto cursor-pointer"
                      style={{
                        borderColor: isPicked ? theme.accentColor : theme.cardBorderColor,
                        backgroundColor: isPicked ? theme.buttonBgColor : 'transparent',
                        color: isPicked ? theme.buttonTextColor : theme.cardTitleColor,
                      }}
                    >
                      {isPicked ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      <span>{isPicked ? 'Đã chọn' : 'Giữ món'}</span>
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        <CanvasAddCardBar
          label="Thêm mặt hàng tươi sống vào bảng niêm yết"
          isEmpty={items.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />

        {/* Thanh tóm tắt đặt giữ món */}
        <ScrollReveal
          direction="up"
          delay={0.14}
          className="flex flex-col items-stretch justify-between gap-4 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center"
          style={{
            backgroundColor: theme.cardBgColor,
            borderColor: theme.cardBorderColor,
          }}
        >
          <div className="text-xs sm:text-sm" style={{ color: theme.cardTextColor }}>
            {pickedCount > 0 ? (
              <span>
                Bạn đã đánh dấu{' '}
                <strong style={{ color: theme.priceColor }}>{pickedCount} món tươi sống</strong> để
                bếp chuẩn bị trước khi đến bàn.
              </span>
            ) : (
              <span>
                Chọn trước món tươi tại bể và kiểu chế biến để nhà hàng giữ nguyên liệu ngon nhất cho
                bàn tiệc của bạn.
              </span>
            )}
          </div>

          {ctaLabel && (
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold shadow-sm sm:text-sm no-underline"
              style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
            >
              <span>
                {ctaLabel} {pickedCount > 0 ? `(${pickedCount})` : ''}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </ShineButton>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
