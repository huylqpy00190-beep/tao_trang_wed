import React, { createElement, forwardRef } from 'react';
import { normalizeTimeSeconds, useInViewOnce } from './useInViewOnce.js';
import './motion.css';

const VALID_DIRECTIONS = new Set(['up', 'down', 'left', 'right', 'scale', 'clip', 'fade']);

function resolveDirection(direction, variant) {
  const raw = String(direction || variant || 'up').toLowerCase().trim();
  if (raw === 'from-left') return 'left';
  if (raw === 'from-right') return 'right';
  if (raw === 'zoom' || raw === 'pop') return 'scale';
  if (raw === 'mask' || raw === 'clip-up') return 'clip';
  return VALID_DIRECTIONS.has(raw) ? raw : 'up';
}

/**
 * ScrollReveal:
 * - Hiệu ứng xuất hiện mượt trên GPU (`transform`, `opacity`, `clip-path`).
 * - Hỗ trợ đầy đủ các hướng: `up`, `down`, `left`, `right`, `scale`, `clip`, `fade`.
 * - Hỗ trợ `delay`, `duration` (tự nhận biết giây `0.2` hoặc mili-giây `200`), `distance`.
 * - Ở Chế độ Thiết kế Builder Studio (`isEditMode = true`) hoặc `prefers-reduced-motion`:
 *   render phần tử tĩnh sạch 100%, không tạo `opacity: 0` và không ghi đè `transform` của `@dnd-kit`.
 */
export const ScrollReveal = forwardRef(function ScrollReveal(
  {
    as = 'div',
    direction = 'up',
    variant,
    delay = 0,
    duration = 0.72,
    distance = 28,
    threshold = 0.12,
    rootMargin = '0px 0px -36px 0px',
    once = true,
    immediate = false,
    fallbackMs,
    className = '',
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  const { ref, isInView, isEditMode, shouldAnimate } = useInViewOnce({
    threshold,
    rootMargin,
    once,
    immediate,
    fallbackMs,
    externalRef: forwardedRef,
  });

  if (!shouldAnimate) {
    return createElement(
      as,
      {
        ref,
        className: className || undefined,
        style,
        'data-motion-edit': isEditMode ? 'true' : undefined,
        ...rest,
      },
      children
    );
  }

  const dir = resolveDirection(direction, variant);
  const delaySec = normalizeTimeSeconds(delay, 0);
  const durationSec = normalizeTimeSeconds(duration, 0.72);
  const distPx = typeof distance === 'number' ? `${distance}px` : distance || '28px';

  const mergedStyle = {
    ...style,
    '--sr-delay': `${delaySec}s`,
    '--sr-duration': `${durationSec}s`,
    '--sr-distance': distPx,
  };

  return createElement(
    as,
    {
      ref,
      className: `agy-reveal ${className}`.trim(),
      style: mergedStyle,
      'data-dir': dir,
      'data-inview': isInView ? 'true' : 'false',
      ...rest,
    },
    children
  );
});

export default ScrollReveal;
