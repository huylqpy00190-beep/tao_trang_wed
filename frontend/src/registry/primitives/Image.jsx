import React from 'react';

export const ImageConfig = {
  type: 'Image',
  category: 'Primitives',
  label: 'Hình Ảnh Đơn (Image)',
  isContainer: false,
  defaultProps: {
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    alt: 'Hình ảnh {{business.name}}',
    borderRadius: 12,
  },
  inspectorSchema: [
    { key: 'src', label: 'Đường dẫn ảnh (URL)', type: 'image' },
    { key: 'alt', label: 'Mô tả ảnh (Alt)', type: 'text' },
    { key: 'borderRadius', label: 'Bo góc', type: 'slider', min: 0, max: 36, step: 2, unit: 'px' },
  ],
};

export default function Image({ src, alt = '', borderRadius = 12 }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
      <img
        src={src}
        alt={alt}
        className="block w-full object-cover shadow-sm"
        style={{ borderRadius: `${Number(borderRadius) ?? 12}px` }}
      />
    </div>
  );
}
