import React, { forwardRef } from 'react';
import { normalizeTimeSeconds, useInViewOnce } from './useInViewOnce.js';
import './motion.css';

const VALID_MASKS = new Set(['up', 'down', 'left', 'right', 'center']);

function resolveMaskDirection(direction, mask) {
  const raw = String(mask || direction || 'up').toLowerCase().trim();
  if (raw === 'iris' || raw === 'scale' || raw === 'inset') return 'center';
  return VALID_MASKS.has(raw) ? raw : 'up';
}

/**
 * ImageMaskReveal:
 * - Mở khung ảnh nghệ thuật bằng `clip-path` kết hợp `scale3d(1.12 -> 1)` hạ cánh êm trên GPU.
 * - Hỗ trợ cả 2 chế độ sử dụng linh hoạt:
 *   1) Truyền trực tiếp `src`, `alt`, `imgClassName`: `<ImageMaskReveal src={url} alt="..." className="h-80 rounded-2xl" />`
 *   2) Bọc nội dung ảnh/media tuỳ chỉnh: `<ImageMaskReveal className="rounded-2xl"><img ... />{overlay}</ImageMaskReveal>`
 * - Khi ở Chế độ Thiết kế Builder Studio hoặc `prefers-reduced-motion: reduce`, hiển thị ảnh tĩnh tức thì.
 */
export const ImageMaskReveal = forwardRef(function ImageMaskReveal(
  {
    src,
    alt = '',
    direction = 'up',
    mask,
    delay = 0,
    duration = 0.95,
    fromScale = 1.12,
    hoverZoom = true,
    threshold = 0.12,
    once = true,
    loading = 'lazy',
    className = '',
    innerClassName = '',
    imgClassName = 'h-full w-full object-cover',
    style,
    imgStyle,
    children,
    ...rest
  },
  forwardedRef
) {
  const { ref, isInView, isEditMode, shouldAnimate, reduceMotion } = useInViewOnce({
    threshold,
    once,
    externalRef: forwardedRef,
  });

  const zoomClass = hoverZoom && !reduceMotion ? 'agy-img-mask--zoom' : '';

  const content = children || (
    src ? (
      <img
        src={src}
        alt={alt}
        loading={loading}
        style={imgStyle}
        className={`agy-img-mask__media ${imgClassName}`.trim()}
      />
    ) : null
  );

  if (!shouldAnimate) {
    return (
      <div
        ref={ref}
        style={style}
        data-motion-edit={isEditMode ? 'true' : undefined}
        className={`relative overflow-hidden ${zoomClass} ${className}`.trim()}
        {...rest}
      >
        <div className={`h-full w-full ${innerClassName}`.trim()}>{content}</div>
      </div>
    );
  }

  const resolvedMask = resolveMaskDirection(direction, mask);
  const delaySec = normalizeTimeSeconds(delay, 0);
  const durationSec = normalizeTimeSeconds(duration, 0.95);

  const mergedStyle = {
    ...style,
    '--im-delay': `${delaySec}s`,
    '--im-duration': `${durationSec}s`,
    '--im-from-scale': fromScale,
  };

  return (
    <div
      ref={ref}
      style={mergedStyle}
      data-mask={resolvedMask}
      data-inview={isInView ? 'true' : 'false'}
      className={`agy-img-mask ${zoomClass} ${className}`.trim()}
      {...rest}
    >
      <div className={`agy-img-mask__inner ${innerClassName}`.trim()}>{content}</div>
    </div>
  );
});

export default ImageMaskReveal;
