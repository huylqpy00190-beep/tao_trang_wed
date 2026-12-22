import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { Layers, Loader2 } from 'lucide-react';
import TopBar from './components/TopBar/index.jsx';
import LeftSidebar from './components/LeftSidebar/index.jsx';
import CanvasWorkspace from './components/CanvasWorkspace/index.jsx';
import RightInspector from './components/RightInspector/index.jsx';
import BottomBar from './components/BottomBar/index.jsx';
import { useShortcuts } from './hooks/useShortcuts.js';
import { useAutoSave } from './hooks/useAutoSave.js';
import { useBuilderStore } from './store/useBuilderStore.js';
import { buildPageAstFromBlockTypes } from './store/restaurantPresets.js';
import { businessApi } from '../../api/businessApi.js';
import { builderApi } from '../../api/builderApi.js';
import { useTranslation } from '../../i18n/index.js';

export default function BuilderLayout() {
  useShortcuts();
  useAutoSave();
  const { t, tBlock } = useTranslation();

  const { websiteId: urlWebsiteId } = useParams();
  const navigate = useNavigate();

  const businessId = useBuilderStore((s) => s.businessId);
  const storeWebsiteId = useBuilderStore((s) => s.websiteId);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const isEditMode = useBuilderStore((s) => s.isEditMode);
  const nodes = useBuilderStore((s) => s.nodes);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const addNode = useBuilderStore((s) => s.addNode);
  const moveNode = useBuilderStore((s) => s.moveNode);
  const setBusiness = useBuilderStore((s) => s.setBusiness);
  const setActiveWebsiteMeta = useBuilderStore((s) => s.setActiveWebsiteMeta);
  const loadPageTree = useBuilderStore((s) => s.loadPageTree);

  const [activeDragData, setActiveDragData] = useState(null);
  const [resolvingWebsite, setResolvingWebsite] = useState(false);
  const [mobilePanel, setMobilePanel] = useState(null); // 'left' | 'right' | null
  const [desktopLeftOpen, setDesktopLeftOpen] = useState(true);
  const [desktopRightOpen, setDesktopRightOpen] = useState(true);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobilePanel) {
        setMobilePanel(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobilePanel]);

  const effectiveWebsiteId = urlWebsiteId || storeWebsiteId;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  // 1. Nếu URL không có :websiteId (/builder), tự động lấy website cập nhật gần nhất từ MySQL
  useEffect(() => {
    if (urlWebsiteId) return;
    let active = true;
    setResolvingWebsite(true);

    builderApi
      .listWebsites(businessId)
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res?.data) ? res.data : [];
        if (list.length > 0 && list[0]?.id) {
          setActiveWebsiteMeta(list[0]);
          navigate(`/builder/${list[0].id}`, { replace: true });
        }
      })
      .catch(() => {
        // Giữ storeWebsiteId ('web-default') nếu chạy offline chưa bật Backend
      })
      .finally(() => {
        if (active) setResolvingWebsite(false);
      });

    return () => {
      active = false;
    };
  }, [urlWebsiteId, businessId, navigate, setActiveWebsiteMeta]);

  // 2. Khi có :websiteId cụ thể trên URL, tải thông tin Website + Danh sách Pages + Hồ sơ Business
  useEffect(() => {
    if (!effectiveWebsiteId) return;
    let active = true;

    // Gán ngay websiteId vào Store để mọi thao tác Lưu/AutoSave trỏ đúng website
    setActiveWebsiteMeta({ id: effectiveWebsiteId });

    builderApi
      .getWebsite(effectiveWebsiteId)
      .then((res) => {
        if (active && res?.data) {
          setActiveWebsiteMeta(res.data);
        }
      })
      .catch(() => {
        // Fallback tải riêng hồ sơ doanh nghiệp nếu chạy offline
        businessApi
          .getById(businessId)
          .then((bizRes) => {
            if (active && bizRes?.data) setBusiness(bizRes.data);
          })
          .catch(() => {});
      });

    return () => {
      active = false;
    };
  }, [effectiveWebsiteId, businessId, setActiveWebsiteMeta, setBusiness]);

  // 3. Tải cây Normalized AST của trang (effectiveWebsiteId + activePageSlug)
  useEffect(() => {
    if (!effectiveWebsiteId) return;
    let active = true;

    // Trang gợi ý theo ngành (BottomBar/IndustryConfig) chưa từng lưu DB: dựng khung rỗng
    // cục bộ thay vì GET /pages/:websiteId/:slug không tồn tại (gây 404 trong console).
    // Đọc getState() trực tiếp để việc đánh dấu "đã lưu" sau PUT không kích hoạt tải lại trang.
    const { savedPageSlugs, syncedPagesWebsiteId } = useBuilderStore.getState();
    if (
      syncedPagesWebsiteId === effectiveWebsiteId &&
      activePageSlug !== '/' &&
      !savedPageSlugs.includes(activePageSlug)
    ) {
      loadPageTree({
        nodes: buildPageAstFromBlockTypes([]),
        rootNodeId: 'root',
        slug: activePageSlug,
      });
      return;
    }

    builderApi
      .getPageBySlug(effectiveWebsiteId, activePageSlug)
      .then((res) => {
        const page = res?.data;
        if (active && page?.nodes_json && typeof page.nodes_json === 'object') {
          loadPageTree({
            nodes: page.nodes_json,
            rootNodeId: page.root_node_id || 'root',
            slug: page.slug || activePageSlug,
          });
        }
      })
      .catch((err) => {
        // Nếu trang con mới vừa tạo trên BottomBar chưa tồn tại trong DB (404), khởi tạo khung rỗng cho trang con đó
        if (active && err?.message && activePageSlug !== '/') {
          loadPageTree({
            nodes: buildPageAstFromBlockTypes([]),
            rootNodeId: 'root',
            slug: activePageSlug,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [effectiveWebsiteId, activePageSlug, loadPageTree]);

  const handleDragStart = (event) => {
    setActiveDragData(event.active?.data?.current || null);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveDragData(null);

    if (!active || !over) return;

    const activeData = active.data?.current || {};
    const overData = over.data?.current || {};

    // 1. Kéo khối mới từ LeftSidebar thả vào CanvasWorkspace
    if (activeData.source === 'palette' && activeData.blockType) {
      if (overData.targetType === 'container' && overData.parentId) {
        addNode(activeData.blockType, overData.parentId);
        return;
      }

      if (overData.targetType === 'root') {
        addNode(activeData.blockType, rootNodeId);
        return;
      }

      if (overData.source === 'canvas' && overData.nodeId) {
        const targetParentId = overData.parentId || rootNodeId;
        const parentNode = nodes[targetParentId];
        const siblings = parentNode?.childrenIds || [];
        const overIndex = siblings.indexOf(overData.nodeId);
        addNode(activeData.blockType, targetParentId, overIndex >= 0 ? overIndex : -1);
        return;
      }

      addNode(activeData.blockType, rootNodeId);
      return;
    }

    // 2. Kéo sắp xếp lại thứ tự khối đã có trên Canvas
    if (activeData.source === 'canvas' && active.id !== over.id) {
      const draggedId = active.id;

      if (overData.targetType === 'container' && overData.parentId) {
        moveNode(draggedId, overData.parentId, 0);
        return;
      }

      if (overData.targetType === 'root') {
        const rootChildren = nodes[rootNodeId]?.childrenIds || [];
        moveNode(draggedId, rootNodeId, rootChildren.length);
        return;
      }

      if (overData.source === 'canvas' && overData.nodeId) {
        const targetParentId = overData.parentId || rootNodeId;
        const siblings = nodes[targetParentId]?.childrenIds || [];
        const targetIndex = siblings.indexOf(overData.nodeId);
        if (targetIndex !== -1) {
          moveNode(draggedId, targetParentId, targetIndex);
        }
      }
    }
  };

  const handleTogglePanel = (panel) => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1280) {
      if (panel === 'left') setDesktopLeftOpen((v) => !v);
      else if (panel === 'right') setDesktopRightOpen((v) => !v);
      return;
    }
    setMobilePanel((prev) => (prev === panel ? null : panel));
  };

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-slate-950 text-slate-100">
      <TopBar
        mobilePanel={mobilePanel}
        desktopLeftOpen={desktopLeftOpen}
        desktopRightOpen={desktopRightOpen}
        onTogglePanel={handleTogglePanel}
      />

      {resolvingWebsite ? (
        <div className="flex flex-1 items-center justify-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin text-sky-400" />
          <span>{t('studio.loadingWebsite')}</span>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={(e) => {
            setMobilePanel(null);
            handleDragStart(e);
          }}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setActiveDragData(null)}
        >
          <div className="relative flex min-w-0 flex-1 overflow-hidden">
            {isEditMode && (
              <LeftSidebar
                mobileOpen={mobilePanel === 'left'}
                desktopOpen={desktopLeftOpen}
                onCloseMobile={() => setMobilePanel(null)}
              />
            )}
            <CanvasWorkspace isDraggingFromPalette={activeDragData?.source === 'palette'} />
            {isEditMode && (
              <RightInspector
                mobileOpen={mobilePanel === 'right'}
                desktopOpen={desktopRightOpen}
                onCloseMobile={() => setMobilePanel(null)}
              />
            )}
          </div>

          <DragOverlay dropAnimation={null}>
            {activeDragData ? (
              <div className="flex items-center gap-2.5 rounded-xl border border-blue-500 bg-slate-900/95 px-4 py-2.5 text-xs font-semibold text-white shadow-2xl ring-2 ring-blue-500/30">
                <Layers className="h-4 w-4 text-sky-400" />
                <span>
                  {(activeDragData.blockType
                    ? tBlock(activeDragData.blockType, activeDragData).label
                    : activeDragData.label) || t('studio.movingBlock')}
                </span>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      <BottomBar />
    </div>
  );
}
