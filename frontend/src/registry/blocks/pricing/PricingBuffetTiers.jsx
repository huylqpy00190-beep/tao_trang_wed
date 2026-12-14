import React from 'react';
import { Sparkles } from 'lucide-react';

export const PricingBuffetTiersConfig = {
  type: 'PricingBuffetTiers',
  category: '05_pricing',
  variantCode: '02 · Vé Buffet',
  iconName: 'Ticket',
  label: '02 · Bảng Giá Vé Buffet Ngang So Sánh',
  isContainer: false,
  defaultProps: {
    heading: 'Bảng Giá Buffet Nướng & Hải Sản Tươi Sống',
    note: 'Miễn phí cho trẻ em dưới 1m · Giảm 10% cho đoàn từ 10 khách đặt trước qua {{business.phone}}.',
    plan1Title: 'Buffet Tiêu Chuẩn (45+ Món)',
    plan1Price: '369.000đ',
    plan1Desc: 'Thịt bò Mỹ nướng tảng, hàu nướng phô mai, quầy salad, sushi & tráng miệng không giới hạn.',
    plan2Title: 'Buffet Thượng Hạng Hải Sản & Wagyu (75+ Món)',
    plan2Price: '549.000đ',
    plan2Desc: 'Bao gồm toàn bộ gói Tiêu Chuẩn + Cua biển hấp, Tôm càng xanh, Sashimi cá hồi & Bò Wagyu.',
    accentColor: '#ea580c',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Buffet', type: 'text' },
    { key: 'note', label: 'Chính sách ưu đãi trẻ em & đoàn', type: 'textarea' },
    { key: 'plan1Title', label: 'Hạng vé 1 - Tên vé', type: 'text' },
    { key: 'plan1Price', label: 'Hạng vé 1 - Giá vé', type: 'text' },
    { key: 'plan1Desc', label: 'Hạng vé 1 - Quyền lợi', type: 'textarea' },
    { key: 'plan2Title', label: 'Hạng vé 2 (VIP) - Tên vé', type: 'text' },
    { key: 'plan2Price', label: 'Hạng vé 2 - Giá vé', type: 'text' },
    { key: 'plan2Desc', label: 'Hạng vé 2 - Quyền lợi', type: 'textarea' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function PricingBuffetTiers({
  heading = '',
  note = '',
  plan1Title = '',
  plan1Price = '',
  plan1Desc = '',
  plan2Title = '',
  plan2Price = '',
  plan2Desc = '',
  accentColor = '#ea580c',
  backgroundColor = '#ffffff',
}) {
  const plans = [
    { title: plan1Title, price: plan1Price, desc: plan1Desc, vip: false },
    { title: plan2Title, price: plan2Price, desc: plan2Desc, vip: true },
  ];

  return (
    <section className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>
          {note && <p className="mt-2 text-xs text-slate-500 sm:text-sm">{note}</p>}
        </div>

        <div className="space-y-5">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-start justify-between gap-6 rounded-2xl border p-6 sm:flex-row sm:items-center ${
                plan.vip
                  ? 'border-orange-300 bg-orange-50/60 shadow-md'
                  : 'border-slate-200 bg-slate-50/50'
              }`}
            >
              <div className="space-y-1.5 max-w-2xl">
                {plan.vip && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Sparkles className="h-3 w-3" /> Best Value
                  </span>
                )}
                <h3 className="text-lg font-bold text-slate-900">{plan.title}</h3>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">{plan.desc}</p>
              </div>

              <div className="flex shrink-0 items-center gap-4 self-end sm:self-center">
                <div className="text-right">
                  <div className="text-2xl font-black" style={{ color: accentColor }}>
                    {plan.price}
                  </div>
                  <div className="text-[11px] text-slate-500">/ người lớn</div>
                </div>
                <a
                  href="#booking"
                  style={{ backgroundColor: accentColor }}
                  className="rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow hover:opacity-90 no-underline"
                >
                  Giữ chỗ
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
