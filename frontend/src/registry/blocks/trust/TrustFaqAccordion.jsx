import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_FAQS = [
  {
    q: 'Nhà hàng có cần đặt bàn trước không?',
    a: 'Vào khung giờ tối (18:30 – 21:00) và cuối tuần, quý khách nên đặt trước qua {{business.phone}} tối thiểu 2 giờ để chúng tôi chuẩn bị vị trí ngồi ưng ý nhất.',
  },
  {
    q: 'Nhà hàng có phòng VIP riêng tư và bãi đỗ ô tô không?',
    a: 'Chúng tôi có hệ thống 04 phòng VIP cách âm từ 6 – 40 khách cùng khu vực đỗ ô tô miễn phí ngay phía trước {{business.address}}.',
  },
  {
    q: 'Có phục vụ thực đơn chay hoặc điều chỉnh cho người dị ứng không?',
    a: 'Bếp trưởng {{business.name}} luôn sẵn sàng phục vụ các món Chay Âu tinh tế và điều chỉnh gia vị riêng theo yêu cầu sức khỏe của thực khách.',
  },
  {
    q: 'Phí mang rượu vang từ bên ngoài (Corkage Fee) tính như thế nào?',
    a: 'Phí phục vụ ly pha lê & Decanter tiêu chuẩn là 300.000đ/chai, và miễn phí hoàn toàn khi quý khách đặt từ 02 Set Menu trở lên.',
  },
];

const NEW_FAQ_CARD = {
  q: 'Câu hỏi thường gặp mới?',
  a: 'Câu trả lời chi tiết từ đội ngũ chăm sóc khách hàng của {{business.name}}.',
};

function resolveLegacyFaqs(p = {}) {
  if (p.q1 !== undefined || p.q2 !== undefined || p.q3 !== undefined || p.q4 !== undefined) {
    return [
      { q: p.q1 ?? DEFAULT_FAQS[0].q, a: p.a1 ?? DEFAULT_FAQS[0].a },
      { q: p.q2 ?? DEFAULT_FAQS[1].q, a: p.a2 ?? DEFAULT_FAQS[1].a },
      { q: p.q3 ?? DEFAULT_FAQS[2].q, a: p.a3 ?? DEFAULT_FAQS[2].a },
      { q: p.q4 ?? DEFAULT_FAQS[3].q, a: p.a4 ?? DEFAULT_FAQS[3].a },
    ].filter((f) => f.q || f.a);
  }
  return null;
}

export const TrustFaqAccordionConfig = {
  type: 'TrustFaqAccordion',
  category: '07_trust',
  variantCode: '02 · Hỏi đáp FAQ',
  iconName: 'HelpCircle',
  label: '02 · Câu Hỏi Thường Gặp Khi Đặt Bàn (FAQ)',
  isContainer: false,
  defaultProps: {
    heading: 'Câu Hỏi Thường Gặp Tại {{business.name}}',
    faqs: DEFAULT_FAQS,
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực FAQ', type: 'text' },
    {
      key: 'faqs',
      label: 'Danh sách Thẻ hỏi đáp',
      type: 'cardList',
      itemLabel: 'Câu hỏi',
      addLabel: 'Thêm thẻ',
      titleKey: 'q',
      defaultItems: DEFAULT_FAQS,
      defaultItem: NEW_FAQ_CARD,
      resolveInitial: resolveLegacyFaqs,
      fields: [
        { key: 'q', label: 'Câu hỏi', type: 'text' },
        { key: 'a', label: 'Câu trả lời', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function TrustFaqAccordion(props) {
  const {
    heading = '',
    accentColor = '#d97706',
    backgroundColor = '#f8fafc',
  } = props;

  const [openIdx, setOpenIdx] = useState(0);

  const { items: faqs, addCard, removeCard } = useCanvasCardList({
    propKey: 'faqs',
    resolvedProps: props,
    legacyBuilder: resolveLegacyFaqs,
    defaultItems: DEFAULT_FAQS,
    newItemTemplate: NEW_FAQ_CARD,
  });

  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-balance text-center text-2xl font-extrabold text-slate-900 sm:mb-10 sm:text-3xl">
          {heading}
        </h2>

        {faqs.length > 0 && (
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <CanvasCardDeleteButton
                    title={`Xoá câu hỏi #${idx + 1}`}
                    className="top-3 right-11"
                    onClick={() => removeCard(idx)}
                  />
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 cursor-pointer sm:px-6"
                  >
                    <span className="pr-8">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      style={{ color: accentColor }}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-pretty text-xs leading-relaxed text-slate-600 sm:px-6 sm:text-sm">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ câu hỏi"
          isEmpty={faqs.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
