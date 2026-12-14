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

export default function Columns({ columns = '2', gap = 20, paddingY = 24, paddingX = 32, children }) {
  const colCount = Math.min(4, Math.max(1, Number(columns) || 2));

  return (
    <div
      className="mx-auto grid max-w-7xl"
      style={{
        gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
        gap: `${Number(gap) || 0}px`,
        padding: `${Number(paddingY) || 0}px ${Number(paddingX) || 0}px`,
      }}
    >
      {children}
    </div>
  );
}
