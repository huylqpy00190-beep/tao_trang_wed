import React from 'react';

export const ContainerConfig = {
  type: 'Container',
  category: 'Primitives',
  label: 'Khung Chứa (Container)',
  isContainer: true,
  defaultProps: {
    paddingY: 24,
    paddingX: 24,
    backgroundColor: '#ffffff',
    maxWidth: '100%',
  },
  inspectorSchema: [
    { key: 'paddingY', label: 'Padding Trên/Dưới', type: 'slider', min: 0, max: 120, step: 4, unit: 'px' },
    { key: 'paddingX', label: 'Padding Trái/Phải', type: 'slider', min: 0, max: 96, step: 4, unit: 'px' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function Container({
  paddingY = 0,
  paddingX = 0,
  padding,
  backgroundColor,
  background,
  maxWidth = '100%',
  children,
}) {
  const resolvedBg = backgroundColor ?? background ?? 'transparent';
  const numPadY = Number(paddingY) || 0;
  const numPadX = Number(paddingX) || 0;
  const safePadX = numPadX > 16 ? `clamp(16px, 4vw, ${numPadX}px)` : `${numPadX}px`;
  const style = padding
    ? { padding, backgroundColor: resolvedBg, maxWidth }
    : {
        paddingTop: `${numPadY}px`,
        paddingBottom: `${numPadY}px`,
        paddingLeft: safePadX,
        paddingRight: safePadX,
        backgroundColor: resolvedBg,
        maxWidth,
      };

  return (
    <div className="mx-auto w-full" style={style}>
      {children}
    </div>
  );
}
