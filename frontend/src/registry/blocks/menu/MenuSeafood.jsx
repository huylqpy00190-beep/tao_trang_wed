import React, { useMemo, useState } from 'react';
import { Anchor, Scale, Sparkles, Check, ArrowRight } from 'lucide-react';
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

const DEFAULT_SEAFOOD_ITEMS = [
  {
    name: 'Tôm Hùm Bông Nha Trang Bơi Bể',
    category: 'Tươi sống',
    status: 'Đang bơi tại bể kính',
    unitPrice: '195.000đ / 100g',
    weightHint: 'Size 1.0 – 1.4kg · Cân tại bàn',
    styles: 'Sashimi & Cháo đầu tôm | Nướng phô mai đút lò | Hấp bơ tỏi chanh vàng',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Cua Thịt Cà Mau Dây Nhỏ Tuyển Chọn',
    category: 'Tươi sống',
    status: 'Nhập ghe sớm 06:00',
    unitPrice: '92.000đ / 100g',
    weightHint: 'Bao chắc thịt 100%',
    styles: 'Rang me miền Nam | Sốt tiêu đen Singapore | Hấp bia sả tươi',
    image:
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Cá Mú Đỏ Thiên Nhiên Phú Quốc',
    category: 'Nướng',
    status: 'Đang bơi tại bể kính',
    unitPrice: '148.000đ / 100g',
    weightHint: 'Size 1.2 – 1.8kg',
    styles: 'Nướng muối ớt xanh | Hấp xì dầu Hồng Kông | Phi lê nhúng lẩu thanh',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Bào Ngư Đen Sống Bể Lạnh 12°C',
    category: 'Nướng',
    status: 'Bể nước biển lạnh 12°C',
    unitPrice: '135.000đ / Con',
    weightHint: 'Size đại 10 con/kg',
    styles: 'Nướng mỡ hành đậu phộng | Sốt dầu hào nấm đông cô | Tiềm thảo mộc',
    image:
      'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Khay Sashimi Đại Dương & Nhím Biển Uni',
    category: 'Sashimi',
    status: 'Khay đá tuyết Raw Bar',
    unitPrice: '890.000đ / Khay',
    weightHint: 'Phục vụ 2 – 3 thực khách',
    styles: 'Cá ngừ đại dương | Sò điệp Hokkaido | Nhím biển tươi & Wasabi mài',
    image:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
  },
];

const NEW_SEAFOOD_ITEM = {
  name: 'Hải Sản Tươi Bơi Bể Mới',
  category: 'Tươi sống',
  status: 'Đang bơi tại bể',
  unitPrice: '125.000đ / 100g',
  weightHint: 'Cân điện tử minh bạch tại bàn',
  styles: 'Hấp Hồng Kông | Nướng bơ tỏi | Sashimi',
  image:
    'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1000&q=80',
};

function normalizeSeafoodItem(item = {}, idx = 0) {
  const fb = DEFAULT_SEAFOOD_ITEMS[idx % DEFAULT_SEAFOOD_ITEMS.length];
  return {
    ...item,
    name: item.name || fb.name,
    category: item.category || fb.category,
    status: item.status || item.badge || item.tag || fb.status,
    unitPrice: item.unitPrice || item.price || item.unit || fb.unitPrice,
    weightHint: item.weightHint || item.origin || fb.weightHint,
    styles: item.styles || item.desc || item.detail || fb.styles,
    image: item.image || item.img || fb.image,
  };
}

export const MenuSeafoodConfig = {
  type: 'MenuSeafood',
  category: '04_menu',
  variantCode: '06 · Seafood Raw Bar',
  iconName: 'Scale',
  label: '06 · Premium Seafood & Raw Bar (Live Tank Market Ledger)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: '24 BỂ HẢI SẢN BƠI SỐNG · CÂN MINH BẠCH TẠI BÀN',
    heading: 'Bảng Niêm Yết Thời Giá Bể Kính & Chọn Kiểu Chế Biến',
    subheading:
      'Bảng điện tử niêm yết thời giá cập nhật mỗi sáng — chạm chọn kiểu chế biến yêu thích cho từng loại hải sản đang bơi.',
    allFilterLabel: 'Tất cả bể',
    items: DEFAULT_SEAFOOD_ITEMS,
    ctaLabel: 'Giữ trước hải sản & Đặt bàn',
    ctaHref: '#booking',
    backgroundColor: '#061423',
    textColor: '#ecf6ff',
    accentColor: '#2dd4bf',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề bảng thời giá hải sản', type: 'text' },
    { key: 'subheading', label: 'Ghi chú cân định lượng & chế biến', type: 'textarea' },
    { key: 'allFilterLabel', label: 'Nhãn nút lọc Tất cả', type: 'text' },
    {
      key: 'items',
      label: 'Danh sách dòng niêm yết hải sản bể kính',
      type: 'cardList',
      itemLabel: 'Hải sản',
      addLabel: 'Thêm dòng hải sản mới',
      titleKey: 'name',
      subtitleKey: 'unitPrice',
      imageKey: 'image',
      defaultItems: DEFAULT_SEAFOOD_ITEMS,
      defaultItem: NEW_SEAFOOD_ITEM,
      normalizeItem: normalizeSeafoodItem,
      fields: [
        { key: 'name', label: 'Tên hải sản', type: 'text' },
        { key: 'category', label: 'Phân khu bể lọc (Tươi sống / Nướng / Sashimi)', type: 'text' },
        { key: 'status', label: 'Trạng thái tại bể', type: 'text' },
        { key: 'unitPrice', label: 'Đơn giá niêm yết theo trọng lượng / đơn vị', type: 'text' },
        { key: 'weightHint', label: 'Quy cách kích cỡ (VD: Size 1.0 – 1.4kg)', type: 'text' },
        {
          key: 'styles',
          label: 'Các kiểu chế biến (ngăn cách bởi dấu |)',
          type: 'textarea',
        },
        { key: 'image', label: 'Ảnh thực tế hải sản', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Giữ hải sản', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Giữ hải sản', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền đại dương sâu', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu ngọc biển điểm nhấn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu ghi chú phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền dải kính mờ niêm yết', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền khung kính', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên hải sản', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả & quy cách', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu đơn giá niêm yết', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuSeafood(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    allFilterLabel = 'Tất cả bể',
    ctaLabel = 'Giữ trước hải sản & Đặt bàn',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#2dd4bf',
    backgroundColor: '#061423',
    textColor: '#ecf6ff',
    darkCardBgColor: '#0c2238',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items, addCard, removeCard } = useCanvasCardList({
    propKey: 'items',
    resolvedProps: props,
    defaultItems: DEFAULT_SEAFOOD_ITEMS,
    newItemTemplate: NEW_SEAFOOD_ITEM,
    normalizeItem: normalizeSeafoodItem,
  });

  const categories = useMemo(() => {
    const unique = [];
    for (const it of items) {
      const cat = String(it.category || '').trim();
      if (cat && !unique.includes(cat)) unique.push(cat);
    }
    return [allFilterLabel || 'Tất cả', ...unique];
  }, [items, allFilterLabel]);

  const [activeCat, setActiveCat] = useState(categories[0]);
  const [selectedStyleByRow, setSelectedStyleByRow] = useState({});
  const effectiveCat = categories.includes(activeCat) ? activeCat : categories[0];

  const visibleItems = useMemo(() => {
    const mapped = items.map((item, originalIndex) => ({ item, originalIndex }));
    if (effectiveCat === categories[0]) return mapped;
    return mapped.filter(
      ({ item }) => String(item.category || '').trim() === effectiveCat
    );
  }, [items, effectiveCat, categories]);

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
      {/* Ánh sáng khúc xạ đại dương nền (z-0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 z-0 h-80 w-[560px] rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${withAlpha(theme.accentColor, 0.2)} 0%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Thanh Đầu Bảng Niêm Yết Đại Dương + Trạng Thái Nhiệt Độ Bể */}
        <div
          className="rounded-3xl border p-6 backdrop-blur-xl sm:p-8"
          style={{
            backgroundColor: withAlpha(theme.cardBgColor, 0.68),
            borderColor: withAlpha(theme.accentColor, 0.26),
          }}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <ScrollReveal direction="up" className="max-w-3xl">
              {eyebrow && (
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em]">
                  <Anchor className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                  <span style={{ color: theme.accentColor }}>{eyebrow}</span>
                </div>
              )}

              {heading && (
                <h2
                  className="mt-3 font-serif text-3xl font-bold leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.55rem]"
                  style={{ color: theme.titleColor }}
                >
                  {heading}
                </h2>
              )}

              {subheading && (
                <p
                  className="mt-2.5 max-w-2xl text-sm leading-relaxed opacity-85 text-pretty sm:text-base"
                  style={{ color: theme.subtitleColor }}
                >
                  {subheading}
                </p>
              )}
            </ScrollReveal>

            {/* Bộ lọc phân khu bể hải sản */}
            {categories.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const active = cat === effectiveCat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCat(cat)}
                      className="cursor-pointer whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all"
                      style={{
                        borderColor: active
                          ? theme.accentColor
                          : withAlpha(theme.textColor, 0.2),
                        backgroundColor: active ? theme.accentColor : 'transparent',
                        color: active ? '#04131f' : theme.textColor,
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Thanh tiêu đề cột bảng niêm yết trên Desktop */}
          <div
            className="mt-8 hidden grid-cols-[150px_minmax(0,2.2fr)_minmax(0,2.6fr)_185px] items-center gap-5 border-y py-3 text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 lg:grid"
            style={{ borderColor: withAlpha(theme.accentColor, 0.2) }}
          >
            <span>Hình ảnh bể sống</span>
            <span>Loài hải sản & Quy cách cân</span>
            <span>Chạm chọn kiểu chế biến tại bếp</span>
            <span className="text-right">Thời giá niêm yết</span>
          </div>

          {/* Bảng Dải Ngang Kính Mờ (Full-Width Horizontal Glassmorphic Market Ledger Strips) */}
          <div key={effectiveCat} className="mt-4 space-y-3.5">
            {visibleItems.map(({ item, originalIndex }, idx) => {
              const styleOptions = String(item.styles || '')
                .split('|')
                .map((s) => s.trim())
                .filter(Boolean);
              const activeStyleIdx = selectedStyleByRow[originalIndex] ?? 0;

              return (
                <article
                  key={`${item.name}-${originalIndex}`}
                  className="msf-ledger-row group relative grid grid-cols-1 items-center gap-4 rounded-2xl border p-3.5 backdrop-blur-md sm:p-4 lg:grid-cols-[150px_minmax(0,2.2fr)_minmax(0,2.6fr)_185px] lg:gap-5"
                  style={{
                    backgroundColor: props.cardBgColor || withAlpha(theme.backgroundColor, 0.55),
                    borderColor: props.cardBorderColor || withAlpha(theme.accentColor, 0.22),
                  }}
                >
                  <CanvasCardDeleteButton
                    title="Xoá dòng hải sản này"
                    onClick={() => removeCard(originalIndex)}
                  />

                  {/* Vệt sáng khúc xạ nước (Caustic Light Sheen) quét ngang dải kính */}
                  <span aria-hidden="true" className="msf-caustic-sheen absolute inset-0 z-10" />

                  {/* Cột 1: Ảnh mở bằng Wave Clip-Path Reveal */}
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900 ${
                      isEditMode ? '' : 'msf-wave-reveal'
                    }`}
                    style={{ '--wave-delay': `${Math.min(idx * 0.06, 0.34)}s` }}
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                  </div>

                  {/* Cột 2: Tên hải sản + Trạng thái đèn Sonar + Quy cách */}
                  <div className="min-w-0">
                    {item.status && (
                      <div
                        className="inline-flex items-center gap-2 whitespace-nowrap text-[11px] font-bold"
                        style={{ color: theme.accentColor }}
                      >
                        <span
                          className={`relative inline-block h-2 w-2 rounded-full ${
                            isEditMode ? '' : 'msf-sonar-dot'
                          }`}
                          style={{
                            backgroundColor: theme.accentColor,
                            color: theme.accentColor,
                          }}
                        />
                        <span>{item.status}</span>
                      </div>
                    )}

                    <h3
                      className="mt-1 text-lg font-bold leading-[1.24] text-balance"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {item.name}
                    </h3>

                    {item.weightHint && (
                      <div
                        className="mt-1 inline-flex items-center gap-1.5 text-xs opacity-75"
                        style={{ color: theme.cardTextColor }}
                      >
                        <Scale className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                        <span>{item.weightHint}</span>
                      </div>
                    )}
                  </div>

                  {/* Cột 3: Nút chọn kiểu chế biến trực tiếp */}
                  <div className="min-w-0">
                    <div
                      className="mb-1.5 flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider opacity-70 lg:hidden"
                      style={{ color: theme.cardTextColor }}
                    >
                      <Sparkles className="h-3 w-3 shrink-0" style={{ color: theme.accentColor }} />
                      <span>Chọn kiểu chế biến:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {styleOptions.map((st, sIdx) => {
                        const chosen = sIdx === activeStyleIdx;
                        return (
                          <button
                            key={`${st}-${sIdx}`}
                            type="button"
                            onClick={() =>
                              setSelectedStyleByRow((prev) => ({
                                ...prev,
                                [originalIndex]: sIdx,
                              }))
                            }
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
                            style={{
                              borderColor: chosen
                                ? theme.accentColor
                                : withAlpha(theme.cardTextColor, 0.22),
                              backgroundColor: chosen
                                ? withAlpha(theme.accentColor, 0.18)
                                : 'transparent',
                              color: chosen ? theme.cardTitleColor : theme.cardTextColor,
                            }}
                          >
                            {chosen && (
                              <Check className="h-3 w-3 shrink-0" style={{ color: theme.accentColor }} />
                            )}
                            <span>{st}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cột 4: Hộp Đơn Giá Cân Điện Tử */}
                  <div className="flex items-center justify-between border-t pt-3 lg:flex-col lg:items-end lg:justify-center lg:border-t-0 lg:pt-0"
                    style={{ borderColor: withAlpha(theme.accentColor, 0.16) }}
                  >
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider opacity-65 lg:mb-1">
                      Đơn giá bể
                    </span>
                    {item.unitPrice && (
                      <span
                        className="whitespace-nowrap rounded-xl border px-3 py-1.5 font-mono text-sm font-black"
                        style={{
                          borderColor: withAlpha(theme.accentColor, 0.45),
                          backgroundColor: withAlpha(theme.accentColor, 0.14),
                          color: theme.priceColor,
                        }}
                      >
                        {item.unitPrice}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <CanvasAddCardBar
            label="Thêm dòng hải sản vào bảng thời giá"
            isEmpty={items.length === 0}
            dark={theme.isDarkBg}
            onClick={() =>
              addCard({
                ...NEW_SEAFOOD_ITEM,
                category:
                  effectiveCat !== categories[0] ? effectiveCat : NEW_SEAFOOD_ITEM.category,
              })
            }
          />

          {ctaLabel && (
            <div className="mt-9 flex justify-center">
              <ShineButton
                href={ctaHref}
                onClick={handleAnchorClick}
                periodic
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
      </div>
    </section>
  );
}
