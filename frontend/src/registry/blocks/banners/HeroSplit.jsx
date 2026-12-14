import React from 'react';
import { Star, Award, ArrowRight } from 'lucide-react';

export const HeroSplitConfig = {
  type: 'HeroSplit',
  category: '02_banners',
  variantCode: '02 · Chia đôi',
  iconName: 'Columns2',
  label: '02 · Banner Chia Đôi 50/50 & Thẻ Đánh Giá',
  isContainer: false,
  defaultProps: {
    badgeText: 'ẨM THỰC ĐƯƠNG ĐẠI · MICHELIN SELECTED',
    title: 'Hương vị nguyên bản đánh thức mọi giác quan tại {{business.name}}',
    subtitle: 'Từ nguyên liệu tươi tuyển chọn mỗi sáng đến ngọn lửa than hoa rực hồng — trải nghiệm bữa tối đáng nhớ tại {{business.address}}.',
    primaryCta: 'Đặt bàn giữ chỗ',
    secondaryCta: 'Xem thực đơn mùa mới',
    featureImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    ratingScore: '4.9 / 5.0',
    ratingCaption: 'Hơn 2.400+ thực khách hài lòng',
    backgroundColor: '#fffbeb',
    accentColor: '#d97706',
    paddingY: 72,
  },
  inspectorSchema: [
    { key: 'badgeText', label: 'Nhãn huy hiệu phía trên', type: 'text' },
    { key: 'title', label: 'Tiêu đề chính', type: 'textarea' },
    { key: 'subtitle', label: 'Mô tả chi tiết', type: 'textarea' },
    { key: 'primaryCta', label: 'Nút hành động chính', type: 'text' },
    { key: 'secondaryCta', label: 'Nút hành động phụ', type: 'text' },
    { key: 'featureImage', label: 'Ảnh món ăn chủ đạo', type: 'image' },
    { key: 'ratingScore', label: 'Điểm đánh giá nổi', type: 'text' },
    { key: 'ratingCaption', label: 'Chú thích đánh giá', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'paddingY', label: 'Khoảng đệm dọc', type: 'slider', min: 40, max: 140, step: 8, unit: 'px' },
  ],
};

export default function HeroSplit({
  badgeText = 'ẨM THỰC ĐƯƠNG ĐẠI',
  title = '',
  subtitle = '',
  primaryCta = 'Đặt bàn giữ chỗ',
  secondaryCta = 'Xem thực đơn',
  featureImage = '',
  ratingScore = '4.9 / 5.0',
  ratingCaption = 'Hơn 2.400+ thực khách hài lòng',
  backgroundColor = '#fffbeb',
  accentColor = '#d97706',
  paddingY = 72,
}) {
  return (
    <section
      className="w-full px-6"
      style={{ backgroundColor, paddingTop: `${paddingY}px`, paddingBottom: `${paddingY}px` }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Cột nội dung */}
        <div className="space-y-6">
          {badgeText && (
            <div
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wider text-white"
              style={{ backgroundColor: accentColor }}
            >
              <Award className="h-3.5 w-3.5" />
              <span>{badgeText}</span>
            </div>
          )}

          <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {title}
          </h1>

          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{subtitle}</p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] no-underline"
              style={{ backgroundColor: accentColor }}
            >
              <span>{primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            {secondaryCta && (
              <a
                href="#menu"
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 no-underline"
              >
                {secondaryCta}
              </a>
            )}
          </div>
        </div>

        {/* Cột hình ảnh + Thẻ nổi */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={featureImage}
              alt={title}
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 left-6 flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-white px-5 py-3.5 shadow-xl">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: accentColor }}
            >
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div>
              <div className="text-base font-extrabold text-slate-900">{ratingScore}</div>
              <div className="text-xs text-slate-500">{ratingCaption}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
