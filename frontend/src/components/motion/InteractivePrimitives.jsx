import React, { createElement, forwardRef } from 'react';
import { useBuilderMotionMode } from './useInViewOnce.js';
import './motion.css';

/**
 * HoverLiftCard:
 * - Thẻ nội dung nổi chiều sâu êm trên GPU (`translate3d` + `scale3d` + bóng đổ mềm).
 * - Tách hoàn toàn khỏi node kéo-thả `SelectionOverlay` của `@dnd-kit`.
 * - Khi ở Chế độ Thiết kế Builder Studio (`disableInEditor = true` mặc định là `false` hoặc tự tắt dịch chuyển nếu cần),
 *   giữ nguyên vị trí thẻ để nút `CanvasCardDeleteButton` không bị lệch tâm khi bấm xoá thẻ nhanh.
 */
export const HoverLiftCard = forwardRef(function HoverLiftCard(
  {
    as = 'div',
    lift = 6,
    liftY,
    scale = 1.008,
    shadow,
    disableInEditor = true,
    className = '',
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  const { isEditMode, canHover } = useBuilderMotionMode();
  const active = canHover && !(disableInEditor && isEditMode);

  if (!active) {
    return createElement(
      as,
      {
        ref: forwardedRef,
        className: className || undefined,
        style,
        ...rest,
      },
      children
    );
  }

  const effectiveLift = liftY !== undefined ? liftY : lift;
  const liftPx = typeof effectiveLift === 'number' ? `${effectiveLift}px` : effectiveLift || '6px';
  const mergedStyle = {
    ...style,
    '--lift-y': liftPx,
    '--lift-scale': scale,
    ...(shadow ? { '--lift-shadow': shadow } : {}),
  };

  return createElement(
    as,
    {
      ref: forwardedRef,
      className: `agy-hover-lift ${className}`.trim(),
      style: mergedStyle,
      ...rest,
    },
    children
  );
});

/**
 * ShineButton:
 * - Nút CTA / Liên kết cao cấp với vệt sáng specular lướt chéo qua nút khi hover (`transform: translate3d + skewX`)
 *   cùng phản hồi nhấn xúc giác (`scale3d(0.978)`).
 * - Tự động chọn thẻ `<a>` nếu có `href` (khi không truyền `as`) hoặc `<button type="button">`.
 * - Bảo toàn 100% màu sắc tuỳ chỉnh từ RightInspector của WebBuilder (`backgroundColor`, `color`, `borderColor`).
 */
export const ShineButton = forwardRef(function ShineButton(
  {
    as,
    href,
    type,
    shineColor = 'rgba(255, 255, 255, 0.36)',
    periodic = false,
    className = '',
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  const { isEditMode, canHover } = useBuilderMotionMode();
  const Tag = as || (href !== undefined ? 'a' : 'button');
  const resolvedType = Tag === 'button' ? type || 'button' : type;
  const nowrapClass =
    /whitespace-(?:normal|pre|nowrap|break-spaces)/.test(className) ? '' : 'whitespace-nowrap';

  if (!canHover) {
    return createElement(
      Tag,
      {
        ref: forwardedRef,
        href,
        type: resolvedType,
        className: `${nowrapClass} ${className}`.trim() || undefined,
        style,
        ...rest,
      },
      children
    );
  }

  const periodicClass = periodic && !isEditMode ? 'agy-shine-btn--periodic' : '';
  const mergedStyle = {
    ...style,
    '--shine-color': shineColor,
  };

  return createElement(
    Tag,
    {
      ref: forwardedRef,
      href,
      type: resolvedType,
      className: `group agy-shine-btn ${periodicClass} ${nowrapClass} ${className}`.trim(),
      style: mergedStyle,
      ...rest,
    },
    children
  );
});
