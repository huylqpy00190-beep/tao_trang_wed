import React from 'react';
import { Award, ShieldCheck, Medal, Trophy } from 'lucide-react';

export const TrustAwardsPressConfig = {
  type: 'TrustAwardsPress',
  category: '07_trust',
  variantCode: '03 · Giải thưởng',
  iconName: 'Award',
  label: '03 · Giải Thưởng Ẩm Thực & Báo Chí Vinh Danh',
  isContainer: false,
  defaultProps: {
    eyebrow: 'CHỨNG NHẬN & VINH DANH',
    heading: '{{business.name}} Tự Hào Được Ghi Nhận Bởi Các Tổ Chức Ẩm Thực Uy Tín',
    award1: 'Michelin Selected 2025',
    award2: 'TripAdvisor Travelers’ Choice',
    award3: 'Top 10 Bistro & Steakhouse',
    award4: 'Chứng Nhận An Toàn Thực Phẩm Quốc Tế',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn nhỏ', type: 'text' },
    { key: 'heading', label: 'Tiêu đề giải thưởng', type: 'text' },
    { key: 'award1', label: 'Danh hiệu 1', type: 'text' },
    { key: 'award2', label: 'Danh hiệu 2', type: 'text' },
    { key: 'award3', label: 'Danh hiệu 3', type: 'text' },
    { key: 'award4', label: 'Danh hiệu 4', type: 'text' },
    { key: 'accentColor', label: 'Màu biểu tượng vàng', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function TrustAwardsPress({
  eyebrow = 'CHỨNG NHẬN & VINH DANH',
  heading = '',
  award1 = '',
  award2 = '',
  award3 = '',
  award4 = '',
  accentColor = '#f59e0b',
  backgroundColor = '#0f172a',
}) {
  const badges = [
    { icon: Trophy, title: award1 },
    { icon: Award, title: award2 },
    { icon: Medal, title: award3 },
    { icon: ShieldCheck, title: award4 },
  ];

  return (
    <section className="w-full px-6 py-14 text-white" style={{ backgroundColor }}>
      <div className="mx-auto max-w-6xl text-center">
        {eyebrow && (
          <div className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: accentColor }}>
            {eyebrow}
          </div>
        )}
        <h2 className="mx-auto mt-2 max-w-2xl text-xl font-bold sm:text-3xl">{heading}</h2>

        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {badges.map(({ icon: Icon, title }, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <Icon className="h-8 w-8" style={{ color: accentColor }} />
              <span className="text-xs font-bold leading-snug text-slate-100 sm:text-sm">{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
