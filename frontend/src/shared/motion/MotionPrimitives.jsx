/**
 * MotionPrimitives — hệ thống chuyển động lấy cảm hứng từ Kusinera (Framer Motion).
 *
 * Đặc trưng chuyển động:
 *  - Spring vật lý mượt, không nảy thừa (SPRING_KUSINERA: tốc độ đầu nhanh, hạ cánh êm).
 *  - Scroll-linked transforms chạy thuần qua MotionValue + rAF (0 React re-render khi cuộn),
 *    tương thích cả cuộn trang thật (window) lẫn khung Xem trước trong Builder (#builder-canvas-scroll).
 *  - Chế độ Thiết kế (BlockEditContext.isEditMode = true) & prefers-reduced-motion:
 *    KHÔNG ẩn phần tử (không opacity: 0), không dịch chuyển làm lệch khung chọn / kéo-thả.
 *  - Chỉ animate transform & opacity để đạt 60fps trên GPU.
 */
import React, { createElement, forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useBlockEdit } from '../../renderer/BlockEditContext.jsx';

export const EASE_PREMIUM = [0.22, 1, 0.36, 1];
export const EASE_KUSINERA = [0.16, 1, 0.3, 1];

export const SPRING_KUSINERA = {
  type: 'spring',
  stiffness: 165,
  damping: 26,
  mass: 0.9,
};

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 340,
  damping: 30,
  mass: 0.8,
};

/** Trạng thái chuyển động hiện tại của khối */
export function useMotionMode() {
  const { isEditMode } = useBlockEdit();
  const reduceMotion = Boolean(useReducedMotion());
  return {
    isEditMode: Boolean(isEditMode),
    reduceMotion,
    // Reveal / Scroll-linked chỉ chạy ở Preview / Live Site
    canReveal: !isEditMode && !reduceMotion,
    // Micro-interaction (hover / tap) không ẩn phần tử nên an toàn cả ở Editor
    canInteract: !reduceMotion,
  };
}

const motionCache = {};
function getMotionTag(as) {
  if (typeof as !== 'string') return motion.create ? motion.create(as) : motion(as);
  if (!motionCache[as]) motionCache[as] = motion[as];
  return motionCache[as];
}

function buildTrigger({ trigger, show, once, amount }) {
  if (typeof show === 'boolean') return { animate: show ? 'show' : 'hidden' };
  if (trigger === 'mount') return { animate: 'show' };
  return { whileInView: 'show', viewport: { once, amount } };
}

function buildTransition({ spring = true, duration, delay = 0 }) {
  if (spring && duration === undefined) {
    return delay ? { ...SPRING_KUSINERA, delay } : SPRING_KUSINERA;
  }
  return { duration: duration ?? 0.85, delay, ease: EASE_KUSINERA };
}

/** Khối xuất hiện mượt với vật lý spring kiểu Kusinera */
export const Reveal = forwardRef(function Reveal(
  {
    as = 'div',
    y = 24,
    scale = 1,
    rotate = 0,
    delay = 0,
    duration,
    spring = true,
    amount = 0.15,
    once = true,
    trigger = 'view',
    show,
    children,
    ...rest
  },
  ref
) {
  const { canReveal } = useMotionMode();
  if (!canReveal) return createElement(as, { ref, ...rest }, children);
  const M = getMotionTag(as);
  const hidden = { opacity: 0, y };
  const visible = {
    opacity: 1,
    y: 0,
    transition: buildTransition({ spring, duration, delay }),
  };
  if (scale !== 1) {
    hidden.scale = scale;
    visible.scale = 1;
  }
  if (rotate !== 0) {
    hidden.rotate = rotate;
    visible.rotate = 0;
  }
  return (
    <M
      ref={ref}
      initial="hidden"
      {...buildTrigger({ trigger, show, once, amount })}
      variants={{ hidden, show: visible }}
      {...rest}
    >
      {children}
    </M>
  );
});

/** Container điều phối stagger cho các StaggerItem con */
export const Stagger = forwardRef(function Stagger(
  {
    as = 'div',
    stagger = 0.11,
    delayChildren = 0,
    amount = 0.14,
    once = true,
    trigger = 'view',
    show,
    exit,
    children,
    ...rest
  },
  ref
) {
  const { canReveal } = useMotionMode();
  if (!canReveal) return createElement(as, { ref, ...rest }, children);
  const M = getMotionTag(as);
  return (
    <M
      ref={ref}
      initial="hidden"
      {...buildTrigger({ trigger, show, once, amount })}
      exit={exit}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren } },
      }}
      {...rest}
    >
      {children}
    </M>
  );
});

/** Phần tử con trong Stagger (kế thừa variant hidden/show từ cha, hỗ trợ tilt/scale nhẹ) */
export const StaggerItem = forwardRef(function StaggerItem(
  { as = 'div', y = 24, scale = 1, rotate = 0, duration, spring = true, children, ...rest },
  ref
) {
  const { canReveal } = useMotionMode();
  if (!canReveal) return createElement(as, { ref, ...rest }, children);
  const M = getMotionTag(as);
  const hidden = { opacity: 0, y };
  const visible = {
    opacity: 1,
    y: 0,
    transition: buildTransition({ spring, duration }),
  };
  if (scale !== 1) {
    hidden.scale = scale;
    visible.scale = 1;
  }
  if (rotate !== 0) {
    hidden.rotate = rotate;
    visible.rotate = 0;
  }
  return (
    <M ref={ref} variants={{ hidden, show: visible }} {...rest}>
      {children}
    </M>
  );
});

/**
 * Cặp mũi tên đổi chỗ kiểu Kusinera:
 * Khi hover vào nút (.group), mũi tên chính trượt ra phải đồng thời mũi tên thứ hai trượt từ trái vào.
 */
export function DualArrow({ icon: Icon = ArrowRight, className = 'h-4 w-4', diagonal = false }) {
  return (
    <span
      aria-hidden="true"
      className={`motion-dual-arrow ${diagonal ? 'motion-dual-arrow--diag' : ''} relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
    >
      <Icon className="motion-arrow-out h-full w-full shrink-0" />
      <Icon className="motion-arrow-in absolute inset-0 h-full w-full shrink-0" />
    </span>
  );
}

/**
 * Nút / link CTA kiểu Kusinera:
 *  - `sweep`: lớp ánh sáng trượt ngang từ trái sang phải (scaleX 0 -> 1) khi hover, giữ trọn màu tuỳ chỉnh của Builder.
 *  - Nhấn xuống êm (scale 0.97) với spring nhanh.
 */
export const Pressable = forwardRef(function Pressable(
  { as = 'a', hoverLift = true, sweep = true, className = '', children, ...rest },
  ref
) {
  const { canInteract } = useMotionMode();
  const sweepClasses = sweep ? 'motion-sweep relative overflow-hidden isolate' : '';
  const mergedClassName = `group ${sweepClasses} ${className}`.trim();
  if (!canInteract) return createElement(as, { ref, className: mergedClassName, ...rest }, children);
  const M = getMotionTag(as);
  return (
    <M
      ref={ref}
      className={mergedClassName}
      whileHover={hoverLift ? { y: -1.5 } : undefined}
      whileTap={{ scale: 0.975 }}
      transition={SPRING_SNAPPY}
      {...rest}
    >
      {children}
    </M>
  );
});

/**
 * Hook đo tiến độ cuộn (0 -> 1) của một phần tử trong viewport (window hoặc #builder-canvas-scroll).
 * Cập nhật trực tiếp vào MotionValue qua rAF để đạt 60fps không gây re-render.
 */
export function useElementScrollProgress(
  targetRef,
  { start = 1, end = 0, fromTop = false, enabled = true } = {}
) {
  const progress = useMotionValue(0);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      progress.set(0);
      return undefined;
    }
    const el = targetRef.current;
    if (!el) return undefined;

    const doc = el.ownerDocument || document;
    const win = doc.defaultView || window;
    const findScrollRoot = (node) => {
      const tagged = node.closest('[data-canvas-scroll]');
      if (tagged) return tagged;
      let p = node.parentElement;
      while (p && p !== doc.body && p !== doc.documentElement) {
        const oy = win.getComputedStyle(p).overflowY;
        if (oy === 'auto' || oy === 'scroll') return p;
        p = p.parentElement;
      }
      return null;
    };
    const scrollRoot = findScrollRoot(el);
    let frame = 0;

    const measure = () => {
      frame = 0;
      if (!targetRef.current) return;
      const rect = targetRef.current.getBoundingClientRect();
      let viewTop = 0;
      let viewHeight = win.innerHeight || 1;
      if (scrollRoot) {
        const rootRect = scrollRoot.getBoundingClientRect();
        viewTop = rootRect.top;
        viewHeight = rootRect.height || 1;
      }
      const relTop = rect.top - viewTop;

      let raw = 0;
      if (fromTop) {
        // Từ lúc đỉnh phần tử ở top viewport (0) tới khi cuộn hết chiều cao phần tử (1)
        const denom = Math.max(rect.height, 1);
        raw = -relTop / denom;
      } else {
        // Từ lúc đỉnh phần tử chạm `start * viewHeight` tới `end * viewHeight`
        const startPx = viewHeight * start;
        const endPx = viewHeight * end;
        const span = Math.max(startPx - endPx, 1);
        raw = (startPx - relTop) / span;
      }
      const clamped = raw < 0 ? 0 : raw > 1 ? 1 : raw;
      progress.set(clamped);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    measure();
    const targetScroller = scrollRoot || window;
    targetScroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      targetScroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetRef, start, end, fromTop, enabled, progress]);

  return progress;
}

/**
 * Ảnh nền Hero kiểu Kusinera:
 *  - Ảnh hiện ngay từ t=0 với scale(1.15) hạ cánh mượt về scale(1.0) trong ~3.6s (EASE_KUSINERA).
 *  - Lớp phủ tối (overlay) chuyển êm từ thoáng sang sâu để tôn chữ.
 *  - Parallax chiều sâu theo cuộn trang.
 */
export function KenBurnsBackground({ src, overlayClassName = '', className = '' }) {
  const { canReveal } = useMotionMode();
  const ref = useRef(null);
  const progress = useElementScrollProgress(ref, { fromTop: true, enabled: canReveal });
  const y = useTransform(progress, [0, 1], ['0%', '14%']);

  return (
    <>
      {src && (
        <div
          ref={ref}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        >
          {canReveal ? (
            <motion.div
              className="absolute inset-x-0 -top-[9%] -bottom-[9%] will-change-transform"
              style={{ y }}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 3.6, ease: EASE_KUSINERA }}
            >
              <div
                className="motion-kenburns absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url("${src}")` }}
              />
            </motion.div>
          ) : (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url("${src}")` }}
            />
          )}
        </div>
      )}
      {overlayClassName &&
        (canReveal ? (
          <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${overlayClassName}`}
            initial={{ opacity: 0.62 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.45, ease: EASE_KUSINERA }}
          />
        ) : (
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />
        ))}
    </>
  );
}

/** Khối nội dung trôi parallax nhẹ theo chiều cuộn (như Hero Zone của Kusinera) */
export function ScrollDrift({ offset = -32, className = '', children }) {
  const { canReveal } = useMotionMode();
  const ref = useRef(null);
  const progress = useElementScrollProgress(ref, { fromTop: true, enabled: canReveal });
  const y = useTransform(progress, [0, 1], [0, offset]);

  if (!canReveal) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} style={{ y }} className={`will-change-transform ${className}`.trim()}>
      {children}
    </motion.div>
  );
}

function ScrollWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.52, 1]);
  const y = useTransform(progress, range, [7, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className="mr-[0.28em] inline-block will-change-[transform,opacity] last:mr-0"
    >
      {word}
    </motion.span>
  );
}

/**
 * Hiệu ứng chữ sáng dần từng từ theo thao tác cuộn (lấy cảm hứng từ đoạn Intro 51 từ của Kusinera).
 * Chỉ dùng opacity + translateY trên GPU, giữ nguyên văn bản tĩnh ở chế độ Editor.
 */
export function ScrollWordReveal({ as = 'p', text = '', className = '', style }) {
  const { canReveal } = useMotionMode();
  const ref = useRef(null);
  const words = useMemo(() => String(text || '').trim().split(/\s+/).filter(Boolean), [text]);
  const progress = useElementScrollProgress(ref, {
    start: 0.88,
    end: 0.34,
    enabled: canReveal && words.length > 0,
  });

  if (!canReveal || words.length === 0) {
    return createElement(as, { ref, className, style }, text);
  }

  const total = words.length;
  return createElement(
    as,
    { ref, className, style, 'aria-label': text },
    words.map((word, idx) => {
      const start = (idx / total) * 0.78;
      const end = Math.min(start + 0.22, 1);
      return <ScrollWord key={`${idx}-${word}`} word={word} progress={progress} range={[start, end]} />;
    })
  );
}

/**
 * Khung ảnh settle mượt từ scale(1.08) -> scale(1.0) khi cuộn tới + parallax nội bộ nhẹ + zoom êm khi hover.
 * Lấy cảm hứng từ Gallery Grid & Dishes Photo của Kusinera.
 */
export function ImageSettleFrame({
  src,
  alt = '',
  parallax = 16,
  frameClassName = '',
  imgClassName = '',
  frameStyle,
}) {
  const { canReveal } = useMotionMode();
  const ref = useRef(null);
  const progress = useElementScrollProgress(ref, {
    start: 1,
    end: -0.2,
    enabled: canReveal && parallax !== 0,
  });
  const y = useTransform(progress, [0, 1], [-parallax, parallax]);

  if (!src) return null;

  if (!canReveal) {
    return (
      <div ref={ref} className={`motion-zoom-frame overflow-hidden ${frameClassName}`.trim()} style={frameStyle}>
        <img src={src} alt={alt} className={`motion-zoom-img ${imgClassName}`.trim()} />
      </div>
    );
  }

  return (
    <div ref={ref} className={`motion-zoom-frame overflow-hidden ${frameClassName}`.trim()} style={frameStyle}>
      <motion.div
        initial={{ scale: 1.09, opacity: 0.85 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.25, ease: EASE_KUSINERA }}
        style={parallax ? { y } : undefined}
        className="h-full w-full will-change-transform"
      >
        <img src={src} alt={alt} className={`motion-zoom-img ${imgClassName}`.trim()} />
      </motion.div>
    </div>
  );
}

/**
 * Theo dõi trạng thái cuộn & hướng cuộn cho thanh điều hướng (NavFloatingPill):
 *  - `scrolled`: đã rời khỏi đỉnh trang (> threshold) -> kích hoạt kính mờ backdrop-blur.
 *  - `hidden`: đang cuộn xuống sâu (> hideAfter) -> thu gọn thanh nav lên trên, cuộn ngược lên là hiện lại ngay.
 */
export function useNavScrollState({ threshold = 18, hideAfter = 280, enabled = true } = {}) {
  const [state, setState] = useState({ scrolled: false, hidden: false });

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setState({ scrolled: false, hidden: false });
      return undefined;
    }

    const canvasScroller = document.querySelector('[data-canvas-scroll]');
    const getScrollY = () => (canvasScroller ? canvasScroller.scrollTop : window.scrollY || 0);

    let lastY = getScrollY();
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = getScrollY();
      const delta = y - lastY;
      const nextScrolled = y > threshold;

      setState((prev) => {
        let nextHidden = prev.hidden;
        if (y <= hideAfter) {
          nextHidden = false;
        } else if (delta > 8) {
          nextHidden = true;
        } else if (delta < -6) {
          nextHidden = false;
        }
        if (prev.scrolled === nextScrolled && prev.hidden === nextHidden) return prev;
        return { scrolled: nextScrolled, hidden: nextHidden };
      });

      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    const scroller = canvasScroller || window;
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [threshold, hideAfter, enabled]);

  return state;
}

/** Giữ tương thích ngược nếu có component gọi useScrolled */
export function useScrolled(threshold = 16, enabled = true) {
  return useNavScrollState({ threshold, enabled }).scrolled;
}

/** Chuyển mã màu hex sang rgba với độ trong suốt (giữ nguyên nếu không phải hex) */
export function withAlpha(color, alpha = 1) {
  if (typeof color !== 'string') return color;
  const hex = color.trim().replace('#', '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return color;
  const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
