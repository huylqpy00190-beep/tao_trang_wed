import React, { useEffect, useRef, useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Globe, PlusCircle } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import NodeRenderer from '../../../../renderer/NodeRenderer.jsx';
import { getEffectiveSectionId } from '../../../../shared/blockTheme.js';
import { useTranslation } from '../../../../i18n/index.js';

const VIEWPORT_META = {
  desktop: { targetWidth: 1280, labelKey: 'studio.topBar.viewportDesktop', bpLock: undefined },
  tablet: { targetWidth: 768, labelKey: 'studio.topBar.viewportTablet', bpLock: 'tablet' },
  mobile: { targetWidth: 390, labelKey: 'studio.topBar.viewportMobile', bpLock: 'mobile' },
};

/**
 * CanvasWorkspace:
 * - Vùng làm việc trung tâm có DropZone (@dnd-kit/core useDroppable)
 * - Tự động giữ đúng chiều rộng thiết kế chuẩn (1280px / 768px / 390px) và co tỷ lệ mượt vừa khít
 *   vùng chứa khi mở đồng thời cả 2 Sidebar (không bao giờ làm vỡ Navbar hay sinh cuộn ngang thừa).
 */
export default function CanvasWorkspace({ isDraggingFromPalette = false }) {
  const { t } = useTranslation();
  const viewport = useBuilderStore((s) => s.viewport);
  const zoom = useBuilderStore((s) => s.zoom);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const isEditMode = useBuilderStore((s) => s.isEditMode);
  const business = useBuilderStore((s) => s.business);
  const globalConfig = useBuilderStore((s) => s.globalConfig);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const selectNode = useBuilderStore((s) => s.selectNode);

  const scrollWrapRef = useRef(null);
  const frameRef = useRef(null);
  const [availWidth, setAvailWidth] = useState(1280);
  const [frameHeight, setFrameHeight] = useState(900);

  const { isOver, setNodeRef } = useDroppable({
    id: 'canvas-drop-root',
    data: {
      targetType: 'root',
      parentId: rootNodeId,
    },
  });

  // Đo kích thước thực của khung cuộn Canvas để tự động scale mượt khi mở cả 2 Sidebar
  useEffect(() => {
    const el = scrollWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    const measure = () => {
      const style = window.getComputedStyle(el);
      const padX =
        (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      const inner = Math.max(280, el.clientWidth - padX);
      setAvailWidth(inner);
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isEditMode, viewport]);

  // Theo dõi chiều cao thật của trang bên trong để bù chiều cao hộp chứa khi scale !== 1
  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    const updateH = () => {
      if (el.offsetHeight > 0) setFrameHeight(el.offsetHeight);
    };
    updateH();

    const ro = new ResizeObserver(updateH);
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewport, isEditMode]);

  // Khi bấm link #anchor trên Điều hướng trong Canvas: chọn khối đích để kiểm tra ngay
  useEffect(() => {
    const handler = (e) => {
      const sectionId = e.detail?.sectionId;
      if (!sectionId) return;
      const nodes = useBuilderStore.getState().nodes || {};
      const hit = Object.entries(nodes).find(([, n]) => getEffectiveSectionId(n) === sectionId);
      if (hit) selectNode(hit[0]);
    };
    window.addEventListener('builder:anchor-navigate', handler);
    return () => window.removeEventListener('builder:anchor-navigate', handler);
  }, [selectNode]);

  const currentViewport = VIEWPORT_META[viewport] || VIEWPORT_META.desktop;
  const isFullPreviewDesktop = !isEditMode && viewport === 'desktop';
  const designWidth =
    viewport === 'desktop'
      ? Math.max(1280, isFullPreviewDesktop ? availWidth : Math.min(availWidth, 1440))
      : currentViewport.targetWidth;

  const autoFitRatio = availWidth < designWidth ? availWidth / designWidth : 1;
  const effectiveScale = Number((autoFitRatio * (zoom / 100)).toFixed(4));
  const scaledBoxWidth = Math.round(designWidth * effectiveScale);
  const scaledBoxHeight = Math.round(frameHeight * effectiveScale);

  const domainPreview = `${(business?.name || 'website').toLowerCase().replace(/[^a-z0-9]/g, '')}.webbuilder.local${activePageSlug === '/' ? '' : activePageSlug}`;

  return (
    <main
      onClick={() => selectNode(null)}
      className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-900/95"
      style={{
        backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Thanh thông tin khung nhìn (Canvas Ruler / Status) */}
      <div className="flex h-8 shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-950/70 px-4 text-[11px] text-slate-400 backdrop-blur-sm">
        <span className="shrink-0 whitespace-nowrap font-medium text-slate-300">
          {t(currentViewport.labelKey)} · {currentViewport.targetWidth}px
          {autoFitRatio < 0.99 ? ` (${Math.round(effectiveScale * 100)}% fit)` : ''}
        </span>
        <span className="truncate px-2 font-mono text-slate-400">{domainPreview}</span>
        <span className="shrink-0 whitespace-nowrap">
          {isEditMode ? t('studio.canvas.designMode') : t('studio.canvas.previewMode')}
        </span>
      </div>

      {/* Vùng cuộn chứa khung trang web (dùng mx-auto trên hộp bù kích thước để cuộn zoom > 100% không bị cắt mép trái) */}
      <div
        ref={scrollWrapRef}
        id="builder-canvas-scroll"
        data-canvas-scroll
        className={`flex-1 overflow-auto ${
          isFullPreviewDesktop ? 'p-0' : 'p-2.5 sm:p-4 lg:p-5'
        }`}
      >
        <div
          className="mx-auto"
          style={{
            width: `${scaledBoxWidth}px`,
            height: `${scaledBoxHeight}px`,
          }}
        >
          <div
            ref={frameRef}
            style={{
              width: `${designWidth}px`,
              transform: effectiveScale !== 1 ? `scale(${effectiveScale})` : undefined,
              transformOrigin: 'top left',
            }}
            className="flex flex-col"
          >
            {/* Thanh trình duyệt mô phỏng (ẩn khi Xem trước toàn màn hình Desktop) */}
            {!isFullPreviewDesktop && (
              <div className="flex h-9 shrink-0 items-center justify-between gap-2 rounded-t-xl border border-b-0 border-slate-700/80 bg-slate-800/95 px-3.5">
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>

                <div className="flex min-w-0 items-center gap-1.5 rounded-md bg-slate-900/90 px-2.5 py-1 text-[11px] text-slate-400">
                  <Globe className="h-3 w-3 shrink-0 text-sky-400" />
                  <span className="truncate font-mono">{domainPreview}</span>
                </div>

                <div className="w-6 shrink-0" />
              </div>
            )}

            {/* Khung trang thực tế + DropZone gốc + data-bp-lock / data-bp-desktop đồng bộ chuẩn 3 khung nhìn */}
            <div
              ref={setNodeRef}
              data-bp-lock={currentViewport.bpLock}
              data-bp-desktop={viewport === 'desktop' ? 'true' : undefined}
              style={{
                fontFamily: globalConfig?.fontFamily
                  ? `${globalConfig.fontFamily}, Inter, sans-serif`
                  : undefined,
              }}
              className={`overflow-x-clip-safe min-h-[720px] w-full bg-white text-slate-900 transition-shadow ${
                isFullPreviewDesktop
                  ? ''
                  : 'rounded-b-xl shadow-[0_25px_70px_rgba(0,0,0,0.55)]'
              } ${
                isOver
                  ? 'ring-4 ring-sky-400/90'
                  : isDraggingFromPalette
                    ? 'ring-2 ring-blue-500/50'
                    : isFullPreviewDesktop
                      ? ''
                      : 'ring-1 ring-slate-800'
              }`}
            >
              <NodeRenderer nodeId={rootNodeId} isEditMode={isEditMode} />

              {/* Ô gợi ý thả thêm khối vào cuối trang khi đang kéo khối từ LeftSidebar */}
              {isEditMode && (isDraggingFromPalette || isOver) && (
                <div
                  className={`m-4 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed py-5 text-xs font-semibold transition-colors ${
                    isOver
                      ? 'border-sky-500 bg-sky-50 text-sky-700'
                      : 'border-slate-300 bg-slate-50 text-slate-500'
                  }`}
                >
                  <PlusCircle className="h-4 w-4 shrink-0" />
                  <span>{t('studio.canvas.dropBottomHint')}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
