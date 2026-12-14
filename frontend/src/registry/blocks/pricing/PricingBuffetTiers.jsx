import React from 'react';
import { Sparkles } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_PLANS = [
  {
    title: 'Buffet Tiêu Chuẩn (45+ Món)',
    price: '369.000đ',
    unit: '/ người lớn',
    desc: 'Thịt bò Mỹ nướng tảng, hàu nướng phô mai, quầy salad, sushi & tráng miệng không giới hạn.',
    vip: false,
  },
  {
    title: 'Buffet Thượng Hạng Hải Sản & Wagyu (75+ Món)',
    price: '549.000đ',
    unit: '/ người lớn',
    desc: 'Bao gồm toàn bộ gói Tiêu Chuẩn + Cua biển hấp, Tôm càng xanh, Sashimi cá hồi & Bò Wagyu.',
    vip: true,
  },
];

const NEW_BUFFET_CARD = {
  title: 'Hạng Vé Buffet Mới',
  price: '429.000đ',
  unit: '/ người lớn',
  desc: 'Thưởng thức thực đơn hải sản tươi sống và quầy tráng miệng cao cấp không giới hạn.',
  vip: false,
};

function resolveLegacyPlans(p = {}) {
  if (p.plan1Title !== undefined || p.plan2Title !== undefined) {
    return [
      {
        title: p.plan1Title ?? DEFAULT_PLANS[0].title,
        price: p.plan1Price ?? DEFAULT_PLANS[0].price,
        unit: '/ người lớn',
        desc: p.plan1Desc ?? DEFAULT_PLANS[0].desc,
        vip: false,
      },
      {
        title: p.plan2Title ?? DEFAULT_PLANS[1].title,
        price: p.plan2Price ?? DEFAULT_PLANS[1].price,
        unit: '/ người lớn',
        desc: p.plan2Desc ?? DEFAULT_PLANS[1].desc,
        vip: true,
      },
    ].filter((pl) => pl.title || pl.price);
  }
  return null;
}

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
    plans: DEFAULT_PLANS,
    accentColor: '#ea580c',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Buffet', type: 'text' },
    { key: 'note', label: 'Chính sách ưu đãi trẻ em & đoàn', type: 'textarea' },
    {
      key: 'plans',
      label: 'Danh sách Thẻ vé Buffet',
      type: 'cardList',
      itemLabel: 'Hạng vé',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      subtitleKey: 'price',
      defaultItems: DEFAULT_PLANS,
      defaultItem: NEW_BUFFET_CARD,
      resolveInitial: resolveLegacyPlans,
      fields: [
        { key: 'title', label: 'Tên hạng vé', type: 'text' },
        { key: 'price', label: 'Giá vé', type: 'text' },
        { key: 'unit', label: 'Đơn vị (VD: / người lớn)', type: 'text' },
        { key: 'desc', label: 'Quyền lợi chi tiết', type: 'textarea' },
        { key: 'vip', label: 'Đánh dấu Best Value (VIP)', type: 'boolean' },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function PricingBuffetTiers(props) {
  const {
    heading = '',
    note = '',
    accentColor = '#ea580c',
    backgroundColor = '#ffffff',
  } = props;

  const { items: plans, addCard, removeCard } = useCanvasCardList({
    propKey: 'plans',
    resolvedProps: props,
    legacyBuilder: resolveLegacyPlans,
    defaultItems: DEFAULT_PLANS,
    newItemTemplate: NEW_BUFFET_CARD,
  });

  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-balance text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>
          {note && <p className="mt-2 text-pretty text-xs text-slate-500 sm:text-sm">{note}</p>}
        </div>

        {plans.length > 0 && (
          <div className="space-y-4 sm:space-y-5">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6 ${
                  plan.vip
                    ? 'border-orange-300 bg-orange-50/60 shadow-md'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <CanvasCardDeleteButton
                  title={`Xoá "${plan.title || idx + 1}"`}
                  onClick={() => removeCard(idx)}
                />

                <div className="max-w-2xl space-y-1.5">
                  {plan.vip && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase text-white"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Sparkles className="h-3 w-3" /> Best Value
                    </span>
                  )}
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">{plan.title}</h3>
                  {plan.desc && (
                    <p className="text-pretty text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {plan.desc}
                    </p>
                  )}
                </div>

                <div className="flex w-full shrink-0 items-center justify-between gap-4 border-t border-slate-200/80 pt-3 sm:w-auto sm:justify-end sm:border-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <div
                      className="whitespace-nowrap text-xl font-black sm:text-2xl"
                      style={{ color: accentColor }}
                    >
                      {plan.price}
                    </div>
                    <div className="text-[11px] text-slate-500">{plan.unit || '/ người lớn'}</div>
                  </div>
                  <a
                    href="#booking"
                    style={{ backgroundColor: accentColor }}
                    className="shrink-0 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow hover:opacity-90 no-underline"
                  >
                    Giữ chỗ
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ hạng vé Buffet"
          isEmpty={plans.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
