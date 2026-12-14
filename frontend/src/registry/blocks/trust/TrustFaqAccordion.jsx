import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const TrustFaqAccordionConfig = {
  type: 'TrustFaqAccordion',
  category: '07_trust',
  variantCode: '02 · Hỏi đáp FAQ',
  iconName: 'HelpCircle',
  label: '02 · Câu Hỏi Thường Gặp Khi Đặt Bàn (FAQ)',
  isContainer: false,
  defaultProps: {
    heading: 'Câu Hỏi Thường Gặp Tại {{business.name}}',
    q1: 'Nhà hàng có cần đặt bàn trước không?',
    a1: 'Vào khung giờ tối (18:30 – 21:00) và cuối tuần, quý khách nên đặt trước qua {{business.phone}} tối thiểu 2 giờ để chúng tôi chuẩn bị vị trí ngồi ưng ý nhất.',
    q2: 'Nhà hàng có phòng VIP riêng tư và bãi đỗ ô tô không?',
    a2: 'Chúng tôi có hệ thống 04 phòng VIP cách âm từ 6 – 40 khách cùng khu vực đỗ ô tô miễn phí ngay phía trước {{business.address}}.',
    q3: 'Có phục vụ thực đơn chay hoặc điều chỉnh cho người dị ứng không?',
    a3: 'Bếp trưởng {{business.name}} luôn sẵn sàng phục vụ các món Chay Âu tinh tế và điều chỉnh gia vị riêng theo yêu cầu sức khỏe của thực khách.',
    q4: 'Phí mang rượu vang từ bên ngoài (Corkage Fee) tính như thế nào?',
    a4: 'Phí phục vụ ly pha lê & Decanter tiêu chuẩn là 300.000đ/chai, và miễn phí hoàn toàn khi quý khách đặt từ 02 Set Menu trở lên.',
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực FAQ', type: 'text' },
    { key: 'q1', label: 'Câu hỏi 1', type: 'text' },
    { key: 'a1', label: 'Trả lời 1', type: 'textarea' },
    { key: 'q2', label: 'Câu hỏi 2', type: 'text' },
    { key: 'a2', label: 'Trả lời 2', type: 'textarea' },
    { key: 'q3', label: 'Câu hỏi 3', type: 'text' },
    { key: 'a3', label: 'Trả lời 3', type: 'textarea' },
    { key: 'q4', label: 'Câu hỏi 4', type: 'text' },
    { key: 'a4', label: 'Trả lời 4', type: 'textarea' },
    { key: 'accentColor', label: 'Màu nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function TrustFaqAccordion({
  heading = '',
  q1 = '',
  a1 = '',
  q2 = '',
  a2 = '',
  q3 = '',
  a3 = '',
  q4 = '',
  a4 = '',
  accentColor = '#d97706',
  backgroundColor = '#f8fafc',
}) {
  const [openIdx, setOpenIdx] = useState(0);
  const faqs = [
    { q: q1, a: a1 },
    { q: q2, a: a2 },
    { q: q3, a: a3 },
    { q: q4, a: a4 },
  ];

  return (
    <section className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-10 text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">{heading}</h2>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-slate-900 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: accentColor }}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-6 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
