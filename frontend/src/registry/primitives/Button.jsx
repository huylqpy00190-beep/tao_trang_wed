import React from 'react';

export const ButtonConfig = {
  type: 'Button',
  category: 'Primitives',
  label: 'Nút Bấm (Button)',
  isContainer: false,
  defaultProps: {
    label: 'Gọi {{business.phone}}',
    href: '#',
    backgroundColor: '#2563eb',
    textColor: '#ffffff',
    borderRadius: 10,
  },
  inspectorSchema: [
    { key: 'label', label: 'Nhãn nút', type: 'text' },
    { key: 'href', label: 'Liên kết (URL)', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền nút', type: 'color' },
    { key: 'textColor', label: 'Màu chữ nút', type: 'color' },
    { key: 'borderRadius', label: 'Bo góc', type: 'slider', min: 0, max: 32, step: 2, unit: 'px' },
  ],
};

export default function Button({
  label = 'Nhấn vào đây',
  href = '#',
  backgroundColor = '#2563eb',
  textColor = '#ffffff',
  borderRadius = 10,
}) {
  return (
    <div className="px-4 py-3 sm:px-6">
      <a
        href={href}
        className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold shadow-sm transition-transform hover:scale-[1.02] no-underline"
        style={{
          backgroundColor,
          color: textColor,
          borderRadius: `${Number(borderRadius) ?? 10}px`,
        }}
      >
        {label}
      </a>
    </div>
  );
}
