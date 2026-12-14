import React from 'react';
import { Star } from 'lucide-react';

export const TrustTestimonialsConfig = {
  type: 'TrustTestimonials',
  category: '07_trust',
  variantCode: '01 · Đánh giá',
  iconName: 'MessageSquareQuote',
  label: '01 · Cảm Nhận Thực Khách 5 Sao',
  isContainer: false,
  defaultProps: {
    heading: 'Thực Khách Nói Gì Về {{business.name}}?',
    r1Name: 'Chị Ngọc Lan — Doanh nhân',
    r1Text: 'Không gian cực kỳ sang trọng và ấm cúng. Món bò Wagyu nướng mềm tan, nhân viên tư vấn rượu vang rất tinh tế cho buổi kỷ niệm ngày cưới của vợ chồng mình.',
    r2Name: 'Anh Hoàng Nam — Food Reviewer',
    r2Text: 'Một trong những nhà hàng chăm chút từ khai vị đến tráng miệng chuẩn mực nhất tại khu trung tâm. Súp nấm Truffle và cá hồi áp chảo thực sự xuất sắc.',
    r3Name: 'Chị Thu Hà — Giám đốc Sự kiện',
    r3Text: 'Công ty mình đã đặt phòng VIP 30 khách tại {{business.name}}, khâu chuẩn bị âm thanh và lên món đồng đều, nóng hổi khiến đối tác nước ngoài rất ấn tượng.',
    accentColor: '#f59e0b',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Đánh giá', type: 'text' },
    { key: 'r1Name', label: 'Khách hàng 1 - Tên', type: 'text' },
    { key: 'r1Text', label: 'Khách hàng 1 - Nhận xét', type: 'textarea' },
    { key: 'r2Name', label: 'Khách hàng 2 - Tên', type: 'text' },
    { key: 'r2Text', label: 'Khách hàng 2 - Nhận xét', type: 'textarea' },
    { key: 'r3Name', label: 'Khách hàng 3 - Tên', type: 'text' },
    { key: 'r3Text', label: 'Khách hàng 3 - Nhận xét', type: 'textarea' },
    { key: 'accentColor', label: 'Màu ngôi sao', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function TrustTestimonials({
  heading = '',
  r1Name = '',
  r1Text = '',
  r2Name = '',
  r2Text = '',
  r3Name = '',
  r3Text = '',
  accentColor = '#f59e0b',
  backgroundColor = '#ffffff',
}) {
  const reviews = [
    { name: r1Name, text: r1Text },
    { name: r2Name, text: r2Text },
    { name: r3Name, text: r3Text },
  ];

  return (
    <section id="reviews" className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-7 shadow-sm"
            >
              <div>
                <div className="mb-4 flex items-center gap-1" style={{ color: accentColor }}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-slate-700">“{rev.text}”</p>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs font-bold text-slate-900">
                {rev.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
