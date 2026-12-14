import React from 'react';
import { Gift, Music, Wine, PartyPopper } from 'lucide-react';

export const PricingPrivateEventConfig = {
  type: 'PricingPrivateEvent',
  category: '05_pricing',
  variantCode: '03 · Gói Tiệc',
  iconName: 'PartyPopper',
  label: '03 · Gói Tổ Chức Tiệc Sinh Nhật & Sự Kiện Riêng',
  isContainer: false,
  defaultProps: {
    heading: 'Đặt Tiệc Kỷ Niệm, Sinh Nhật & Họp Mặt Doanh Nghiệp',
    description: 'Sở hữu phòng tiệc riêng sức chứa 10 – 80 khách tại {{business.name}} với kịch bản trang trí cá nhân hóa.',
    startingPrice: 'Từ 4.500.000đ / Bàn 10 Khách',
    ctaLabel: 'Liên hệ tư vấn tiệc: {{business.phone}}',
    eventImage: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề gói tiệc', type: 'text' },
    { key: 'description', label: 'Mô tả không gian tiệc', type: 'textarea' },
    { key: 'startingPrice', label: 'Mức giá khởi điểm', type: 'text' },
    { key: 'ctaLabel', label: 'Nhãn nút liên hệ đặt tiệc', type: 'text' },
    { key: 'eventImage', label: 'Ảnh không gian tiệc', type: 'image' },
    { key: 'accentColor', label: 'Màu vàng điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function PricingPrivateEvent({
  heading = '',
  description = '',
  startingPrice = 'Từ 4.500.000đ / Bàn 10 Khách',
  ctaLabel = 'Liên hệ tư vấn tiệc',
  eventImage = '',
  accentColor = '#f59e0b',
  backgroundColor = '#0f172a',
}) {
  const perks = [
    { icon: PartyPopper, text: 'Miễn phí gói trang trí Backdrop & Hoa tươi bàn tiệc' },
    { icon: Wine, text: 'Tặng 01 chai vang nổ Sparkling khai tiệc cho đoàn từ 15 khách' },
    { icon: Music, text: 'Hệ thống âm thanh, màn chiếu & ánh sáng ấm cúng riêng tư' },
    { icon: Gift, text: 'Tặng bánh kem thủ công từ bếp bánh {{business.name}}' },
  ];

  return (
    <section className="w-full px-6 py-16 text-white" style={{ backgroundColor }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-white/5 p-8 lg:grid-cols-2 lg:p-12">
        <div className="space-y-5">
          <div className="text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
            PRIVATE DINING & EVENTS
          </div>
          <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">{heading}</h2>
          <p className="text-sm leading-relaxed text-slate-300">{description}</p>

          <div className="rounded-xl bg-white/10 px-4 py-3 text-lg font-black" style={{ color: accentColor }}>
            {startingPrice}
          </div>

          <div className="space-y-2.5 pt-1">
            {perks.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3 text-xs text-slate-200 sm:text-sm">
                <Icon className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="pt-3">
            <a
              href="#booking"
              style={{ backgroundColor: accentColor }}
              className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:opacity-95 no-underline"
            >
              {ctaLabel}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <img src={eventImage} alt={heading} className="h-[380px] w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
