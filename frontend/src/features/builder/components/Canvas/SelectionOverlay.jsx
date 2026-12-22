import React, { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, ArrowUp, ArrowDown, Copy, Trash2, ArrowLeftRight } from 'lucide-react';
import { useTranslation } from '../../../../i18n/index.js';

/**
 * SelectionOverlay:
 * - Bọc mỗi khối trên Canvas khi isEditMode = true
 * - Tích hợp useSortable (@dnd-kit/sortable) để kéo-thả đổi vị trí trực tiếp hoặc nhận khối mới thả đè lên
 */
const SelectionOverlay = memo(function SelectionOverlay({
  nodeId,
  parentId,
  isContainer = false,
  label,
  isSelected,
  isHovered,
  onSelect,
  onHoverEnter,
  onHoverLeave,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onSwapPosition,
  children,
}) {
  const { t } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({
    id: nodeId,
    data: {
      source: 'canvas',
      nodeId,
      parentId,
      isContainer,
      label,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.45 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelect?.();
      }}
      onMouseEnter={(e) => {
        e.stopPropagation();
        onHoverEnter?.();
      }}
      onMouseLeave={(e) => {
        e.stopPropagation();
        onHoverLeave?.();
      }}
      className={`relative transition-shadow ${
        isOver && !isDragging
          ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-blue-500/20 z-20'
          : isSelected
            ? 'ring-2 ring-blue-600 ring-inset z-20'
            : isHovered
              ? 'outline outline-1 outline-dashed outline-sky-500 -outline-offset-1 z-10'
              : ''
      }`}
    >
      {/* Thanh báo vị trí chèn khi đang kéo khối khác đè qua */}
      {isOver && !isDragging && (
        <div className="pointer-events-none absolute inset-x-0 -top-0.5 z-50 h-1 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
      )}

      {/* Badge tên khối khi Hover */}
      {!isSelected && isHovered && !isDragging && (
        <div className="pointer-events-none absolute top-0 left-0 z-50 rounded-br-md bg-sky-600 px-2 py-0.5 text-[11px] font-medium text-white shadow">
          {label}
        </div>
      )}

      {/* Thanh Action Toolbar + Drag Handle khi khối đang được chọn */}
      {isSelected && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-none absolute top-1.5 right-1.5 left-1.5 z-50 flex items-center justify-between gap-1.5"
        >
          <div className="pointer-events-auto inline-flex min-w-0 items-center gap-1 rounded-md bg-blue-600 px-2 py-1 text-[11px] font-semibold text-white shadow-md">
            <button
              type="button"
              title={t('studio.canvas.dragHandleTooltip')}
              {...attributes}
              {...listeners}
              className="flex shrink-0 items-center rounded p-0.5 text-blue-100 hover:bg-blue-700 hover:text-white cursor-grab active:cursor-grabbing"
            >
              <GripVertical className="h-3.5 w-3.5" />
            </button>
            <span className="truncate">{label}</span>
          </div>

          <div className="pointer-events-auto flex shrink-0 items-center gap-0.5 rounded-md border border-slate-700 bg-slate-900/95 p-1 text-slate-100 shadow-lg">
            {onSwapPosition && (
              <button
                type="button"
                title={t('studio.canvas.swapTooltip')}
                onClick={onSwapPosition}
                className="mr-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded bg-teal-500/20 px-2 py-1 text-[10px] font-bold text-teal-300 transition-colors hover:bg-teal-500/35 hover:text-white cursor-pointer"
              >
                <ArrowLeftRight className="h-3 w-3 shrink-0" />
                <span className="hidden sm:inline">{t('studio.canvas.swapLeftRight')}</span>
              </button>
            )}
            <button
              type="button"
              title={t('studio.canvas.moveUpTooltip')}
              onClick={onMoveUp}
              className="rounded p-1 text-slate-200 transition-colors hover:bg-slate-700 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              title={t('studio.canvas.moveDownTooltip')}
              onClick={onMoveDown}
              className="rounded p-1 text-slate-200 transition-colors hover:bg-slate-700 cursor-pointer"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              title={t('studio.canvas.duplicateTooltip')}
              onClick={onDuplicate}
              className="rounded p-1 text-slate-200 transition-colors hover:bg-slate-700 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              title={t('studio.canvas.deleteTooltip')}
              onClick={onDelete}
              className="rounded p-1 text-red-300 transition-colors hover:bg-red-600 hover:text-white cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {children}
    </div>
  );
});

export default SelectionOverlay;
