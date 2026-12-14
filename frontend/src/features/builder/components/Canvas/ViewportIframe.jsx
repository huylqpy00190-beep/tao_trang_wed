import React from 'react';

/**
 * Khung mô phỏng Viewport (Desktop / Tablet / Mobile); sẵn sàng nâng cấp lên isolated iframe khi cần
 */
export default function ViewportIframe({ width, zoom, children }) {
  return (
    <div
      style={{
        width,
        transform: `scale(${zoom / 100})`,
        transformOrigin: 'top center',
        background: '#ffffff',
        color: '#0f172a',
        minHeight: 720,
        boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
        borderRadius: 6,
        overflow: 'hidden',
        transition: 'width 0.2s ease',
      }}
    >
      {children}
    </div>
  );
}
