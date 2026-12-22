import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, Check, Clock, Sparkles, Users, X } from 'lucide-react';
import { useBlockEdit } from '../../../renderer/BlockEditContext.jsx';
import { handleAnchorClick, resolveBlockColors } from '../../../shared/blockTheme.js';
import './bannersMotion.css';

/**
 * Kết hợp đồng thời:
 * 1) Scroll Parallax 60fps (--scroll-y, --scroll-p) theo chiều cuộn của cả trang thật (window)
 *    lẫn vùng cuộn Canvas trong WebBuilder ([data-canvas-scroll]).
 * 2) Mouse 3D Depth Parallax (--mx, --my) trên Desktop.
 * Không gây bất kỳ React re-render nào khi cuộn hoặc di chuột.
 */
export function useBannerMotionStage() {
  const sectionRef = useRef(null);
  const { isEditMode } = useBlockEdit();
  const [motionKey, setMotionKey] = useState(0);
  const prevEditRef = useRef(isEditMode);

  // Khi chuyển từ Chế độ Thiết kế sang Xem trước (Preview) trong WebBuilder, kích hoạt lại chuỗi hiệu ứng Reveal
  useEffect(() => {
    if (prevEditRef.current && !isEditMode) {
      setMotionKey((k) => k + 1);
    }
    prevEditRef.current = isEditMode;
  }, [isEditMode]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return undefined;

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
    let rafId = 0;

    const updateScrollVars = () => {
      rafId = 0;
      const node = sectionRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const vh = win.innerHeight || doc.documentElement.clientHeight || 860;
      let viewTop = 0;
      let viewHeight = vh;

      if (scrollRoot) {
        const rootRect = scrollRoot.getBoundingClientRect();
        viewTop = rootRect.top;
        viewHeight = rootRect.height || 800;

        // Full-screen chiều cao trong Studio Canvas cho chế độ Desktop (>= 900px), tự gỡ ngay khi chuyển sang Mobile/Tablet
        const bannerW = node.clientWidth || rect.width || 1280;
        if (bannerW >= 900) {
          const pageCard = scrollRoot.querySelector('[data-bp-lock], .overflow-x-clip-safe') || scrollRoot;
          const pageRect = pageCard.getBoundingClientRect();
          const scaleFactor = pageCard.offsetWidth ? pageRect.width / pageCard.offsetWidth : 1;
          const rawOffsetTop = (rect.top - pageRect.top) / (scaleFactor || 1);
          const headerOffset = rawOffsetTop >= 0 && rawOffsetTop < 220 ? rawOffsetTop : 0;
          const rawStudioH = Math.round((scrollRoot.clientHeight || 780) / (scaleFactor || 1) - headerOffset);
          const studioFullH = Math.min(820, Math.max(580, rawStudioH));
          node.style.setProperty('--banner-full-h', `${studioFullH}px`);
        } else {
          node.style.removeProperty('--banner-full-h');
        }
      } else {
        const bannerW = node.clientWidth || rect.width || 1280;
        if (bannerW >= 900) {
          const docTop = Math.max(0, rect.top + win.scrollY);
          const rawFullH = docTop < vh * 0.45 ? Math.round(vh - docTop) : vh;
          const targetFullH = Math.min(840, Math.max(560, rawFullH));
          node.style.setProperty('--banner-full-h', `${targetFullH}px`);
        } else {
          node.style.removeProperty('--banner-full-h');
        }
      }

      const relTop = rect.top - viewTop;
      const progress = Math.max(-1, Math.min(1.5, -relTop / Math.max(rect.height, viewHeight, 1)));
      const shiftPx = progress * 68;

      node.style.setProperty('--scroll-p', progress.toFixed(4));
      node.style.setProperty('--scroll-y', `${shiftPx.toFixed(2)}px`);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = win.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    const targetScroller = scrollRoot || win;
    targetScroller.addEventListener('scroll', onScroll, { passive: true });
    win.addEventListener('resize', onScroll, { passive: true });

    const RO = win.ResizeObserver || ResizeObserver;
    let resizeObs = null;
    if (typeof RO !== 'undefined') {
      resizeObs = new RO(onScroll);
      resizeObs.observe(el);
      if (scrollRoot) resizeObs.observe(scrollRoot);
    }

    return () => {
      targetScroller.removeEventListener('scroll', onScroll);
      win.removeEventListener('resize', onScroll);
      if (resizeObs) resizeObs.disconnect();
      if (rafId) win.cancelAnimationFrame(rafId);
    };
  }, [isEditMode]);

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    e.currentTarget.style.setProperty('--mx', nx.toFixed(3));
    e.currentTarget.style.setProperty('--my', ny.toFixed(3));
  }, []);

  const handleMouseLeave = useCallback((e) => {
    e.currentTarget.style.setProperty('--mx', '0');
    e.currentTarget.style.setProperty('--my', '0');
  }, []);

  const replayMotion = useCallback(() => {
    setMotionKey((k) => k + 1);
  }, []);

  return {
    sectionRef,
    motionKey,
    replayMotion,
    handleMouseMove,
    handleMouseLeave,
  };
}

/** Giữ alias tương thích ngược */
export function useBannerMouseParallax() {
  const { handleMouseMove, handleMouseLeave } = useBannerMotionStage();
  return { handleMouseMove, handleMouseLeave };
}

/**
 * Chuẩn hóa bảng màu của từng Banner kết hợp hệ thống màu 2 cấp của WebBuilder (RightInspector)
 */
export function resolveBannerPalette(props = {}, defaults = {}) {
  const theme = resolveBlockColors(props, defaults);
  return {
    bgCol: theme.backgroundColor || defaults.backgroundColor,
    txtCol: theme.textColor || defaults.textColor,
    accCol: theme.accentColor || defaults.accentColor,
    titleCol: props.titleColor ? theme.titleColor : theme.textColor || defaults.textColor,
    subtitleCol: props.subtitleColor ? theme.subtitleColor : null,
    primaryBtnBg: props.buttonBgColor || null,
    primaryBtnText: props.buttonTextColor || null,
    secondaryBtnBg: props.secondaryButtonBgColor || null,
    secondaryBtnText: props.secondaryButtonTextColor || null,
  };
}

export function isBookingActionLabel(label = '') {
  const lower = String(label || '').toLowerCase();
  return (
    lower.includes('book') ||
    lower.includes('reserve') ||
    lower.includes('reservation') ||
    lower.includes('prenota') ||
    lower.includes('order') ||
    lower.includes('đặt bàn') ||
    lower.includes('giữ bàn') ||
    lower.includes('đặt ghế') ||
    lower.includes('giữ ghế') ||
    lower.includes('giữ chỗ') ||
    lower.includes('giữ sofa')
  );
}

/**
 * Quản lý tương tác CTA (View Menu / Book a Table) đồng bộ hoàn toàn với WebBuilder:
 *  - Ở Chế độ Thiết kế (isEditMode = true): không bật modal đè lên vùng chọn khối; nếu chọn 'anchor' sẽ cuộn/chọn khối đích trong Canvas.
 *  - Ở Chế độ Xem trước / Live:
 *      + `ctaBehavior === 'anchor'`: cuộn mượt tới `#booking` hoặc `#menu` trên trang.
 *      + `ctaBehavior === 'modal'` (mặc định): mở hộp thoại Signature Menu / Table Reservation sang trọng.
 */
export function useBannerAction({
  brandName,
  categoryLabel,
  accentColor,
  menuPreview = [],
  ctaBehavior = 'modal',
  primaryCtaHref = '#booking',
  secondaryCtaHref = '#menu',
}) {
  const { isEditMode } = useBlockEdit();
  const [modalState, setModalState] = useState(null);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const triggerAction = useCallback(
    (actionLabel = '', explicitType = null, event = null) => {
      const isBook = explicitType ? explicitType === 'book' : isBookingActionLabel(actionLabel);
      const targetHref = isBook ? primaryCtaHref || '#booking' : secondaryCtaHref || '#menu';

      if (ctaBehavior === 'anchor') {
        if (event) {
          const handled = handleAnchorClick(event, targetHref);
          if (handled) return;
        } else if (typeof document !== 'undefined' && targetHref.startsWith('#')) {
          const el = document.getElementById(targetHref.slice(1));
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
      }

      if (isEditMode) return;
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      setBookingSubmitted(false);
      setModalState({
        type: isBook ? 'book' : 'menu',
        actionLabel,
      });
    },
    [ctaBehavior, isEditMode, primaryCtaHref, secondaryCtaHref]
  );

  const modalElement =
    modalState && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md studio-panel-in"
            onClick={() => setModalState(null)}
          >
            <div
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#12141A] text-slate-100 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                    <Sparkles className="h-3 w-3" style={{ color: accentColor }} />
                    <span>{categoryLabel}</span>
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-white">
                    {brandName} — {modalState.type === 'book' ? 'Table Reservation' : 'Signature Menu'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalState(null)}
                  className="cursor-pointer rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                {modalState.type === 'menu' ? (
                  <div className="space-y-4">
                    {(Array.isArray(menuPreview) ? menuPreview : []).map((item, idx) => (
                      <div
                        key={`${item?.name || 'item'}-${idx}`}
                        className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-medium text-white">{item?.name}</p>
                          {item?.desc && <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.desc}</p>}
                        </div>
                        <span className="font-space shrink-0 text-sm font-semibold" style={{ color: accentColor }}>
                          {item?.price}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between gap-3 pt-3">
                      <span className="text-[11px] text-slate-500">Seasonal tasting & à la carte highlights</span>
                      <button
                        type="button"
                        onClick={() => setModalState({ ...modalState, type: 'book' })}
                        className="cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
                        style={{ backgroundColor: accentColor }}
                      >
                        Book a Table →
                      </button>
                    </div>
                  </div>
                ) : bookingSubmitted ? (
                  <div className="space-y-3 py-8 text-center">
                    <div
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-slate-950"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Check className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-white">Reservation Request Confirmed</h4>
                    <p className="mx-auto max-w-xs text-xs leading-relaxed text-slate-400">
                      Our concierge at {brandName} has reserved your table preference. We look forward to hosting you.
                    </p>
                    <button
                      type="button"
                      onClick={() => setModalState(null)}
                      className="mt-2 cursor-pointer rounded-lg bg-white/10 px-5 py-2 text-xs font-medium text-white hover:bg-white/20"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form
                    className="space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setBookingSubmitted(true);
                    }}
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 flex items-center gap-1 text-[11px] text-slate-400">
                          <Calendar className="h-3 w-3" /> Date
                        </label>
                        <input
                          type="date"
                          required
                          defaultValue="2026-12-24"
                          className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 flex items-center gap-1 text-[11px] text-slate-400">
                          <Clock className="h-3 w-3" /> Seating
                        </label>
                        <select className="w-full rounded-lg border border-white/15 bg-[#1C1F28] px-3 py-2 text-xs text-white focus:outline-none">
                          <option>18:30</option>
                          <option>19:30</option>
                          <option>20:30</option>
                          <option>21:15</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 flex items-center gap-1 text-[11px] text-slate-400">
                          <Users className="h-3 w-3" /> Party Size
                        </label>
                        <select className="w-full rounded-lg border border-white/15 bg-[#1C1F28] px-3 py-2 text-xs text-white focus:outline-none">
                          <option>2 Guests</option>
                          <option>4 Guests</option>
                          <option>6 Guests</option>
                          <option>Chef&apos;s Table (8)</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-slate-400">Guest Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Full name"
                          className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-slate-400">Phone / Email</label>
                        <input
                          type="text"
                          required
                          placeholder="+84 / guest@email.com"
                          className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setModalState({ ...modalState, type: 'menu' })}
                        className="cursor-pointer text-xs text-slate-400 underline-offset-4 hover:text-white hover:underline"
                      >
                        ← View Signature Menu
                      </button>
                      <button
                        type="submit"
                        className="cursor-pointer rounded-lg px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 transition-opacity hover:opacity-90"
                        style={{ backgroundColor: accentColor }}
                      >
                        Confirm Table
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return { triggerAction, modalElement };
}

export const MENU_PREVIEW_SUB_FIELDS = [
  { key: 'name', label: 'Tên món đặc trưng', type: 'text' },
  { key: 'price', label: 'Giá', type: 'text' },
  { key: 'desc', label: 'Mô tả ngắn', type: 'textarea' },
];

export function createMenuPreviewSchemaField(defaultItems) {
  return {
    key: 'menuPreview',
    label: 'Thực đơn nhanh (Hộp thoại View Menu)',
    type: 'cardList',
    itemLabel: 'Món',
    addLabel: 'Thêm món',
    titleKey: 'name',
    subtitleKey: 'price',
    defaultItems,
    defaultItem: { name: 'Chef Signature Dish', price: '$32', desc: 'Crafted daily from peak-season ingredients.' },
    fields: MENU_PREVIEW_SUB_FIELDS,
  };
}

export const BANNER_SPLIT_POSITION_FIELD = {
  key: 'contentPosition',
  label: 'Bố cục Chữ & Hình (Đổi Trái / Phải)',
  type: 'select',
  options: [
    { value: 'left', label: 'Chữ Trái · Hình Phải' },
    { value: 'right', label: 'Hình Trái · Chữ Phải' },
  ],
};

export const BANNER_TRIPTYCH_POSITION_FIELD = {
  key: 'contentPosition',
  label: 'Bố cục Chữ & Hình (Trái / Giữa / Phải)',
  type: 'select',
  options: [
    { value: 'center', label: 'Chữ Giữa · 2 Hình' },
    { value: 'left', label: 'Chữ Trái · Hình Phải' },
    { value: 'right', label: 'Hình Trái · Chữ Phải' },
  ],
};

export const COMMON_BANNER_ACTION_SCHEMA = [
  {
    key: 'ctaBehavior',
    label: 'Hành vi khi bấm nút CTA (View Menu / Book a Table)',
    type: 'select',
    options: [
      { label: 'Cuộn tới khối #menu / #booking (hoặc mở hộp thoại nếu độc lập)', value: 'anchor' },
      { label: 'Luôn mở hộp thoại Thực đơn / Đặt bàn nhanh', value: 'modal' },
    ],
  },
  { key: 'primaryCtaHref', label: 'Liên kết nút Đặt bàn (Book a Table)', type: 'text', placeholder: '#booking' },
  { key: 'secondaryCtaHref', label: 'Liên kết nút Thực đơn (View Menu)', type: 'text', placeholder: '#menu' },
  { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
  { key: 'titleColor', label: 'Màu tiêu đề chính (Ghi đè)', type: 'color', group: 'header' },
  { key: 'subtitleColor', label: 'Màu mô tả ngắn (Ghi đè)', type: 'color', group: 'header' },
  { key: 'buttonBgColor', label: 'Nền nút CTA chính (Ghi đè)', type: 'color', group: 'featuredButton' },
  { key: 'buttonTextColor', label: 'Chữ nút CTA chính (Ghi đè)', type: 'color', group: 'featuredButton' },
  { key: 'secondaryButtonBgColor', label: 'Nền nút CTA phụ (Ghi đè)', type: 'color', group: 'featuredButton' },
  { key: 'secondaryButtonTextColor', label: 'Chữ nút CTA phụ (Ghi đè)', type: 'color', group: 'featuredButton' },
];
