import React from 'react';
import { Calendar, Clock, Users } from 'lucide-react';

export const HeroLuxuryBookingConfig = {
  type: 'HeroLuxuryBooking',
  category: '02_banners',
  variantCode: '03 · Fine Dining',
  iconName: 'Crown',
  label: '03 · Banner Luxury Kèm Thanh Đặt Bàn Nhanh',
  isContainer: false,
  defaultProps: {
    eyebrow: 'EST. 2018 · FINE DINING EXPERIENCE',
    title: 'Nghệ Thuật Ẩm Thực Tinh Hoa Tại {{business.name}}',
    subtitle: 'Thưởng thức thực đơn Tasting Menu 7 món được chế biến riêng bởi Bếp trưởng cùng bộ sưu tập hơn 120 nhãn rượu vang thượng hạng.',
    backgroundImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
    goldAccent: '#f59e0b',
    quickCtaLabel: 'Kiểm tra bàn trống',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Dòng chữ thượng hiệu nhỏ', type: 'text' },
    { key: 'title', label: 'Tiêu đề Luxury', type: 'textarea' },
    { key: 'subtitle', label: 'Mô tả trải nghiệm', type: 'textarea' },
    { key: 'backgroundImage', label: 'Ảnh nền Fine Dining', type: 'image' },
    { key: 'quickCtaLabel', label: 'Nút thanh đặt bàn nhanh', type: 'text' },
    { key: 'goldAccent', label: 'Màu vàng ánh kim', type: 'color' },
  ],
};

export default function HeroLuxuryBooking({
  eyebrow = 'FINE DINING EXPERIENCE',
  title = '',
  subtitle = '',
  backgroundImage = '',
  goldAccent = '#f59e0b',
  quickCtaLabel = 'Kiểm tra bàn trống',
}) {
  return (
    <section
      className="relative w-full bg-slate-950 bg-cover bg-center px-6 pt-24 pb-16 text-white"
      style={{ backgroundImage: backgroundImage ? `url("${backgroundImage}")` : undefined }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950/95" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <span
          className="mb-4 text-xs font-bold uppercase tracking-[0.3em]"
          style={{ color: goldAccent }}
        >
          {eyebrow}
        </span>

        <h1 className="max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-5xl">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {subtitle}
        </p>

        {/* Thanh đặt bàn nhanh ngay dưới chân Hero */}
        <div className="mt-12 grid w-full max-w-4xl grid-cols-1 gap-3 rounded-2xl border border-white/15 bg-slate-900/90 p-4 backdrop-blur-md sm:grid-cols-4">
          <div className="flex items-center gap-2.5 rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-left">
            <Calendar className="h-4 w-4 shrink-0" style={{ color: goldAccent }} />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Ngày dùng bữa</div>
              <div className="text-xs font-semibold text-white">Tối nay, 19:30</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-left">
            <Users className="h-4 w-4 shrink-0" style={{ color: goldAccent }} />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Số lượng khách</div>
              <div className="text-xs font-semibold text-white">02 Người lớn</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl bg-slate-950/80 px-3.5 py-2.5 text-left">
            <Clock className="h-4 w-4 shrink-0" style={{ color: goldAccent }} />
            <div>
              <div className="text-[10px] uppercase text-slate-400">Khu vực bàn</div>
              <div className="text-xs font-semibold text-white">Sảnh chính / Ban công</div>
            </div>
          </div>

          <a
            href="#booking"
            className="flex items-center justify-center rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-lg transition-transform hover:scale-[1.02] no-underline"
            style={{ backgroundColor: goldAccent }}
          >
            {quickCtaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
