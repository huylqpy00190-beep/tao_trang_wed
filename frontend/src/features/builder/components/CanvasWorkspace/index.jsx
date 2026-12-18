import React, { useEffect } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { Globe, PlusCircle } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import NodeRenderer from '../../../../renderer/NodeRenderer.jsx';
import { getEffectiveSectionId } from '../../../../shared/blockTheme.js';

const VIEWPORT_META = {
  desktop: { width: '100%', maxWidth: '1280px', badge: 'Desktop · 1280px', bpLock: undefined },
  tablet: { width: '768px', maxWidth: '768px', badge: 'Tablet · 768px', bpLock: 'tablet' },
  mobile: { width: '390px', maxWidth: '390px', badge: 'Mobile · 390px', bpLock: 'mobile' },
};

/**
 * CanvasWorkspace:
 * - Vùng làm việc trung tâm có DropZone (@dnd-kit/core useDroppable)
 * - Tự động co giãn kích thước mượt mà theo Viewport (Desktop / Tablet / Mobile) & tỷ lệ Zoom
 * - Đồng bộ thực tế các Responsive Breakpoints (sm/md/lg/xl) thông qua data-bp-lock
 */
export default function CanvasWorkspace({ isDraggingFromPalette = false }) {
  const viewport = useBuilderStore((s) => s.viewport);
  const zoom = useBuilderStore((s) => s.zoom);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const isEditMode = useBuilderStore((s) => s.isEditMode);
  const business = useBuilderStore((s) => s.business);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const selectNode = useBuilderStore((s) => s.selectNode);

  const { isOver, setNodeRef } = useDroppable({
    id: 'canvas-drop-root',
    data: {
      targetType: 'root',
      parentId: rootNodeId,
    },
  });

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
  const domainPreview = `${(business?.name || 'website').toLowerCase().replace(/[^a-z0-9]/g, '')}.webbuilder.local${activePageSlug === '/' ? '' : activePageSlug}`;

  return (
    <main
      onClick={() => selectNode(null)}
      className="relative flex flex-1 flex-col overflow-hidden bg-slate-900/95"
      style={{
        backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Thanh thông tin khung nhìn (Canvas Ruler / Status) */}
      <div className="flex h-8 shrink-0 items-center justify-between border-b border-slate-800/80 bg-slate-950/70 px-4 text-[11px] text-slate-400 backdrop-blur-sm">
        <span className="font-medium text-slate-300">{currentViewport.badge}</span>
        <span className="truncate px-2 font-mono text-slate-500">{domainPreview}</span>
        <span className="shrink-0">{isEditMode ? 'Chế độ Thiết kế' : 'Chế độ Xem trước'}</span>
      </div>

      {/* Vùng cuộn chứa khung trang web */}
      <div id="builder-canvas-scroll" data-canvas-scroll className="flex flex-1 justify-center overflow-auto p-2.5 sm:p-6 lg:p-8">
        <div
          style={{
            width: currentViewport.width,
            maxWidth: currentViewport.maxWidth,
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
          }}
          className="flex min-w-0 max-w-full shrink-0 flex-col transition-all duration-300 ease-out"
        >
          {/* Thanh trình duyệt mô phỏng */}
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

          {/* Khung trang thực tế + DropZone gốc + data-bp-lock đồng bộ Mobile/Tablet */}
          <div
            ref={setNodeRef}
            data-bp-lock={currentViewport.bpLock}
            className={`overflow-x-clip-safe min-h-[720px] w-full rounded-b-xl bg-white text-slate-900 shadow-[0_25px_70px_rgba(0,0,0,0.55)] transition-all ${
              isOver
                ? 'ring-4 ring-sky-400/90'
                : isDraggingFromPalette
                  ? 'ring-2 ring-blue-500/50'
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
                <PlusCircle className="h-4 w-4" />
                <span>Thả khối vào đây để thêm vào cuối trang</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
