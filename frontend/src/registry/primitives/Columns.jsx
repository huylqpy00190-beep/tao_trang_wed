import React from 'react';

export const ColumnsConfig = {
  type: 'Columns',
  category: 'Primitives',
  label: 'Chia Cột (Columns)',
  isContainer: true,
  defaultProps: {
    columns: '2',
    gap: 20,
    paddingY: 24,
    paddingX: 32,
  },
  inspectorSchema: [
    {
      key: 'columns',
      label: 'Số cột hiển thị',
      type: 'select',
      options: [
        { label: '2 Cột', value: '2' },
        { label: '3 Cột', value: '3' },
        { label: '4 Cột', value: '4' },
      ],
    },
    { key: 'gap', label: 'Khoảng cách cột', type: 'slider', min: 0, max: 48, step: 4, unit: 'px' },
    { key: 'paddingY', label: 'Padding Trên/Dưới', type: 'slider', min: 0, max: 96, step: 4, unit: 'px' },
  ],
};

const RESPONSIVE_COL_CLASS = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export default function Columns({ columns = '2', gap = 20, paddingY = 24, paddingX = 32, children }) {
  const colCount = Math.min(4, Math.max(1, Number(columns) || 2));
  const numGap = Number(gap) || 0;
  const numPadY = Number(paddingY) || 0;
  const numPadX = Number(paddingX) || 0;

  return (
    <div
      className={`mx-auto grid max-w-7xl ${RESPONSIVE_COL_CLASS[colCount] || RESPONSIVE_COL_CLASS[2]}`}
      style={{
        gap: `${numGap}px`,
        paddingTop: `${numPadY}px`,
        paddingBottom: `${numPadY}px`,
        paddingLeft: numPadX > 16 ? `clamp(16px, 4vw, ${numPadX}px)` : `${numPadX}px`,
        paddingRight: numPadX > 16 ? `clamp(16px, 4vw, ${numPadX}px)` : `${numPadX}px`,
      }}
    >
      {children}
    </div>
  );
}
