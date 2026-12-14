import React from 'react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_STATS = [
  { num: '12+', label: 'Năm Phục Vụ Thực Khách' },
  { num: '68.000+', label: 'Bữa Tiệc Hạnh Phúc' },
  { num: '95+', label: 'Món Đặc Sản & Rượu Vang' },
  { num: '4.9 ★', label: 'Điểm Đánh Giá Google Maps' },
];

const NEW_STAT_CARD = {
  num: '100%',
  label: 'Nguyên Liệu Tươi Tuyển Chọn',
};

function resolveLegacyStats(p = {}) {
  if (
    p.stat1Number !== undefined ||
    p.stat2Number !== undefined ||
    p.stat3Number !== undefined ||
    p.stat4Number !== undefined
  ) {
    return [
      { num: p.stat1Number ?? DEFAULT_STATS[0].num, label: p.stat1Label ?? DEFAULT_STATS[0].label },
      { num: p.stat2Number ?? DEFAULT_STATS[1].num, label: p.stat2Label ?? DEFAULT_STATS[1].label },
      { num: p.stat3Number ?? DEFAULT_STATS[2].num, label: p.stat3Label ?? DEFAULT_STATS[2].label },
      { num: p.stat4Number ?? DEFAULT_STATS[3].num, label: p.stat4Label ?? DEFAULT_STATS[3].label },
    ].filter((s) => s.num || s.label);
  }
  return null;
}

export const HighlightStatsCounterConfig = {
  type: 'HighlightStatsCounter',
  category: '04_highlights',
  variantCode: '03 · Con số',
  iconName: 'BarChart3',
  label: '03 · Dải Băng Con Số Ấn Tượng',
  isContainer: false,
  defaultProps: {
    stats: DEFAULT_STATS,
    backgroundColor: '#0f172a',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    {
      key: 'stats',
      label: 'Danh sách Thẻ chỉ số',
      type: 'cardList',
      itemLabel: 'Chỉ số',
      addLabel: 'Thêm thẻ',
      titleKey: 'label',
      subtitleKey: 'num',
      defaultItems: DEFAULT_STATS,
      defaultItem: NEW_STAT_CARD,
      resolveInitial: resolveLegacyStats,
      fields: [
        { key: 'num', label: 'Con số nổi bật (VD: 12+, 4.9 ★)', type: 'text' },
        { key: 'label', label: 'Nhãn mô tả chỉ số', type: 'text' },
      ],
    },
    { key: 'accentColor', label: 'Màu con số', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền dải băng', type: 'color' },
  ],
};

export default function HighlightStatsCounter(props) {
  const {
    backgroundColor = '#0f172a',
    accentColor = '#f59e0b',
  } = props;

  const { items: stats, addCard, removeCard } = useCanvasCardList({
    propKey: 'stats',
    resolvedProps: props,
    legacyBuilder: resolveLegacyStats,
    defaultItems: DEFAULT_STATS,
    newItemTemplate: NEW_STAT_CARD,
  });

  return (
    <section className="w-full px-4 py-12 text-white sm:px-6 sm:py-14" style={{ backgroundColor }}>
      <div className="mx-auto max-w-6xl">
        {stats.length > 0 && (
          <div className="grid grid-cols-2 gap-6 text-center sm:gap-8 md:grid-cols-4">
            {stats.map((item, idx) => (
              <div key={idx} className="relative rounded-2xl p-3 space-y-1.5">
                <CanvasCardDeleteButton
                  title={`Xoá "${item.label || idx + 1}"`}
                  className="top-0 right-0"
                  onClick={() => removeCard(idx)}
                />
                <div className="text-3xl font-black tracking-tight sm:text-4xl" style={{ color: accentColor }}>
                  {item.num}
                </div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-300">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          dark
          label="Thêm thẻ chỉ số"
          isEmpty={stats.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
