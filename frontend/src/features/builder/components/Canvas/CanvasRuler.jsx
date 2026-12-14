import React from 'react';

export default function CanvasRuler({ widthLabel }) {
  return (
    <div
      style={{
        height: 24,
        background: '#1e293b',
        color: '#94a3b8',
        fontSize: 11,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid #334155',
      }}
    >
      Khung hiển thị: {widthLabel}
    </div>
  );
}
