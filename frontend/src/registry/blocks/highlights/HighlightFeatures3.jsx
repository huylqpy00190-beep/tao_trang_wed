import React from 'react';
import { Leaf, ChefHat, Wine } from 'lucide-react';

export const HighlightFeatures3Config = {
  type: 'HighlightFeatures3',
  category: '04_highlights',
  variantCode: '01 · 3 Giá trị',
  iconName: 'Sparkles',
  label: '01 · 3 Điểm Nhấn Giá Trị Cốt Lõi',
  isContainer: false,
  defaultProps: {
    heading: 'Điều Gì Làm Nên Khác Biệt Tại {{business.name}}?',
    f1Title: 'Nguyên Liệu Tươi Tuyển Chọn',
    f1Desc: 'Rau củ hữu cơ Đà Lạt thu hoạch trong ngày kết hợp hải sản và thịt bò nhập khẩu chính ngạch.',
    f2Title: 'Bếp Trưởng 15 Năm Kinh Nghiệm',
    f2Desc: 'Kỹ thuật chế biến chuẩn Âu – Á tinh tế, giữ trọn vị ngọt tự nhiên trong từng thớ thịt.',
    f3Title: 'Hầm Rượu Vang & Phòng VIP',
    f3Desc: 'Không gian riêng tư ấm cúng, Sommelier tư vấn rượu vang ghép cặp hoàn hảo cho buổi tiệc.',
    accentColor: '#d97706',
    backgroundColor: '#fffbeb',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'f1Title', label: 'Điểm nhấn 1 - Tiêu đề', type: 'text' },
    { key: 'f1Desc', label: 'Điểm nhấn 1 - Mô tả', type: 'textarea' },
    { key: 'f2Title', label: 'Điểm nhấn 2 - Tiêu đề', type: 'text' },
    { key: 'f2Desc', label: 'Điểm nhấn 2 - Mô tả', type: 'textarea' },
    { key: 'f3Title', label: 'Điểm nhấn 3 - Tiêu đề', type: 'text' },
    { key: 'f3Desc', label: 'Điểm nhấn 3 - Mô tả', type: 'textarea' },
    { key: 'accentColor', label: 'Màu biểu tượng', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
  ],
};

export default function HighlightFeatures3({
  heading = '',
  f1Title = '',
  f1Desc = '',
  f2Title = '',
  f2Desc = '',
  f3Title = '',
  f3Desc = '',
  accentColor = '#d97706',
  backgroundColor = '#fffbeb',
}) {
  const cards = [
    { icon: Leaf, title: f1Title, desc: f1Desc },
    { icon: ChefHat, title: f2Title, desc: f2Desc },
    { icon: Wine, title: f3Title, desc: f3Desc },
  ];

  return (
    <section className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        {heading && (
          <h2 className="mx-auto mb-12 max-w-2xl text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {heading}
          </h2>
        )}

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="rounded-2xl border border-amber-200/60 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
            >
              <div
                className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow"
                style={{ backgroundColor: accentColor }}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
