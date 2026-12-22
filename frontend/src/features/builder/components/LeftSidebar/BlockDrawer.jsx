import React, { useMemo, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import {
  Search,
  X,
  ChevronDown,
  ChevronRight,
  Menu,
  PhoneCall,
  Sparkles,
  Columns2,
  Crown,
  Utensils,
  BookOpen,
  LayoutList,
  ChefHat,
  BarChart3,
  CreditCard,
  Ticket,
  PartyPopper,
  LayoutGrid,
  PlayCircle,
  GalleryHorizontal,
  MessageSquareQuote,
  HelpCircle,
  Award,
  CalendarDays,
  MapPin,
  PhoneForwarded,
  Newspaper,
  Mail,
  LayoutPanelTop,
  PanelBottom,
  Compass,
  Flame,
  Leaf,
  SlidersHorizontal,
  Film,
  History,
  Building2,
  Scale,
  ShieldCheck,
  Table2,
  Camera,
  Star,
  Clock,
  GitBranch,
  Quote,
  QrCode,
  Square,
  Type,
  MousePointerClick,
  Image as ImageIcon,
  Box,
} from 'lucide-react';
import { getCategorizedBlocks, isBannerBlockType } from '../../../../registry/index.js';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { useTranslation } from '../../../../i18n/index.js';

const ICON_MAP = {
  Menu,
  PhoneCall,
  Sparkles,
  Columns2,
  Crown,
  Utensils,
  BookOpen,
  LayoutList,
  ChefHat,
  BarChart3,
  CreditCard,
  Ticket,
  PartyPopper,
  LayoutGrid,
  PlayCircle,
  GalleryHorizontal,
  MessageSquareQuote,
  HelpCircle,
  Award,
  CalendarDays,
  MapPin,
  PhoneForwarded,
  Newspaper,
  Mail,
  LayoutPanelTop,
  PanelBottom,
  Compass,
  Flame,
  Leaf,
  SlidersHorizontal,
  Film,
  History,
  Building2,
  Scale,
  ShieldCheck,
  Table2,
  Camera,
  Star,
  Clock,
  GitBranch,
  Quote,
  QrCode,
  Square,
  Type,
  MousePointerClick,
  Image: ImageIcon,
  Box,
};

/**
 * Thẻ khối dạng lưới 2 cột trực quan (Icon tròn xanh ngọc + Mã mẫu `01 · Cổ điển`)
 * Hỗ trợ cả Kéo-thả (@dnd-kit/core) lẫn Click để chèn nhanh vào trang
 */
function VisualBlockTile({ block, displayLabel, displayVariantCode, displayCategoryLabel, tileTooltip, onInsert }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette:${block.type}`,
    data: {
      source: 'palette',
      blockType: block.type,
      label: displayLabel,
      categoryLabel: displayCategoryLabel,
    },
  });

  const IconComp = ICON_MAP[block.iconName] || Box;

  return (
    <button
      ref={setNodeRef}
      type="button"
      title={tileTooltip}
      onClick={() => onInsert(block.type)}
      {...listeners}
      {...attributes}
      className={`group relative flex flex-col items-center justify-center rounded-xl border p-3 text-center transition-all select-none cursor-grab active:cursor-grabbing ${
        isDragging
          ? 'border-teal-400 bg-teal-950/40 opacity-50 ring-2 ring-teal-400/40'
          : 'border-slate-200/90 bg-white text-slate-800 shadow-sm hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md'
      }`}
    >
      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-600 transition-colors group-hover:border-teal-400 group-hover:bg-teal-50 group-hover:text-teal-600">
        <IconComp className="h-4 w-4" />
      </div>

      <span className="line-clamp-1 text-[11px] font-bold text-slate-800 group-hover:text-teal-700">
        {displayVariantCode || displayLabel}
      </span>
    </button>
  );
}

export default function BlockDrawer({ mode = 'sections' }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState('01_navigation');
  const { t, tCategory, tBlock } = useTranslation();

  const addNode = useBuilderStore((s) => s.addNode);
  const replaceOrInsertBanner = useBuilderStore((s) => s.replaceOrInsertBanner);
  const selectedNodeId = useBuilderStore((s) => s.selectedNodeId);
  const nodes = useBuilderStore((s) => s.nodes);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);

  const categorizedGroups = useMemo(() => {
    const allGroups = getCategorizedBlocks('', mode);
    const q = searchQuery.trim().toLowerCase();

    return allGroups
      .map((group) => {
        const localizedCatLabel = tCategory(group.id, group.label);
        const filteredBlocks = group.blocks
          .map((block) => {
            const localizedBlock = tBlock(block.type, block);
            return {
              ...block,
              displayLabel: localizedBlock.label || block.label,
              displayVariantCode: localizedBlock.variantCode || block.variantCode || block.label,
            };
          })
          .filter((b) => {
            if (!q) return true;
            return (
              b.displayLabel.toLowerCase().includes(q) ||
              b.displayVariantCode.toLowerCase().includes(q) ||
              localizedCatLabel.toLowerCase().includes(q) ||
              b.label.toLowerCase().includes(q) ||
              b.variantCode.toLowerCase().includes(q) ||
              b.type.toLowerCase().includes(q) ||
              group.label.toLowerCase().includes(q)
            );
          });

        return {
          ...group,
          displayLabel: localizedCatLabel,
          blocks: filteredBlocks,
        };
      })
      .filter((g) => g.blocks.length > 0);
  }, [mode, searchQuery, tCategory, tBlock]);

  const handleToggleAccordion = (groupId) => {
    setExpandedId((prev) => (prev === groupId ? null : groupId));
  };

  const handleInsertBlock = (blockType) => {
    // Khi người dùng bấm vào 1 trong 6 Mẫu ở nhóm "02 · Banner đầu", tự động thay thế Banner hiện tại của trang
    // (hoặc chèn ngay dưới thanh Điều hướng) và mở bảng chỉnh sửa thuộc tính ngay lập tức!
    if (isBannerBlockType(blockType) && typeof replaceOrInsertBanner === 'function') {
      replaceOrInsertBanner(blockType);
      return;
    }
    const selected = selectedNodeId ? nodes[selectedNodeId] : null;
    if (selected && (selected.type === 'Container' || selected.type === 'Columns')) {
      addNode(blockType, selected.id);
    } else if (selected && selected.parentId && nodes[selected.parentId]) {
      const siblings = nodes[selected.parentId].childrenIds || [];
      const idx = siblings.indexOf(selected.id);
      addNode(blockType, selected.parentId, idx >= 0 ? idx + 1 : -1);
    } else {
      addNode(blockType, rootNodeId);
    }
  };

  const totalSectionSamples = getCategorizedBlocks('', 'sections').reduce(
    (sum, g) => sum + g.blocks.length,
    0
  );

  const drawerTitle =
    mode === 'columns'
      ? t('studio.blockDrawer.titleColumns')
      : mode === 'primitives'
        ? t('studio.blockDrawer.titlePrimitives')
        : t('studio.blockDrawer.titleSections', { count: totalSectionSamples });

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#0e1726]">
      {/* Header & Ô tìm kiếm */}
      <div className="border-b border-slate-800/80 px-3.5 pt-3.5 pb-3">
        <div className="mb-2.5 flex items-center justify-between gap-2 pr-7 xl:pr-0">
          <span className="truncate text-xs font-bold tracking-wide text-slate-100">{drawerTitle}</span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-teal-500/15 px-2 py-0.5 text-[10px] font-bold text-teal-300">
            {t('studio.blockDrawer.flowBadge')}
          </span>
        </div>

        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('studio.blockDrawer.searchPlaceholder')}
            className="w-full rounded-xl border border-slate-700/80 bg-white py-2 pl-8 pr-8 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-teal-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 rounded p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Danh sách 11 Nhóm Section Accordion */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {categorizedGroups.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-800 p-6 text-center text-xs text-slate-500">
            {t('studio.blockDrawer.emptySearch', { query: searchQuery })}
          </div>
        ) : (
          categorizedGroups.map((group) => {
            const isOpen =
              mode !== 'sections' ||
              Boolean(searchQuery.trim()) ||
              expandedId === group.id;

            return (
              <div
                key={group.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-teal-500/60 bg-teal-950/20 shadow-lg'
                    : 'border-slate-800/90 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggleAccordion(group.id)}
                  className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer"
                >
                  <span className="flex min-w-0 items-center gap-2 text-slate-100">
                    {isOpen ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    )}
                    <span className={`truncate ${isOpen ? 'text-teal-300' : 'text-slate-200'}`}>
                      {group.displayLabel}
                    </span>
                  </span>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isOpen
                        ? 'bg-teal-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {group.blocks.length}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid grid-cols-2 gap-2.5 border-t border-teal-500/20 bg-slate-100/95 p-2.5">
                    {group.blocks.map((block) => (
                      <VisualBlockTile
                        key={block.type}
                        block={block}
                        displayLabel={block.displayLabel}
                        displayVariantCode={block.displayVariantCode}
                        displayCategoryLabel={group.displayLabel}
                        tileTooltip={t('studio.blockDrawer.tileTooltip', {
                          label: block.displayLabel,
                        })}
                        onInsert={handleInsertBlock}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
