import React from 'react';
import { Check } from 'lucide-react';

export const PricingSetMenu3Config = {
  type: 'PricingSetMenu3',
  category: '05_pricing',
  variantCode: '01 · 3 Set Menu',
  iconName: 'CreditCard',
  label: '01 · Bảng Giá 3 Gói Set Menu Độc Quyền',
  isContainer: false,
  defaultProps: {
    heading: 'Thực Đơn Set Menu Trọn Gói Tại {{business.name}}',
    subheading: 'Tiết kiệm tới 20% khi đặt trước Set Menu thiết kế cân bằng dinh dưỡng & hương vị.',
    tier1Name: 'Business Lunch Set',
    tier1Price: '350.000đ',
    tier1Items: 'Súp nấm Truffle khai vị | Cá hồi Na Uy hoặc Mỳ Ý hải sản | Tráng miệng Panna Cotta & Trà thảo mộc',
    tier2Name: 'Romantic Couple Set',
    tier2Price: '1.290.000đ',
    tier2Items: 'Hàu Pháp & Salad Burrata | Thăn ngoại Bò Wagyu + Sườn cừu nướng | 02 Ly rượu vang đỏ Pháp | Bánh Lava Chocolate & Hoa tươi bàn tiệc',
    tier3Name: 'Chef Tasting Royal',
    tier3Price: '1.890.000đ',
    tier3Items: 'Thực đơn 7 món cao cấp theo mùa | Tôm hùm đút lò & Bò Wagyu MB9 | Ghép rượu vang Sommelier | Phòng riêng VIP yên tĩnh',
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Set Menu', type: 'text' },
    { key: 'subheading', label: 'Mô tả ngắn', type: 'textarea' },
    { key: 'tier1Name', label: 'Gói 1 - Tên gói', type: 'text' },
    { key: 'tier1Price', label: 'Gói 1 - Giá', type: 'text' },
    { key: 'tier1Items', label: 'Gói 1 - Món (ngăn cách bởi dấu |)', type: 'textarea' },
    { key: 'tier2Name', label: 'Gói 2 (Nổi bật) - Tên gói', type: 'text' },
    { key: 'tier2Price', label: 'Gói 2 - Giá', type: 'text' },
    { key: 'tier2Items', label: 'Gói 2 - Món (ngăn cách bởi dấu |)', type: 'textarea' },
    { key: 'tier3Name', label: 'Gói 3 - Tên gói', type: 'text' },
    { key: 'tier3Price', label: 'Gói 3 - Giá', type: 'text' },
    { key: 'tier3Items', label: 'Gói 3 - Món (ngăn cách bởi dấu |)', type: 'textarea' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function PricingSetMenu3({
  heading = '',
  subheading = '',
  tier1Name = '',
  tier1Price = '',
  tier1Items = '',
  tier2Name = '',
  tier2Price = '',
  tier2Items = '',
  tier3Name = '',
  tier3Price = '',
  tier3Items = '',
  accentColor = '#d97706',
  backgroundColor = '#f8fafc',
}) {
  const tiers = [
    { name: tier1Name, price: tier1Price, unit: '/ khách', items: tier1Items, featured: false },
    { name: tier2Name, price: tier2Price, unit: '/ 2 khách', items: tier2Items, featured: true },
    { name: tier3Name, price: tier3Price, unit: '/ khách', items: tier3Items, featured: false },
  ];

  return (
    <section id="pricing" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h2 className="text-balance text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>
          {subheading && <p className="mt-2 text-pretty text-sm text-slate-600 sm:text-base">{subheading}</p>}
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-7 lg:grid-cols-3">
          {tiers.map((tier, idx) => {
            const perks = String(tier.items || '')
              .split('|')
              .map((s) => s.trim())
              .filter(Boolean);

            return (
              <div
                key={idx}
                className={`relative flex flex-col justify-between rounded-3xl p-6 transition-transform sm:p-8 ${
                  tier.featured
                    ? 'bg-slate-900 text-white shadow-2xl lg:-translate-y-2'
                    : 'border border-slate-200 bg-white text-slate-900 shadow-sm'
                }`}
              >
                {tier.featured && (
                  <span
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow"
                    style={{ backgroundColor: accentColor }}
                  >
                    Được Đặt Nhiều Nhất
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold">{tier.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-black" style={{ color: tier.featured ? '#fbbf24' : accentColor }}>
                      {tier.price}
                    </span>
                    <span className={`text-xs ${tier.featured ? 'text-slate-400' : 'text-slate-500'}`}>
                      {tier.unit}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 p-0 list-none">
                    {perks.map((perk, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: tier.featured ? '#fbbf24' : accentColor }}
                        />
                        <span className={tier.featured ? 'text-slate-200' : 'text-slate-600'}>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#booking"
                  style={{
                    backgroundColor: tier.featured ? accentColor : 'transparent',
                    borderColor: tier.featured ? accentColor : '#cbd5e1',
                  }}
                  className={`mt-8 block w-full rounded-xl border py-3 text-center text-sm font-bold transition-opacity hover:opacity-90 no-underline ${
                    tier.featured ? 'text-white' : 'text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Đặt Set Này Ngay
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
