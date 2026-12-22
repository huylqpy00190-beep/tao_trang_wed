import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Trash2, Box, FileCode2 } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { getBlockDefinition } from '../../../../registry/index.js';
import { useTranslation } from '../../../../i18n/index.js';

export default function LayerTree() {
  const { t, tBlock } = useTranslation();
  const nodes = useBuilderStore((s) => s.nodes);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const selectedNodeId = useBuilderStore((s) => s.selectedNodeId);
  const selectNode = useBuilderStore((s) => s.selectNode);
  const setHoveredNode = useBuilderStore((s) => s.setHoveredNode);
  const deleteNode = useBuilderStore((s) => s.deleteNode);

  const [collapsedMap, setCollapsedMap] = useState({});

  const toggleCollapse = (nodeId) => {
    setCollapsedMap((prev) => ({ ...prev, [nodeId]: !prev[nodeId] }));
  };

  const renderBranch = (nodeId, depth = 0) => {
    const node = nodes[nodeId];
    if (!node) return null;

    const isSelected = selectedNodeId === node.id;
    const isRoot = node.id === rootNodeId;
    const def = getBlockDefinition(node.type);
    const childrenIds = Array.isArray(node.childrenIds) ? node.childrenIds : [];
    const hasChildren = childrenIds.length > 0;
    const isCollapsed = Boolean(collapsedMap[node.id]);

    return (
      <div key={node.id} className="select-none">
        <div
          onClick={() => selectNode(node.id)}
          onMouseEnter={() => setHoveredNode(node.id)}
          onMouseLeave={() => setHoveredNode(null)}
          style={{ paddingLeft: `${8 + depth * 14}px` }}
          className={`group flex items-center justify-between rounded-lg py-1.5 pr-2 text-xs transition-colors cursor-pointer ${
            isSelected
              ? 'bg-blue-600 text-white font-semibold'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            {hasChildren ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleCollapse(node.id);
                }}
                className="rounded p-0.5 hover:bg-white/10 cursor-pointer"
              >
                {isCollapsed ? (
                  <ChevronRight className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
              </button>
            ) : (
              <span className="w-4" />
            )}

            {def?.isContainer ? (
              <Box className="h-3.5 w-3.5 shrink-0 opacity-75" />
            ) : (
              <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
            )}

            <span className="truncate">
              {isRoot ? t('studio.layerTree.rootPage') : tBlock(node.type, def).label}
            </span>
          </div>

          {!isRoot && (
            <button
              type="button"
              title={t('studio.layerTree.deleteBlockTooltip')}
              onClick={(e) => {
                e.stopPropagation();
                deleteNode(node.id);
              }}
              className={`rounded p-1 transition-opacity focus-visible:opacity-100 cursor-pointer ${
                isSelected
                  ? 'opacity-100 hover:bg-blue-700 text-white'
                  : 'opacity-70 xl:opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-red-400'
              }`}
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>

        {hasChildren && !isCollapsed && (
          <div className="mt-0.5 space-y-0.5">
            {childrenIds.map((childId) => renderBranch(childId, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-2.5">
      <div className="mb-2 px-2 pr-8 text-[11px] font-medium text-slate-400 xl:pr-2">
        {t('studio.layerTree.header', { count: Object.keys(nodes).length })}
      </div>
      {renderBranch(rootNodeId)}
    </div>
  );
}
