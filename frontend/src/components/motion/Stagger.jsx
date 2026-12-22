import React, {
  Children,
  cloneElement,
  createContext,
  createElement,
  forwardRef,
  isValidElement,
  useContext,
  useMemo,
  useRef,
} from 'react';
import { normalizeTimeSeconds, useInViewOnce } from './useInViewOnce.js';
import './motion.css';

const StaggerGroupContext = createContext(null);

const VALID_ITEM_DIRS = new Set(['up', 'down', 'left', 'right', 'scale', 'clip', 'fade']);

function normalizeItemDir(dir, fallback = 'up') {
  const raw = String(dir || fallback || 'up').toLowerCase().trim();
  return VALID_ITEM_DIRS.has(raw) ? raw : 'up';
}

/**
 * StaggerContainer:
 * - Điều phối hiệu ứng xuất hiện tuần tự cho danh sách thẻ (thực đơn, ưu điểm, bảng giá, thư viện ảnh, FAQ...).
 * - Gán chỉ số tuần tự ổn định cho các `StaggerItem` con (kể cả khi lồng nhau hoặc truyền `index` tường minh).
 * - Tuyệt đối an toàn với Builder Studio & `@dnd-kit`: khi đang ở Chế độ Thiết kế, toàn bộ thẻ con hiển thị tĩnh 100%,
 *   không cản trở thao tác Thêm/Xoá thẻ trực tiếp trên Canvas (`CanvasCardDeleteButton`, `CanvasAddCardBar`).
 */
export const StaggerContainer = forwardRef(function StaggerContainer(
  {
    as = 'div',
    stagger = 0.085,
    staggerDelay,
    delayChildren = 0,
    initialDelay,
    direction = 'up',
    duration = 0.68,
    distance = 24,
    maxDelay = 0.85,
    threshold = 0.1,
    rootMargin = '0px 0px -32px 0px',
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

  const counterRef = useRef(0);
  counterRef.current = 0;

  const staggerSec = normalizeTimeSeconds(staggerDelay ?? stagger, 0.085);
  const baseDelaySec = normalizeTimeSeconds(initialDelay ?? delayChildren, 0);
  const durationSec = normalizeTimeSeconds(duration, 0.68);
  const maxDelaySec = normalizeTimeSeconds(maxDelay, 0.85);
  const defaultDir = normalizeItemDir(direction, 'up');

  // Tự động đánh chỉ số `_staggerIdx` cho các phần tử con trực tiếp nếu chưa truyền `index`
  const indexedChildren = useMemo(() => {
    let idx = 0;
    return Children.map(children, (child) => {
      if (!isValidElement(child)) return child;
      if (child.type === StaggerItem && child.props.index === undefined) {
        const assigned = idx;
        idx += 1;
        return cloneElement(child, { _staggerIdx: assigned });
      }
      return child;
    });
  }, [children]);

  const contextValue = useMemo(
    () => ({
      isInView,
      isEditMode,
      shouldAnimate,
      staggerSec,
      baseDelaySec,
      durationSec,
      maxDelaySec,
      distance,
      defaultDir,
      claimIndex: () => {
        const current = counterRef.current;
        counterRef.current += 1;
        return current;
      },
    }),
    [
      isInView,
      isEditMode,
      shouldAnimate,
      staggerSec,
      baseDelaySec,
      durationSec,
      maxDelaySec,
      distance,
      defaultDir,
    ]
  );

  return (
    <StaggerGroupContext.Provider value={contextValue}>
      {createElement(
        as,
        {
          ref,
          className: className || undefined,
          style,
          'data-motion-edit': isEditMode ? 'true' : undefined,
          ...rest,
        },
        indexedChildren
      )}
    </StaggerGroupContext.Provider>
  );
});

/**
 * StaggerItem:
 * - Phần tử con xuất hiện theo nhịp tuần tự bên trong `StaggerContainer`.
 * - Nếu được đặt độc lập bên ngoài `StaggerContainer`, tự động fallback về `useInViewOnce`
 *   để KHÔNG BAO GIỜ bị kẹt ở trạng thái ẩn `opacity: 0`.
 */
export const StaggerItem = forwardRef(function StaggerItem(
  {
    as = 'div',
    index,
    _staggerIdx,
    direction,
    delay,
    duration,
    distance,
    className = '',
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  const group = useContext(StaggerGroupContext);
  const fallbackOrderRef = useRef(null);

  if (group && index === undefined && _staggerIdx === undefined && fallbackOrderRef.current === null) {
    fallbackOrderRef.current = group.claimIndex();
  }

  // Fallback tự quan sát nếu StaggerItem dùng độc lập ngoài StaggerContainer
  const standalone = useInViewOnce({
    disabled: Boolean(group),
    externalRef: group ? null : forwardedRef,
  });

  const shouldAnimate = group ? group.shouldAnimate : standalone.shouldAnimate;
  const isEditMode = group ? group.isEditMode : standalone.isEditMode;
  const isInView = group ? group.isInView : standalone.isInView;
  const targetRef = group ? forwardedRef : standalone.ref;

  if (!shouldAnimate) {
    return createElement(
      as,
      {
        ref: targetRef,
        className: className || undefined,
        style,
        'data-motion-edit': isEditMode ? 'true' : undefined,
        ...rest,
      },
      children
    );
  }

  const resolvedIndex =
    typeof index === 'number'
      ? index
      : typeof _staggerIdx === 'number'
        ? _staggerIdx
        : fallbackOrderRef.current ?? 0;

  const computedDelay =
    delay !== undefined
      ? normalizeTimeSeconds(delay, 0)
      : group
        ? group.baseDelaySec + Math.min(resolvedIndex * group.staggerSec, group.maxDelaySec)
        : 0;

  const resolvedDuration = normalizeTimeSeconds(duration ?? group?.durationSec, 0.68);
  const resolvedDir = normalizeItemDir(direction, group?.defaultDir || 'up');
  const rawDistance = distance ?? group?.distance ?? 24;
  const distPx = typeof rawDistance === 'number' ? `${rawDistance}px` : rawDistance;

  const mergedStyle = {
    ...style,
    '--sr-delay': `${computedDelay.toFixed(3)}s`,
    '--sr-duration': `${resolvedDuration}s`,
    '--sr-distance': distPx,
  };

  return createElement(
    as,
    {
      ref: targetRef,
      className: `agy-reveal ${className}`.trim(),
      style: mergedStyle,
      'data-dir': resolvedDir,
      'data-inview': isInView ? 'true' : 'false',
      ...rest,
    },
    children
  );
});

export default StaggerContainer;
