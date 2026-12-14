import React from 'react';
import { Award, ShieldCheck, Medal, Trophy } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const AWARD_ICONS = [Trophy, Award, Medal, ShieldCheck];

const DEFAULT_AWARDS = [
  { title: 'Michelin Selected 2025' },
  { title: 'TripAdvisor Travelers’ Choice' },
  { title: 'Top 10 Bistro & Steakhouse' },
  { title: 'Chứng Nhận An Toàn Thực Phẩm Quốc Tế' },
];

const NEW_AWARD_CARD = {
  title: 'Giải Thưởng Ẩm Thực Uy Tín',
};

function resolveLegacyAwards(p = {}) {
  if (
    p.award1 !== undefined ||
    p.award2 !== undefined ||
    p.award3 !== undefined ||
    p.award4 !== undefined
  ) {
    return [
      { title: p.award1 ?? DEFAULT_AWARDS[0].title },
      { title: p.award2 ?? DEFAULT_AWARDS[1].title },
      { title: p.award3 ?? DEFAULT_AWARDS[2].title },
      { title: p.award4 ?? DEFAULT_AWARDS[3].title },
    ].filter((a) => a.title);
  }
  return null;
}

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
    awards: DEFAULT_AWARDS,
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn nhỏ', type: 'text' },
    { key: 'heading', label: 'Tiêu đề giải thưởng', type: 'text' },
    {
      key: 'awards',
      label: 'Danh sách Thẻ danh hiệu',
      type: 'cardList',
      itemLabel: 'Danh hiệu',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      defaultItems: DEFAULT_AWARDS,
      defaultItem: NEW_AWARD_CARD,
      resolveInitial: resolveLegacyAwards,
      fields: [{ key: 'title', label: 'Tên danh hiệu / Giải thưởng', type: 'text' }],
    },
    { key: 'accentColor', label: 'Màu biểu tượng vàng', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function TrustAwardsPress(props) {
  const {
    eyebrow = 'CHỨNG NHẬN & VINH DANH',
    heading = '',
    accentColor = '#f59e0b',
    backgroundColor = '#0f172a',
  } = props;

  const { items: badges, addCard, removeCard } = useCanvasCardList({
    propKey: 'awards',
    resolvedProps: props,
    legacyBuilder: resolveLegacyAwards,
    defaultItems: DEFAULT_AWARDS,
    newItemTemplate: NEW_AWARD_CARD,
  });

  return (
    <section className="w-full px-4 py-12 text-white sm:px-6 sm:py-14" style={{ backgroundColor }}>
      <div className="mx-auto max-w-6xl text-center">
        {eyebrow && (
          <div className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: accentColor }}>
            {eyebrow}
          </div>
        )}
        <h2 className="mx-auto mt-2 max-w-2xl text-balance text-xl font-bold sm:text-3xl">{heading}</h2>

        {badges.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-4">
            {badges.map((badge, i) => {
              const Icon = AWARD_ICONS[i % AWARD_ICONS.length];
              return (
                <div
                  key={i}
                  className="relative flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6"
                >
                  <CanvasCardDeleteButton
                    title={`Xoá "${badge.title || i + 1}"`}
                    onClick={() => removeCard(i)}
                  />
                  <Icon className="h-8 w-8" style={{ color: accentColor }} />
                  <span className="text-balance text-xs font-bold leading-snug text-slate-100 sm:text-sm">
                    {badge.title}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        <CanvasAddCardBar
          dark
          label="Thêm thẻ giải thưởng"
          isEmpty={badges.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
