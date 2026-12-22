import React, { memo, useCallback, useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { getBlockDefinition } from '../registry/index.js';
import { DEFAULT_SECTION_ID_BY_TYPE, resolveSectionId } from '../shared/blockTheme.js';
import { bindPropsWithData, buildDataBindingContext } from './DataBinder.js';
import { BlockEditContext } from './BlockEditContext.jsx';
import { useBuilderStore } from '../features/builder/store/useBuilderStore.js';
import SelectionOverlay from '../features/builder/components/Canvas/SelectionOverlay.jsx';
import { useTranslation } from '../i18n/index.js';

/**
 * Ô thả chuyên biệt cho Container / Columns đang rỗng khi ở chế độ chỉnh sửa
 */
function EmptyContainerDropSlot({ containerId, label }) {
  const { t } = useTranslation();
  const { isOver, setNodeRef } = useDroppable({
    id: `container:${containerId}`,
    data: {
      targetType: 'container',
      parentId: containerId,
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={`mx-4 my-4 flex min-h-[120px] flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center text-xs transition-colors ${
        isOver
          ? 'border-blue-500 bg-blue-50 text-blue-700'
          : 'border-slate-300 bg-slate-50/80 text-slate-500'
      }`}
    >
      <p className="font-semibold">
        {isOver
          ? t('studio.canvas.dropContainerActive')
          : t('studio.canvas.emptyContainerTitle', { label })}
      </p>
      <p className="mt-1 text-[11px] opacity-80">{t('studio.canvas.emptyContainerSub')}</p>
    </div>
  );
}

/**
 * Recursive NodeRenderer:
 * - Tối ưu hóa bằng React.memo + Zustand atomic selector theo từng `nodeId`
 * - Bọc SortableContext cho các node con khi isEditMode = true
 */
const NodeRenderer = memo(function NodeRenderer({
  nodeId,
  isEditMode = true,
  externalNodes = null,
  externalRootId = null,
  externalBusiness = null,
}) {
  const { t, tBlock } = useTranslation();
  const storeNode = useBuilderStore(useCallback((s) => s.nodes[nodeId], [nodeId]));
  const storeRootId = useBuilderStore((s) => s.rootNodeId);
  const storeBusiness = useBuilderStore((s) => s.business);
  const isSelected = useBuilderStore(
    useCallback((s) => isEditMode && s.selectedNodeId === nodeId, [isEditMode, nodeId])
  );
  const isHovered = useBuilderStore(
    useCallback((s) => isEditMode && s.hoveredNodeId === nodeId, [isEditMode, nodeId])
  );

  const selectNode = useBuilderStore((s) => s.selectNode);
  const setHoveredNode = useBuilderStore((s) => s.setHoveredNode);
  const moveNodeStep = useBuilderStore((s) => s.moveNodeStep);
  const duplicateNode = useBuilderStore((s) => s.duplicateNode);
  const deleteNode = useBuilderStore((s) => s.deleteNode);
  const updateNodeProps = useBuilderStore((s) => s.updateNodeProps);

  const node = externalNodes ? externalNodes[nodeId] : storeNode;
  const rootNodeId = externalRootId || storeRootId;
  const businessData = externalBusiness || storeBusiness;

  const bindingContext = useMemo(() => buildDataBindingContext(businessData), [businessData]);

  const definition = node ? getBlockDefinition(node.type) : null;

  const mergedRawProps = useMemo(() => {
    const defaults = definition?.defaultProps || {};
    const schema = definition?.inspectorSchema || [];
    const current = node?.props || {};
    const merged = { ...defaults };

    for (const [key, val] of Object.entries(current)) {
      if (val !== undefined && val !== null) {
        merged[key] = val;
      }
    }

    // Bảo toàn dữ liệu legacy (post1Title, articles, ev1Title...) cho các trường cardList có resolveInitial
    for (const field of schema) {
      if (
        field.type === 'cardList' &&
        field.key &&
        current[field.key] === undefined &&
        typeof field.resolveInitial === 'function'
      ) {
        const legacyItems = field.resolveInitial(current);
        if (Array.isArray(legacyItems) && legacyItems.length > 0) {
          merged[field.key] = legacyItems;
        }
      }
    }

    return merged;
  }, [definition?.defaultProps, definition?.inspectorSchema, node?.props]);

  const resolvedProps = useMemo(
    () => bindPropsWithData(mergedRawProps, bindingContext),
    [mergedRawProps, bindingContext]
  );

  const handleUpdateBlockProps = useCallback(
    (partialProps) => {
      if (!isEditMode || externalNodes) return;
      updateNodeProps(nodeId, partialProps);
    },
    [isEditMode, externalNodes, updateNodeProps, nodeId]
  );

  const editContextValue = useMemo(
    () => ({
      isEditMode: Boolean(isEditMode && !externalNodes),
      isSelected: Boolean(isSelected),
      nodeId,
      rawProps: mergedRawProps,
      defaultProps: definition?.defaultProps || {},
      updateProps: isEditMode && !externalNodes ? handleUpdateBlockProps : null,
    }),
    [isEditMode, externalNodes, isSelected, nodeId, mergedRawProps, definition?.defaultProps, handleUpdateBlockProps]
  );

  if (!node) return null;

  if (!definition) {
    if (!isEditMode) return null;
    return (
      <div className="m-2 rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-700">
        {t('studio.canvas.unknownBlock')} <strong>{node.type}</strong> (id: <code>{node.id}</code>)
      </div>
    );
  }

  // Chuẩn hóa Anchor: node cũ (DB/localStorage) chưa có sectionId vẫn nhận
  // mặc định theo nhóm khối để menu #menu/#gallery/#booking cuộn tới được.
  resolvedProps.sectionId = resolveSectionId(
    resolvedProps.sectionId,
    DEFAULT_SECTION_ID_BY_TYPE[node.type] || ''
  );

  const { Component, isContainer, label } = definition;
  const localizedBlockLabel = isEditMode
    ? tBlock(node.type, definition).label
    : label || node.type;
  const childrenIds = Array.isArray(node.childrenIds)
    ? node.childrenIds
    : Array.isArray(node.children)
      ? node.children
      : [];

  let renderedChildren = null;
  if (childrenIds.length > 0) {
    const childElements = childrenIds.map((childId) => (
      <NodeRenderer
        key={childId}
        nodeId={childId}
        isEditMode={isEditMode}
        externalNodes={externalNodes}
        externalRootId={externalRootId}
        externalBusiness={externalBusiness}
      />
    ));

    renderedChildren = isEditMode ? (
      <SortableContext items={childrenIds} strategy={verticalListSortingStrategy}>
        {childElements}
      </SortableContext>
    ) : (
      childElements
    );
  } else if (isContainer && isEditMode) {
    renderedChildren = (
      <EmptyContainerDropSlot containerId={node.id} label={localizedBlockLabel} />
    );
  }

  const renderedElement = (
    <BlockEditContext.Provider value={editContextValue}>
      <Component {...resolvedProps}>{renderedChildren}</Component>
    </BlockEditContext.Provider>
  );

  if (!isEditMode || nodeId === rootNodeId) {
    return renderedElement;
  }

  const posField = (definition?.inspectorSchema || []).find((f) => f.key === 'contentPosition');
  const handleSwapPosition =
    posField && Array.isArray(posField.options) && posField.options.length >= 2
      ? () => {
          const opts = posField.options;
          const cur = mergedRawProps.contentPosition ?? opts[0]?.value;
          const idx = opts.findIndex((o) => String(o.value) === String(cur));
          const next = opts[(idx + 1) % opts.length]?.value;
          if (next) updateNodeProps(nodeId, { contentPosition: next });
        }
      : undefined;

  return (
    <SelectionOverlay
      nodeId={node.id}
      parentId={node.parentId || rootNodeId}
      isContainer={isContainer}
      label={localizedBlockLabel}
      isSelected={isSelected}
      isHovered={isHovered}
      onSelect={() => selectNode(nodeId)}
      onHoverEnter={() => setHoveredNode(nodeId)}
      onHoverLeave={() => setHoveredNode(null)}
      onMoveUp={() => moveNodeStep(nodeId, 'up')}
      onMoveDown={() => moveNodeStep(nodeId, 'down')}
      onDuplicate={() => duplicateNode(nodeId)}
      onDelete={() => deleteNode(nodeId)}
      onSwapPosition={handleSwapPosition}
    >
      {renderedElement}
    </SelectionOverlay>
  );
});

export default NodeRenderer;
