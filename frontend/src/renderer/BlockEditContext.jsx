import React, { createContext, useContext } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useTranslation } from '../i18n/index.js';

export const BlockEditContext = createContext({
  isEditMode: false,
  isSelected: false,
  nodeId: null,
  rawProps: {},
  defaultProps: {},
  updateProps: null,
});

export function useBlockEdit() {
  return useContext(BlockEditContext);
}

/**
 * Chuẩn hóa mảng dữ liệu thẻ từ props hiện tại, hỗ trợ tương thích ngược với các thuộc tính đánh số cũ (f1Title, tier1Name, ...)
 */
export function resolveCardArray(
  props = {},
  propKey,
  legacyBuilder = null,
  defaultItems = [],
  normalizeItem = null
) {
  let baseList = null;
  if (props && Array.isArray(props[propKey])) {
    baseList = props[propKey];
  } else if (typeof legacyBuilder === 'function' && props) {
    const legacyList = legacyBuilder(props);
    if (Array.isArray(legacyList) && legacyList.length > 0) {
      baseList = legacyList;
    }
  }
  if (!baseList) {
    baseList = Array.isArray(defaultItems) ? defaultItems : [];
  }
  if (typeof normalizeItem === 'function') {
    return baseList.map((item, idx) => normalizeItem(item || {}, idx));
  }
  return baseList;
}

/**
 * Hook quản lý thao tác Thêm / Xoá thẻ trực tiếp trên Canvas mà vẫn bảo toàn biến động {{business.*}} trong rawProps
 */
export function useCanvasCardList({
  propKey,
  resolvedProps,
  legacyBuilder = null,
  defaultItems = [],
  newItemTemplate = {},
  normalizeItem = null,
}) {
  const { isEditMode, isSelected, rawProps, updateProps } = useBlockEdit();

  const items = resolveCardArray(resolvedProps, propKey, legacyBuilder, defaultItems, normalizeItem);

  const getRawItems = () => {
    const list = resolveCardArray(rawProps, propKey, legacyBuilder, defaultItems, normalizeItem);
    return JSON.parse(JSON.stringify(list));
  };

  const addCard = (customItem = null) => {
    if (!isEditMode || !updateProps) return;
    const currentRaw = getRawItems();
    const nextItem = JSON.parse(JSON.stringify(customItem || newItemTemplate));
    updateProps({ [propKey]: [...currentRaw, nextItem] });
  };

  const removeCard = (index) => {
    if (!isEditMode || !updateProps) return;
    const currentRaw = getRawItems();
    updateProps({ [propKey]: currentRaw.filter((_, idx) => idx !== index) });
  };

  return {
    items,
    isEditMode,
    isSelected,
    canEditCards: Boolean(isEditMode && isSelected && updateProps),
    addCard,
    removeCard,
  };
}

/**
 * Nút xoá nhanh từng thẻ hiển thị ở góc trên bên phải thẻ khi khối đang được chọn ở Chế độ Thiết kế
 */
export function CanvasCardDeleteButton({ onClick, title, className = 'top-2.5 right-2.5' }) {
  const { isEditMode, isSelected } = useBlockEdit();
  const { t, tSchemaText } = useTranslation();
  if (!isEditMode || !isSelected) return null;

  const resolvedTitle =
    title && title !== 'Xoá thẻ này'
      ? tSchemaText(title)
      : t('studio.canvas.deleteCardTooltip');

  return (
    <button
      type="button"
      title={resolvedTitle}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.();
      }}
      className={`absolute z-20 inline-flex h-7 w-7 items-center justify-center rounded-full border border-red-400/50 bg-red-600/95 text-white shadow-md transition-transform hover:scale-110 hover:bg-red-500 cursor-pointer ${className}`}
    >
      <Trash2 className="h-3.5 w-3.5" />
    </button>
  );
}

/**
 * Thanh nút "+ Thêm thẻ" hiển thị bên dưới lưới thẻ khi khối đang được chọn ở Chế độ Thiết kế
 */
export function CanvasAddCardBar({ onClick, label, isEmpty = false, dark = false }) {
  const { isEditMode, isSelected } = useBlockEdit();
  const { t, tSchemaText } = useTranslation();
  if (!isEditMode) return null;
  if (!isSelected && !isEmpty) return null;

  let resolvedLabel = t('studio.canvas.addNewCardBtn');
  if (label && label !== 'Thêm thẻ mới') {
    const trimmed = String(label).trim();
    if (trimmed.startsWith('+')) {
      resolvedLabel = `+ ${tSchemaText(trimmed.replace(/^\+\s*/, ''))}`;
    } else {
      resolvedLabel = tSchemaText(trimmed);
    }
  }

  return (
    <div className={`${isEmpty ? 'py-6' : 'mt-6'} flex flex-col items-center justify-center`}>
      {isEmpty && (
        <p className={`mb-3 text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          {t('studio.canvas.emptyCardListHint')}
        </p>
      )}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClick?.();
        }}
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-dashed px-5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
          dark
            ? 'border-teal-400/60 bg-teal-500/15 text-teal-300 hover:border-teal-300 hover:bg-teal-500/25'
            : 'border-blue-500/50 bg-blue-50/90 text-blue-700 hover:border-blue-600 hover:bg-blue-100'
        }`}
      >
        <Plus className="h-4 w-4 shrink-0" />
        <span>{resolvedLabel}</span>
      </button>
    </div>
  );
}
