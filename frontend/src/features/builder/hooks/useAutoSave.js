import { useEffect } from 'react';
import { useBuilderStore } from '../store/useBuilderStore.js';
import { builderApi } from '../../../api/builderApi.js';

/**
 * Debounce tự động lưu Normalized AST (nodes_json + root_node_id) lên MySQL qua PUT /api/pages/:websiteId/:slug
 */
export function useAutoSave(delayMs = 1800) {
  const nodes = useBuilderStore((s) => s.nodes);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const websiteId = useBuilderStore((s) => s.websiteId);
  const pages = useBuilderStore((s) => s.pages);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const isDirty = useBuilderStore((s) => s.isDirty);
  const markSaved = useBuilderStore((s) => s.markSaved);
  const markPageSaved = useBuilderStore((s) => s.markPageSaved);

  useEffect(() => {
    if (!isDirty || !websiteId) return;

    const currentPage =
      (Array.isArray(pages) && pages.find((p) => p.slug === activePageSlug)) || {
        name: activePageSlug === '/' ? 'Home' : activePageSlug.replace(/^\/+/, ''),
      };

    const timer = setTimeout(async () => {
      try {
        await builderApi.savePageBySlug(websiteId, activePageSlug, {
          name: currentPage.name,
          nodes_json: nodes,
          root_node_id: rootNodeId,
        });
        markSaved();
        markPageSaved?.(activePageSlug);
      } catch (err) {
        console.warn('[AutoSave] Chưa kết nối Backend hoặc lưu tạm local:', err?.message || err);
      }
    }, delayMs);

    return () => clearTimeout(timer);
  }, [nodes, rootNodeId, websiteId, pages, activePageSlug, isDirty, delayMs, markSaved, markPageSaved]);
}
