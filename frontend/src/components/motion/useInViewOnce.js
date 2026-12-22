import { useEffect, useRef, useState } from 'react';
import { useBlockEdit } from '../../renderer/BlockEditContext.jsx';

/**
 * Chuẩn hóa tham số thời gian (delay / duration):
 * - Giá trị >= 10 được hiểu là mili-giây (VD: 150 -> 0.15s, 700 -> 0.7s)
 * - Giá trị < 10 được hiểu là giây (VD: 0.15 -> 0.15s, 0.8 -> 0.8s)
 */
export function normalizeTimeSeconds(value, fallbackSeconds = 0) {
  if (value === undefined || value === null || Number.isNaN(Number(value))) {
    return fallbackSeconds;
  }
  const num = Math.max(0, Number(value));
  return num >= 10 ? num / 1000 : num;
}

/**
 * Theo dõi media query `@media (prefers-reduced-motion: reduce)` theo thời gian thực.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReduced(Boolean(event.matches));
    setReduced(Boolean(mq.matches));

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return reduced;
}

/**
 * Trạng thái an toàn chuyển động trong Builder Studio & Live Website:
 * - Khi `isEditMode === true` (đang thiết kế / kéo-thả `@dnd-kit` trên Canvas):
 *   tắt toàn bộ hiệu ứng ẩn ban đầu (`shouldAnimate = false`), hiển thị ngay 100%.
 * - Khi `prefers-reduced-motion: reduce`: tắt toàn bộ chuyển động.
 */
export function useBuilderMotionMode() {
  const blockEdit = useBlockEdit();
  const isEditMode = Boolean(blockEdit?.isEditMode);
  const reduceMotion = usePrefersReducedMotion();

  return {
    isEditMode,
    reduceMotion,
    shouldAnimate: !isEditMode && !reduceMotion,
    canHover: !reduceMotion,
  };
}

/**
 * Tìm vùng cuộn gần nhất (Canvas `#builder-canvas-scroll`, modal Xem trước Kho Mẫu, hoặc `window`).
 */
function findNearestScrollRoot(el) {
  if (!el || typeof window === 'undefined') return null;
  const canvasScroller = el.closest('[data-canvas-scroll]');
  if (canvasScroller) return canvasScroller;

  let parent = el.parentElement;
  while (parent && parent !== document.body && parent !== document.documentElement) {
    const style = window.getComputedStyle(parent);
    const overflowY = style?.overflowY;
    if ((overflowY === 'auto' || overflowY === 'scroll') && parent.scrollHeight > parent.clientHeight + 8) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
}

/**
 * Kiểm tra hình học trực tiếp qua `getBoundingClientRect()` (hoạt động chính xác
 * ngay cả khi khung Canvas đang phóng thu `transform: scale(zoom / 100)`).
 */
function isElementVisibleInScroller(el, scroller, marginRatio = 0.04) {
  if (!el || typeof window === 'undefined') return true;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return false;

  let viewTop = 0;
  let viewBottom = window.innerHeight || document.documentElement.clientHeight || 800;

  if (scroller && scroller.getBoundingClientRect) {
    const rootRect = scroller.getBoundingClientRect();
    viewTop = rootRect.top;
    viewBottom = rootRect.bottom;
  }

  const viewHeight = Math.max(viewBottom - viewTop, 1);
  const triggerLine = viewBottom - Math.min(48, viewHeight * marginRatio);
  return rect.top <= triggerLine && rect.bottom >= viewTop - 32;
}

/**
 * useInViewOnce:
 * - Kích hoạt hiệu ứng đúng 1 lần khi phần tử đi vào vùng nhìn (hoặc kích hoạt lặp nếu `once = false`).
 * - 4 lớp bảo vệ chống kẹt `opacity: 0`:
 *   1) `isEditMode` trong Builder Studio hoặc `prefers-reduced-motion` -> hiển thị tức thì ngay từ render đầu tiên.
 *   2) Kiểm tra hình học `getBoundingClientRect()` đồng bộ trên mount (hỗ trợ cả Canvas `transform: scale(...)`).
 *   3) Kết hợp `IntersectionObserver` + passive scroll/resize check bằng `requestAnimationFrame`.
 *   4) Fallback timeout an toàn khi nằm trong Studio Canvas / Modal hoặc trình duyệt thiếu IO.
 *
 * Hỗ trợ cả 2 kiểu destructuring:
 *   const { ref, isInView, shouldAnimate } = useInViewOnce(options);
 *   const [ref, isInView] = useInViewOnce(options);
 */
export function useInViewOnce({
  threshold = 0.12,
  rootMargin = '0px 0px -36px 0px',
  once = true,
  immediate = false,
  disabled = false,
  fallbackMs,
  externalRef = null,
} = {}) {
  const internalRef = useRef(null);
  const ref = externalRef || internalRef;
  const { isEditMode, reduceMotion, shouldAnimate } = useBuilderMotionMode();
  const bypass = disabled || immediate || !shouldAnimate;

  const [inView, setInView] = useState(() => Boolean(bypass));

  // Khi chuyển sang chế độ Thiết kế hoặc bật Reduced Motion -> mở khóa hiển thị ngay lập tức
  useEffect(() => {
    if (bypass) {
      setInView(true);
    }
  }, [bypass]);

  useEffect(() => {
    if (bypass) return undefined;
    if (once && inView) return undefined;

    if (typeof window === 'undefined') {
      setInView(true);
      return undefined;
    }

    const el = ref.current;
    if (!el) {
      const safetyTimer = window.setTimeout(() => setInView(true), 600);
      return () => window.clearTimeout(safetyTimer);
    }

    // Nếu phần tử nằm trong khu vực đánh dấu chỉnh sửa trực tiếp -> hiển thị ngay
    if (el.closest('[data-motion-edit="true"]')) {
      setInView(true);
      return undefined;
    }

    const scroller = findNearestScrollRoot(el);
    const inStudioContainer = Boolean(scroller);

    // Kiểm tra ngay lập tức ở thời điểm mount để khối đầu trang không chờ frame IO
    if (isElementVisibleInScroller(el, scroller)) {
      setInView(true);
      if (once) return undefined;
    }

    let rafId = 0;
    let observer = null;
    let fallbackTimer = 0;

    const revealNow = () => {
      setInView(true);
      if (once) {
        if (observer) {
          observer.disconnect();
          observer = null;
        }
        if (fallbackTimer) {
          window.clearTimeout(fallbackTimer);
          fallbackTimer = 0;
        }
      }
    };

    const checkVisibility = () => {
      rafId = 0;
      if (!ref.current) return;
      const visible = isElementVisibleInScroller(ref.current, scroller);
      if (visible) {
        revealNow();
      } else if (!once) {
        setInView(false);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkVisibility);
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      try {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting || entry.intersectionRatio > 0) {
                revealNow();
                break;
              } else if (!once) {
                setInView(false);
              }
            }
          },
          {
            root: scroller || null,
            rootMargin,
            threshold: Math.min(Math.max(Number(threshold) || 0.1, 0), 0.65),
          }
        );
        observer.observe(el);
      } catch {
        // Fallback sang kiểm tra tọa độ rAF nếu root không hợp lệ
      }
    } else {
      revealNow();
      return undefined;
    }

    const scrollTarget = scroller || window;
    scrollTarget.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    // Fallback timeout tuyệt đối an toàn khi preview bên trong Builder Canvas / Modal thu phóng
    const effectiveFallbackMs =
      typeof fallbackMs === 'number'
        ? fallbackMs
        : inStudioContainer
          ? 1600
          : 0;

    if (effectiveFallbackMs > 0) {
      fallbackTimer = window.setTimeout(() => {
        revealNow();
      }, effectiveFallbackMs);
    }

    return () => {
      if (observer) observer.disconnect();
      scrollTarget.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, [bypass, once, inView, threshold, rootMargin, fallbackMs, ref]);

  const finalInView = bypass ? true : inView;

  const result = {
    ref,
    isInView: finalInView,
    inView: finalInView,
    isEditMode,
    reduceMotion,
    shouldAnimate,
  };

  result[Symbol.iterator] = function* iterateInViewTuple() {
    yield ref;
    yield finalInView;
  };

  return result;
}

export default useInViewOnce;
