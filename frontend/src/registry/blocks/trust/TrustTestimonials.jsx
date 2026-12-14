import React from 'react';
import { Star } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_REVIEWS = [
  {
    name: 'Chị Ngọc Lan — Doanh nhân',
    text: 'Không gian cực kỳ sang trọng và ấm cúng. Món bò Wagyu nướng mềm tan, nhân viên tư vấn rượu vang rất tinh tế cho buổi kỷ niệm ngày cưới của vợ chồng mình.',
  },
  {
    name: 'Anh Hoàng Nam — Food Reviewer',
    text: 'Một trong những nhà hàng chăm chút từ khai vị đến tráng miệng chuẩn mực nhất tại khu trung tâm. Súp nấm Truffle và cá hồi áp chảo thực sự xuất sắc.',
  },
  {
    name: 'Chị Thu Hà — Giám đốc Sự kiện',
    text: 'Công ty mình đã đặt phòng VIP 30 khách tại {{business.name}}, khâu chuẩn bị âm thanh và lên món đồng đều, nóng hổi khiến đối tác nước ngoài rất ấn tượng.',
  },
];

const NEW_REVIEW_CARD = {
  name: 'Khách hàng thân thiết',
  text: 'Món ăn tuyệt hảo, không gian ấm áp và phong cách phục vụ vô cùng chu đáo.',
};

function resolveLegacyReviews(p = {}) {
  if (p.r1Name !== undefined || p.r2Name !== undefined || p.r3Name !== undefined) {
    return [
      { name: p.r1Name ?? DEFAULT_REVIEWS[0].name, text: p.r1Text ?? DEFAULT_REVIEWS[0].text },
      { name: p.r2Name ?? DEFAULT_REVIEWS[1].name, text: p.r2Text ?? DEFAULT_REVIEWS[1].text },
      { name: p.r3Name ?? DEFAULT_REVIEWS[2].name, text: p.r3Text ?? DEFAULT_REVIEWS[2].text },
    ].filter((r) => r.name || r.text);
  }
  return null;
}

export const TrustTestimonialsConfig = {
  type: 'TrustTestimonials',
  category: '07_trust',
  variantCode: '01 · Đánh giá',
  iconName: 'MessageSquareQuote',
  label: '01 · Cảm Nhận Thực Khách 5 Sao',
  isContainer: false,
  defaultProps: {
    heading: 'Thực Khách Nói Gì Về {{business.name}}?',
    reviews: DEFAULT_REVIEWS,
    accentColor: '#f59e0b',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Đánh giá', type: 'text' },
    {
      key: 'reviews',
      label: 'Danh sách Thẻ đánh giá',
      type: 'cardList',
      itemLabel: 'Đánh giá',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      defaultItems: DEFAULT_REVIEWS,
      defaultItem: NEW_REVIEW_CARD,
      resolveInitial: resolveLegacyReviews,
      fields: [
        { key: 'name', label: 'Tên & chức danh khách hàng', type: 'text' },
        { key: 'text', label: 'Nội dung nhận xét', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu ngôi sao', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function TrustTestimonials(props) {
  const {
    heading = '',
    accentColor = '#f59e0b',
    backgroundColor = '#ffffff',
  } = props;

  const { items: reviews, addCard, removeCard } = useCanvasCardList({
    propKey: 'reviews',
    resolvedProps: props,
    legacyBuilder: resolveLegacyReviews,
    defaultItems: DEFAULT_REVIEWS,
    newItemTemplate: NEW_REVIEW_CARD,
  });

  return (
    <section id="reviews" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-balance text-center text-2xl font-extrabold text-slate-900 sm:mb-12 sm:text-4xl">
          {heading}
        </h2>

        {reviews.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm sm:p-7"
              >
                <CanvasCardDeleteButton
                  title={`Xoá đánh giá của "${rev.name || idx + 1}"`}
                  onClick={() => removeCard(idx)}
                />
                <div>
                  <div className="mb-4 flex items-center gap-1" style={{ color: accentColor }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-pretty text-sm leading-relaxed text-slate-700">“{rev.text}”</p>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-4 text-xs font-bold text-slate-900">
                  {rev.name}
                </div>
              </div>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ đánh giá"
          isEmpty={reviews.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
