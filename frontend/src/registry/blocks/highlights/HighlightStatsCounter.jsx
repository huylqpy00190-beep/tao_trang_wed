import React from 'react';

export const HighlightStatsCounterConfig = {
  type: 'HighlightStatsCounter',
  category: '04_highlights',
  variantCode: '03 · Con số',
  iconName: 'BarChart3',
  label: '03 · Dải Băng Con Số Ấn Tượng',
  isContainer: false,
  defaultProps: {
    stat1Number: '12+',
    stat1Label: 'Năm Phục Vụ Thực Khách',
    stat2Number: '68.000+',
    stat2Label: 'Bữa Tiệc Hạnh Phúc',
    stat3Number: '95+',
    stat3Label: 'Món Đặc Sản & Rượu Vang',
    stat4Number: '4.9 ★',
    stat4Label: 'Điểm Đánh Giá Google Maps',
    backgroundColor: '#0f172a',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'stat1Number', label: 'Chỉ số 1 - Con số', type: 'text' },
    { key: 'stat1Label', label: 'Chỉ số 1 - Nhãn', type: 'text' },
    { key: 'stat2Number', label: 'Chỉ số 2 - Con số', type: 'text' },
    { key: 'stat2Label', label: 'Chỉ số 2 - Nhãn', type: 'text' },
    { key: 'stat3Number', label: 'Chỉ số 3 - Con số', type: 'text' },
    { key: 'stat3Label', label: 'Chỉ số 3 - Nhãn', type: 'text' },
    { key: 'stat4Number', label: 'Chỉ số 4 - Con số', type: 'text' },
    { key: 'stat4Label', label: 'Chỉ số 4 - Nhãn', type: 'text' },
    { key: 'accentColor', label: 'Màu con số', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền dải băng', type: 'color' },
  ],
};

export default function HighlightStatsCounter({
  stat1Number = '12+',
  stat1Label = 'Năm Phục Vụ',
  stat2Number = '68.000+',
  stat2Label = 'Thực Khách',
  stat3Number = '95+',
  stat3Label = 'Món Đặc Sản',
  stat4Number = '4.9 ★',
  stat4Label = 'Đánh Giá',
  backgroundColor = '#0f172a',
  accentColor = '#f59e0b',
}) {
  const stats = [
    { num: stat1Number, label: stat1Label },
    { num: stat2Number, label: stat2Label },
    { num: stat3Number, label: stat3Label },
    { num: stat4Number, label: stat4Label },
  ];

  return (
    <section className="w-full px-6 py-14 text-white" style={{ backgroundColor }}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center md:grid-cols-4">
        {stats.map((item, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="text-3xl font-black tracking-tight sm:text-4xl" style={{ color: accentColor }}>
              {item.num}
            </div>
            <div className="text-xs font-medium uppercase tracking-wider text-slate-300">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
