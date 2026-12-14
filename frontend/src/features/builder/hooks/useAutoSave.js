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
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const isDirty = useBuilderStore((s) => s.isDirty);
  const markSaved = useBuilderStore((s) => s.markSaved);

  useEffect(() => {
    if (!isDirty || !websiteId) return;

    const timer = setTimeout(async () => {
      try {
        await builderApi.savePageBySlug(websiteId, activePageSlug, {
          nodes_json: nodes,
          root_node_id: rootNodeId,
        });
        markSaved();
      } catch (err) {
        console.warn('[AutoSave] Chưa kết nối Backend hoặc lưu tạm local:', err?.message || err);
      }
    }, delayMs);

    return () => clearTimeout(timer);
  }, [nodes, rootNodeId, websiteId, activePageSlug, isDirty, delayMs, markSaved]);
}
