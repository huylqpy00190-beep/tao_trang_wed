import React from 'react';
import { Check } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_TIERS = [
  {
    name: 'Business Lunch Set',
    price: '350.000đ',
    unit: '/ khách',
    items: 'Súp nấm Truffle khai vị | Cá hồi Na Uy hoặc Mỳ Ý hải sản | Tráng miệng Panna Cotta & Trà thảo mộc',
    featured: false,
  },
  {
    name: 'Romantic Couple Set',
    price: '1.290.000đ',
    unit: '/ 2 khách',
    items: 'Hàu Pháp & Salad Burrata | Thăn ngoại Bò Wagyu + Sườn cừu nướng | 02 Ly rượu vang đỏ Pháp | Bánh Lava Chocolate & Hoa tươi bàn tiệc',
    featured: true,
  },
  {
    name: 'Chef Tasting Royal',
    price: '1.890.000đ',
    unit: '/ khách',
    items: 'Thực đơn 7 món cao cấp theo mùa | Tôm hùm đút lò & Bò Wagyu MB9 | Ghép rượu vang Sommelier | Phòng riêng VIP yên tĩnh',
    featured: false,
  },
];

const NEW_TIER_CARD = {
  name: 'Family Sharing Set',
  price: '1.590.000đ',
  unit: '/ 4 khách',
  items: 'Khai vị tổng hợp 3 món | Sườn nướng tảng & Hải sản đút lò | Tráng miệng trái cây & Rượu vang nhẹ',
  featured: false,
};

function resolveLegacyTiers(p = {}) {
  if (p.tier1Name !== undefined || p.tier2Name !== undefined || p.tier3Name !== undefined) {
    return [
      {
        name: p.tier1Name ?? DEFAULT_TIERS[0].name,
        price: p.tier1Price ?? DEFAULT_TIERS[0].price,
        unit: '/ khách',
        items: p.tier1Items ?? DEFAULT_TIERS[0].items,
        featured: false,
      },
      {
        name: p.tier2Name ?? DEFAULT_TIERS[1].name,
        price: p.tier2Price ?? DEFAULT_TIERS[1].price,
        unit: '/ 2 khách',
        items: p.tier2Items ?? DEFAULT_TIERS[1].items,
        featured: true,
      },
      {
        name: p.tier3Name ?? DEFAULT_TIERS[2].name,
        price: p.tier3Price ?? DEFAULT_TIERS[2].price,
        unit: '/ khách',
        items: p.tier3Items ?? DEFAULT_TIERS[2].items,
        featured: false,
      },
    ].filter((t) => t.name || t.price);
  }
  return null;
}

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
    tiers: DEFAULT_TIERS,
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Set Menu', type: 'text' },
    { key: 'subheading', label: 'Mô tả ngắn', type: 'textarea' },
    {
      key: 'tiers',
      label: 'Danh sách Thẻ gói giá',
      type: 'cardList',
      itemLabel: 'Gói giá',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      defaultItems: DEFAULT_TIERS,
      defaultItem: NEW_TIER_CARD,
      resolveInitial: resolveLegacyTiers,
      fields: [
        { key: 'name', label: 'Tên gói Set Menu', type: 'text' },
        { key: 'price', label: 'Mức giá', type: 'text' },
        { key: 'unit', label: 'Đơn vị tính (VD: / khách, / 2 khách)', type: 'text' },
        { key: 'items', label: 'Danh sách món (ngăn cách bởi dấu |)', type: 'textarea' },
        { key: 'featured', label: 'Đánh dấu Gói nổi bật', type: 'boolean' },
      ],
    },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function PricingSetMenu3(props) {
  const {
    heading = '',
    subheading = '',
    accentColor = '#d97706',
    backgroundColor = '#f8fafc',
  } = props;

  const { items: tiers, addCard, removeCard } = useCanvasCardList({
    propKey: 'tiers',
    resolvedProps: props,
    legacyBuilder: resolveLegacyTiers,
    defaultItems: DEFAULT_TIERS,
    newItemTemplate: NEW_TIER_CARD,
  });

  return (
    <section id="pricing" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <h2 className="text-balance text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>
          {subheading && <p className="mt-2 text-pretty text-sm text-slate-600 sm:text-base">{subheading}</p>}
        </div>

        {tiers.length > 0 && (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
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
                  <CanvasCardDeleteButton
                    title={`Xoá gói "${tier.name || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />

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
                      <span
                        className="text-3xl font-black"
                        style={{ color: tier.featured ? '#fbbf24' : accentColor }}
                      >
                        {tier.price}
                      </span>
                      {tier.unit && (
                        <span className={`text-xs ${tier.featured ? 'text-slate-400' : 'text-slate-500'}`}>
                          {tier.unit}
                        </span>
                      )}
                    </div>

                    <ul className="mt-6 list-none space-y-3 p-0">
                      {perks.map((perk, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: tier.featured ? '#fbbf24' : accentColor }}
                          />
                          <span className={tier.featured ? 'text-slate-200' : 'text-slate-600'}>
                            {perk}
                          </span>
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
        )}

        <CanvasAddCardBar
          label="Thêm thẻ gói Set Menu"
          isEmpty={tiers.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
