import React from 'react';
import { PhoneCall, Sparkles } from 'lucide-react';

export const BookingVipBannerConfig = {
  type: 'BookingVipBanner',
  category: '08_booking',
  variantCode: '03 · Hotline VIP',
  iconName: 'PhoneForwarded',
  label: '03 · Dải Đặt Bàn Nhanh & Ưu Đãi Khung Giờ Vàng',
  isContainer: false,
  defaultProps: {
    promoTag: 'ƯU ĐÃI ĐẶT BÀN TRƯỚC · GIẢM 15% TỔNG HÓA ĐƠN TRƯA',
    heading: 'Cần Bàn Gấp Tối Nay Hoặc Đặt Phòng Tiệc VIP?',
    subtext: 'Gọi trực tiếp lễ tân {{business.name}} để được giữ vị trí đẹp nhất trong 30 giây.',
    phoneText: '{{business.phone}}',
    backgroundColor: '#1e293b',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'promoTag', label: 'Dòng ưu đãi nổi bật', type: 'text' },
    { key: 'heading', label: 'Tiêu đề kêu gọi đặt bàn', type: 'text' },
    { key: 'subtext', label: 'Mô tả hỗ trợ nhanh', type: 'text' },
    { key: 'phoneText', label: 'Số Hotline hiển thị', type: 'text' },
    { key: 'accentColor', label: 'Màu nút gọi', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function BookingVipBanner({
  promoTag = '',
  heading = '',
  subtext = '',
  phoneText = '{{business.phone}}',
  backgroundColor = '#1e293b',
  accentColor = '#f59e0b',
}) {
  return (
    <section className="w-full px-6 py-14 text-white" style={{ backgroundColor }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-3xl border border-white/15 bg-slate-950/60 p-8 text-center lg:flex-row lg:text-left">
        <div className="space-y-2">
          {promoTag && (
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              style={{ color: accentColor }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {promoTag}
            </span>
          )}
          <h2 className="text-2xl font-extrabold sm:text-3xl">{heading}</h2>
          {subtext && <p className="text-sm text-slate-300">{subtext}</p>}
        </div>

        <a
          href="#booking"
          style={{ backgroundColor: accentColor }}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-2xl px-7 py-4 text-base font-black text-slate-950 shadow-xl transition-transform hover:scale-105 no-underline"
        >
          <PhoneCall className="h-5 w-5" />
          <span>Gọi {phoneText}</span>
        </a>
      </div>
    </section>
  );
}
