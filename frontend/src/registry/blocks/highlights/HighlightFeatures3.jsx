import React from 'react';
import { Leaf, ChefHat, Wine, Sparkles, Award, Utensils } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const FEATURE_ICONS = [Leaf, ChefHat, Wine, Sparkles, Award, Utensils];

const DEFAULT_FEATURES = [
  {
    title: 'Nguyên Liệu Tươi Tuyển Chọn',
    desc: 'Rau củ hữu cơ Đà Lạt thu hoạch trong ngày kết hợp hải sản và thịt bò nhập khẩu chính ngạch.',
  },
  {
    title: 'Bếp Trưởng 15 Năm Kinh Nghiệm',
    desc: 'Kỹ thuật chế biến chuẩn Âu – Á tinh tế, giữ trọn vị ngọt tự nhiên trong từng thớ thịt.',
  },
  {
    title: 'Hầm Rượu Vang & Phòng VIP',
    desc: 'Không gian riêng tư ấm cúng, Sommelier tư vấn rượu vang ghép cặp hoàn hảo cho buổi tiệc.',
  },
];

const NEW_FEATURE_CARD = {
  title: 'Điểm Nhấn Dịch Vụ Mới',
  desc: 'Mô tả ngắn gọn về giá trị khác biệt và trải nghiệm dành cho thực khách.',
};

function resolveLegacyFeatures(p = {}) {
  if (p.f1Title !== undefined || p.f2Title !== undefined || p.f3Title !== undefined) {
    return [
      { title: p.f1Title ?? DEFAULT_FEATURES[0].title, desc: p.f1Desc ?? DEFAULT_FEATURES[0].desc },
      { title: p.f2Title ?? DEFAULT_FEATURES[1].title, desc: p.f2Desc ?? DEFAULT_FEATURES[1].desc },
      { title: p.f3Title ?? DEFAULT_FEATURES[2].title, desc: p.f3Desc ?? DEFAULT_FEATURES[2].desc },
    ].filter((c) => c.title || c.desc);
  }
  return null;
}

export const HighlightFeatures3Config = {
  type: 'HighlightFeatures3',
  category: '04_highlights',
  variantCode: '01 · 3 Giá trị',
  iconName: 'Sparkles',
  label: '01 · 3 Điểm Nhấn Giá Trị Cốt Lõi',
  isContainer: false,
  defaultProps: {
    heading: 'Điều Gì Làm Nên Khác Biệt Tại {{business.name}}?',
    cards: DEFAULT_FEATURES,
    accentColor: '#d97706',
    backgroundColor: '#fffbeb',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    {
      key: 'cards',
      label: 'Danh sách Thẻ điểm nhấn',
      type: 'cardList',
      itemLabel: 'Thẻ điểm nhấn',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      defaultItems: DEFAULT_FEATURES,
      defaultItem: NEW_FEATURE_CARD,
      resolveInitial: resolveLegacyFeatures,
      fields: [
        { key: 'title', label: 'Tiêu đề điểm nhấn', type: 'text' },
        { key: 'desc', label: 'Mô tả chi tiết', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu biểu tượng', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
  ],
};

export default function HighlightFeatures3(props) {
  const {
    heading = '',
    accentColor = '#d97706',
    backgroundColor = '#fffbeb',
  } = props;

  const { items: cards, addCard, removeCard } = useCanvasCardList({
    propKey: 'cards',
    resolvedProps: props,
    legacyBuilder: resolveLegacyFeatures,
    defaultItems: DEFAULT_FEATURES,
    newItemTemplate: NEW_FEATURE_CARD,
  });

  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        {heading && (
          <h2 className="mx-auto mb-8 max-w-2xl text-balance text-center text-2xl font-extrabold text-slate-900 sm:mb-12 sm:text-3xl">
            {heading}
          </h2>
        )}

        {cards.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {cards.map((card, i) => {
              const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
              return (
                <div
                  key={i}
                  className="relative rounded-2xl border border-amber-200/60 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
                >
                  <CanvasCardDeleteButton
                    title={`Xoá thẻ "${card.title || i + 1}"`}
                    onClick={() => removeCard(i)}
                  />
                  <div
                    className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white shadow"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
                  {card.desc && (
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-slate-600">
                      {card.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ điểm nhấn"
          isEmpty={cards.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
