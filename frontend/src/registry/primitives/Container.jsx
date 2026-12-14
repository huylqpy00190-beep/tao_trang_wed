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
  const style = padding
    ? { padding, backgroundColor: resolvedBg, maxWidth }
    : {
        paddingTop: `${Number(paddingY) || 0}px`,
        paddingBottom: `${Number(paddingY) || 0}px`,
        paddingLeft: `${Number(paddingX) || 0}px`,
        paddingRight: `${Number(paddingX) || 0}px`,
        backgroundColor: resolvedBg,
        maxWidth,
      };

  return (
    <div className="mx-auto w-full" style={style}>
      {children}
    </div>
  );
}
