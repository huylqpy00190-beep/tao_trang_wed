import React from 'react';
import { Flame, Clock, Sparkles, ArrowUpRight, Wine, Fish } from 'lucide-react';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';

export const HeroBentoShowcaseConfig = {
  type: 'HeroBentoShowcase',
  category: '02_banners',
  variantCode: '05 · Poster & Dải Điểm Nhấn',
  iconName: 'LayoutPanelTop',
  label: '05 · Hero Poster Editorial & Dải Tiện Ích Bàn Tiệc',
  isContainer: false,
  defaultProps: {
    sectionId: 'hero',
    eyebrow: 'ARTISAN KITCHEN & SEAFOOD LOUNGE',
    heading: 'Bản giao hưởng hương vị biển khơi & lửa bếp đương đại tại {{business.name}}',
    subheading:
      'Từ nguyên liệu tươi sống tuyển chọn mỗi bình minh đến không gian sân vườn thoáng đãng và hầm rượu vang riêng tư ngay trung tâm thành phố.',
    ribbonItems:
      'Hải sản sống tại bể kính | Bò ủ khô Dry-Aged 45 ngày | Hầm vang 120+ nhãn quý | Sân vườn & Phòng VIP khép kín',
    primaryLabel: 'Đặt bàn trực tuyến',
    primaryHref: '#booking',
    secondaryLabel: 'Xem thực đơn hôm nay',
    secondaryHref: '#menu',
    panoramaImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80',
    strip1Label: 'Món ngon trong ngày',
    strip1Value: 'Cua Hoàng Đế hấp rượu Sake & Bào ngư nướng than',
    strip2Label: 'Khung giờ đón khách',
    strip2Value: 'Trưa 10:30 – 14:30 · Tối 17:00 – 22:30',
    strip3Label: 'Không gian phục vụ',
    strip3Value: 'Sảnh Sân vườn · Quầy Chef Bar · 06 Phòng VIP',
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
    accentColor: '#b45309',
    paddingY: 96,
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn thương hiệu phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Poster lớn', type: 'text' },
    { key: 'subheading', label: 'Mô tả tuyên ngôn', type: 'textarea' },
    {
      key: 'ribbonItems',
      label: 'Dải băng điểm nhấn (ngăn cách bằng dấu |)',
      type: 'textarea',
    },
    { key: 'primaryLabel', label: 'Nhãn nút chính', type: 'text' },
    { key: 'primaryHref', label: 'Liên kết nút chính', type: 'text' },
    { key: 'secondaryLabel', label: 'Nhãn nút phụ', type: 'text' },
    { key: 'secondaryHref', label: 'Liên kết nút phụ', type: 'text' },
    { key: 'panoramaImage', label: 'Ảnh Panorama toàn cảnh nhà hàng (nền Banner)', type: 'image' },
    { key: 'strip1Label', label: 'Tiêu đề ô thông tin 1', type: 'text' },
    { key: 'strip1Value', label: 'Nội dung ô thông tin 1', type: 'text' },
    { key: 'strip2Label', label: 'Tiêu đề ô thông tin 2', type: 'text' },
    { key: 'strip2Value', label: 'Nội dung ô thông tin 2', type: 'text' },
    { key: 'strip3Label', label: 'Tiêu đề ô thông tin 3', type: 'text' },
    { key: 'strip3Value', label: 'Nội dung ô thông tin 3', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực / lớp phủ', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'paddingY', label: 'Khoảng đệm trên / dưới (Padding Y)', type: 'slider', min: 48, max: 220, step: 8, unit: 'px' },
    { key: 'titleColor', label: 'Tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền 3 ô tiện ích dưới ảnh', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền 3 ô tiện ích', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function HeroBentoShowcase(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    ribbonItems = '',
    primaryLabel = 'Đặt bàn trực tuyến',
    primaryHref = '#booking',
    secondaryLabel = 'Xem thực đơn hôm nay',
    secondaryHref = '#menu',
    panoramaImage = '',
    strip1Label = '',
    strip1Value = '',
    strip2Label = '',
    strip2Value = '',
    strip3Label = '',
    strip3Value = '',
    sectionId,
    paddingY = 96,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#b45309',
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'hero');
  const responsivePy = `clamp(40px, 6vw, ${Number(paddingY) || 96}px)`;

  const parsedRibbon = String(ribbonItems || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  const strips = [
    { icon: Fish, label: strip1Label, value: strip1Value },
    { icon: Clock, label: strip2Label, value: strip2Value },
    { icon: Wine, label: strip3Label, value: strip3Value },
  ];

  return (
    <section
      id={resolvedSectionId}
      className="relative w-full overflow-hidden px-4 sm:px-6 lg:px-8"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundImage: panoramaImage ? `url("${panoramaImage}")` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: theme.backgroundColor,
      }}
    >
      {/* Lớp phủ màu nền (tự thích ứng sáng/tối theo chủ đề) giúp chữ dễ đọc trên ảnh */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: theme.isDarkBg
            ? 'rgba(15, 23, 42, 0.72)'
            : 'rgba(255, 255, 255, 0.68)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-10"
        style={{ paddingTop: responsivePy, paddingBottom: responsivePy }}>
        {/* Phần đầu kiểu Poster: Tiêu đề lớn + Tuyên ngôn & CTA overlay trên ảnh nền */}
        <div className="max-w-3xl mx-auto sm:mx-0 sm:text-left space-y-6 sm:space-y-8">
          {eyebrow && (
            <span
              className="inline-flex max-w-fit items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] sm:text-sm"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <Flame className="h-3.5 w-3.5 shrink-0" />
              <span>{eyebrow}</span>
            </span>
          )}
          <h1
            className="font-serif text-balance text-3xl font-bold leading-[1.2] sm:text-5xl lg:text-6xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </h1>
          {subheading && (
            <p className="text-pretty text-sm leading-relaxed sm:text-base lg:text-lg opacity-95" style={{ color: theme.subtitleColor }}>
              {subheading}
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 sm:gap-4">
            {primaryLabel && (
              <a
                href={primaryHref}
                onClick={handleAnchorClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-lg transition-transform hover:scale-[1.03] no-underline sm:text-base"
                style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            )}
            {secondaryLabel && (
              <a
                href={secondaryHref}
                onClick={handleAnchorClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-bold transition-opacity hover:opacity-90 no-underline sm:text-base"
                style={{
                  borderColor: theme.cardBorderColor,
                  backgroundColor: 'rgba(255,255,255,0.5)',
                  color: theme.cardTitleColor,
                  backdropFilter: 'blur(4px)',
                }}
              >
                <span>{secondaryLabel}</span>
              </a>
            )}
          </div>
        </div>

        {/* Dải băng Điểm Nhãn chạy ngang */}
        {parsedRibbon.length > 0 && (
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-xl border border-white/30 px-4 py-3 bg-white/40 backdrop-blur-md"
            style={{ borderColor: theme.cardBorderColor }}
          >
            {parsedRibbon.map((text, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-bold tracking-wide opacity-90">
                <Sparkles className="h-3.5 w-3.5 shrink-0 opacity-80" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        )}

        {/* 3 Ô Tiện Ích dưới chân Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {strips.map((strip, idx) => {
            const IconComp = strip.icon;
            return (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-xl border border-white/30 bg-white/20 backdrop-blur-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                  <IconComp className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  {strip.label && (
                    <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                      {strip.label}
                    </div>
                  )}
                  {strip.value && (
                    <div className="mt-1 text-sm font-bold leading-snug">
                      {strip.value}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
