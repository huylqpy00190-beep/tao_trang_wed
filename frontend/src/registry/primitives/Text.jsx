import React from 'react';

export const TextConfig = {
  type: 'Text',
  category: 'Primitives',
  label: 'Đoạn Văn Bản (Text)',
  isContainer: false,
  defaultProps: {
    content: 'Giới thiệu về {{business.name}} — Liên hệ ngay {{business.phone}}.',
    fontSize: 16,
    color: '#0f172a',
    align: 'left',
  },
  inspectorSchema: [
    { key: 'content', label: 'Nội dung văn bản', type: 'textarea' },
    { key: 'fontSize', label: 'Cỡ chữ', type: 'slider', min: 12, max: 48, step: 1, unit: 'px' },
    { key: 'color', label: 'Màu chữ', type: 'color' },
    {
      key: 'align',
      label: 'Căn chỉnh',
      type: 'select',
      options: [
        { label: 'Trái', value: 'left' },
        { label: 'Giữa', value: 'center' },
        { label: 'Phải', value: 'right' },
      ],
    },
  ],
};

export default function Text({ content = '', fontSize = 16, color = '#0f172a', align = 'left' }) {
  return (
    <div className="px-6 py-3">
      <p
        className="mx-auto max-w-7xl break-words text-pretty leading-relaxed"
        style={{ fontSize: `${Number(fontSize) || 16}px`, color, textAlign: align }}
      >
        {content}
      </p>
    </div>
  );
}
