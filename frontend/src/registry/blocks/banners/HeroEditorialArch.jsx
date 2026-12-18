import React, { useState } from 'react';
import { Film, ChevronLeft, ChevronRight, ArrowRight, UtensilsCrossed } from 'lucide-react';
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

const DEFAULT_SLIDES = [
  {
    tag: 'CHƯƠNG 01 · HẢI SẢN TƯƠI SỐNG',
    title: 'Đánh bắt trong ngày từ vùng biển đảo đến bàn tiệc {{business.name}}',
    subtitle:
      'Tôm hùm bông, cua Hoàng Đế và bào ngư sống tại bể kính oxy, chế biến nóng theo khẩu vị riêng của từng bàn tiệc.',
    dishName: 'Tôm Hùm Bông Nướng Phô Mai Truffle',
    dishPrice: '1.250.000đ',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    tag: 'CHƯƠNG 02 · LỬA THAN BINCHOTAN',
    title: 'Nghệ thuật nướng than trắng giữ trọn vị ngọt mọng nguyên bản',
    subtitle:
      'Nhiệt độ ổn định 750°C trên than trắng Binchotan khóa chặt lớp vỏ giòn thơm mà không ám khói.',
    dishName: 'Thăn Ngoại Bò Wagyu MB7 Áp Lửa Than',
    dishPrice: '980.000đ',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80',
  },
  {
    tag: 'CHƯƠNG 03 · HẦM VANG & PHÒNG VIP',
    title: 'Không gian tiếp khách riêng tư cùng hơn 120 nhãn vang tuyển chọn',
    subtitle:
      'Hệ thống phòng tiệc khép kín sức chứa 6–30 khách với Sommelier tư vấn pairing theo từng thực đơn.',
    dishName: 'Set Tiệc Rượu Vang & Khai Vị Lạnh',
    dishPrice: '1.490.000đ',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
  },
];

const NEW_SLIDE = {
    tag: 'CHƯƠNG MỚI · ĐẶC SẢN MÙA',
    title: 'Tiêu đề slide trình chiếu ẩm thực mới',
    subtitle: 'Mô tả ngắn gọn trải nghiệm món ăn và không gian đặc trưng của nhà hàng.',
    dishName: 'Món đặc sản tiêu biểu',
    dishPrice: '650.000đ',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
};

export const HeroEditorialArchConfig = {
  type: 'HeroEditorialArch',
  category: '02_banners',
  variantCode: '04 · Trình Chiếu 3 Slide',
  iconName: 'Film',
  label: '04 · Hero Trình Chiếu 3 Slide Món & Không Gian',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    slides: DEFAULT_SLIDES,
    primaryLabel: 'Đặt bàn giữ chỗ',
    primaryHref: '#booking',
    secondaryLabel: 'Khám phá thực đơn',
    secondaryHref: '#menu',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
    paddingY: 96,
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    {
      key: 'slides',
      label: 'Danh sách Slide trình chiếu',
      type: 'cardList',
      itemLabel: 'Slide',
      addLabel: 'Thêm Slide mới',
      titleKey: 'dishName',
      subtitleKey: 'tag',
      defaultItems: DEFAULT_SLIDES,
      defaultItem: NEW_SLIDE,
      fields: [
        { key: 'tag', label: 'Nhãn chương / Chủ đề', type: 'text' },
        { key: 'title', label: 'Tiêu đề lớn của Slide', type: 'text' },
        { key: 'subtitle', label: 'Mô tả ngắn', type: 'textarea' },
        { key: 'dishName', label: 'Tên món đính kèm trên ảnh', type: 'text' },
        { key: 'dishPrice', label: 'Giá món tham khảo', type: 'text' },
        { key: 'image', label: 'Ảnh nền Slide độ phân giải cao', type: 'image' },
      ],
    },
    { key: 'primaryLabel', label: 'Nhãn nút chính', type: 'text' },
    { key: 'primaryHref', label: 'Liên kết nút chính', type: 'text' },
    { key: 'secondaryLabel', label: 'Nhãn nút phụ', type: 'text' },
    { key: 'secondaryHref', label: 'Liên kết nút phụ', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'paddingY', label: 'Khoảng đệm trên / dưới (Padding Y)', type: 'slider', min: 48, max: 220, step: 8, unit: 'px' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function HeroEditorialArch(props) {
  const {
    primaryLabel = 'Đặt bàn giữ chỗ',
    primaryHref = '#booking',
    secondaryLabel = 'Khám phá thực đơn',
    secondaryHref = '#menu',
    sectionId,
    paddingY = 96,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const responsivePy = `clamp(40px, 6vw, ${Number(paddingY) || 96}px)`;

  const { items: slides, addCard, removeCard } = useCanvasCardList({
    propKey: 'slides',
    resolvedProps: props,
    defaultItems: DEFAULT_SLIDES,
    newItemTemplate: NEW_SLIDE,
  });

  const [activeSlide, setActiveSlide] = useState(0);
  const safeIdx = slides.length > 0 ? Math.min(activeSlide, slides.length - 1) : 0;
  const current = slides[safeIdx] || DEFAULT_SLIDES[0];

  const handlePrev = () => {
    if (slides.length <= 1) return;
    setActiveSlide((idx) => (idx - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    if (slides.length <= 1) return;
    setActiveSlide((idx) => (idx + 1) % slides.length);
  };

  return (
    <section
      id={resolvedSectionId}
      className="w-full px-4 sm:px-6"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        paddingTop: responsivePy,
        paddingBottom: responsivePy,
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Khung Cinema Widescreen tích hợp lớp phủ nội dung & thẻ món nổi */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          <div className="relative min-h-[440px] w-full sm:min-h-[520px]">
            {current.image && (
              <img
                src={current.image}
                alt={current.title}
                className="absolute inset-0 h-full w-full object-cover transition-all duration-500"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/25" />

            {/* Nội dung Slide hiện tại */}
            <div className="relative z-10 flex min-h-[440px] flex-col justify-between p-5 sm:min-h-[520px] sm:p-10 lg:p-12">
              <div className="flex items-center justify-between gap-3">
                {current.tag && (
                  <span
                    className="inline-flex min-w-0 items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider sm:px-3.5 sm:text-[11px] sm:tracking-widest"
                    style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                  >
                    <Film className="h-3.5 w-3.5 shrink-0" />
                    <span className="leading-snug">{current.tag}</span>
                  </span>
                )}

                {/* Nút chuyển Slide Trái / Phải */}
                {slides.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Slide trước"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/65 sm:h-10 sm:w-10 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Slide tiếp theo"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/65 sm:h-10 sm:w-10 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="my-auto max-w-2xl py-6 sm:py-8">
                <h1 className="font-serif text-balance text-2xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  {current.title}
                </h1>
                {current.subtitle && (
                  <p className="mt-3.5 max-w-xl text-pretty text-sm leading-relaxed text-slate-200 sm:mt-4 sm:text-base">
                    {current.subtitle}
                  </p>
                )}

                <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  {primaryLabel && (
                    <a
                      href={primaryHref}
                      onClick={handleAnchorClick}
                      className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-lg transition-transform hover:scale-[1.02] no-underline sm:py-3.5"
                      style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                    >
                      <span>{primaryLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </a>
                  )}
                  {secondaryLabel && (
                    <a
                      href={secondaryHref}
                      onClick={handleAnchorClick}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 no-underline sm:py-3.5"
                    >
                      <span>{secondaryLabel}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Nhãn Món Tiêu Điểm gắn góc phải dưới khung chiếu */}
              {current.dishName && (
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/15 pt-4">
                  <div className="inline-flex min-w-0 flex-wrap items-center gap-2 text-xs text-slate-200 sm:gap-2.5 sm:text-sm">
                    <UtensilsCrossed className="h-4 w-4 shrink-0" style={{ color: theme.accentColor }} />
                    <span className="font-semibold text-white">{current.dishName}</span>
                    {current.dishPrice && (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                        style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                      >
                        {current.dishPrice}
                      </span>
                    )}
                  </div>
                  <div className="shrink-0 font-mono text-xs font-bold text-slate-300">
                    {String(safeIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Thanh Dock chuyển nhanh 3 Slide đánh số bên dưới */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {slides.map((item, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <div
                key={idx}
                onClick={() => setActiveSlide(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveSlide(idx);
                }}
                className="relative flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all cursor-pointer"
                style={{
                  backgroundColor: theme.cardBgColor,
                  borderColor: isSelected ? theme.accentColor : theme.cardBorderColor,
                  boxShadow: isSelected ? `0 0 0 2px ${theme.accentColor}` : 'none',
                }}
              >
                <CanvasCardDeleteButton
                  title={`Xoá slide ${idx + 1}`}
                  onClick={() => removeCard(idx)}
                />
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.dishName || item.title}
                    className="h-14 w-16 shrink-0 rounded-xl object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className="font-mono text-[10px] font-black uppercase tracking-wider"
                    style={{ color: theme.priceColor }}
                  >
                    Slide {String(idx + 1).padStart(2, '0')}
                  </div>
                  <div
                    className="break-words text-xs font-extrabold leading-snug sm:text-sm"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {item.dishName || item.title}
                  </div>
                  {item.dishPrice && (
                    <div className="text-[11px] font-semibold" style={{ color: theme.cardTextColor }}>
                      {item.dishPrice}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <CanvasAddCardBar
          label="Thêm Slide trình chiếu mới"
          isEmpty={slides.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
