import React, { useMemo, useState } from 'react';
import { Search, X, SlidersHorizontal, Copy, RotateCcw, Trash2, MousePointerClick } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { getBlockDefinition } from '../../../../registry/index.js';
import DynamicFormEngine from './DynamicFormEngine.jsx';

export default function RightInspector() {
  const [propSearch, setPropSearch] = useState('');

  const selectedNodeId = useBuilderStore((s) => s.selectedNodeId);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const node = useBuilderStore((s) => (s.selectedNodeId ? s.nodes[s.selectedNodeId] : null));
  const updateNodeProps = useBuilderStore((s) => s.updateNodeProps);
  const duplicateNode = useBuilderStore((s) => s.duplicateNode);
  const deleteNode = useBuilderStore((s) => s.deleteNode);

  const definition = node ? getBlockDefinition(node.type) : null;
  const isRoot = selectedNodeId === rootNodeId;

  // Lọc nhanh các trường thuộc tính trong inspectorSchema theo từ khóa
  const filteredSchema = useMemo(() => {
    const schema = definition?.inspectorSchema || [];
    const keyword = propSearch.trim().toLowerCase();
    if (!keyword) return schema;

    return schema.filter((field) => {
      const label = (field.label || '').toLowerCase();
      const key = (field.key || field.name || '').toLowerCase();
      const type = (field.type || '').toLowerCase();
      const itemLabel = (field.itemLabel || '').toLowerCase();
      const addLabel = (field.addLabel || '').toLowerCase();
      const subMatch = Array.isArray(field.fields)
        ? field.fields.some(
            (sf) =>
              (sf.label || '').toLowerCase().includes(keyword) ||
              (sf.key || '').toLowerCase().includes(keyword)
          )
        : false;
      return (
        label.includes(keyword) ||
        key.includes(keyword) ||
        type.includes(keyword) ||
        itemLabel.includes(keyword) ||
        addLabel.includes(keyword) ||
        subMatch
      );
    });
  }, [definition, propSearch]);

  const handleResetDefaults = () => {
    if (!selectedNodeId || !definition?.defaultProps) return;
    updateNodeProps(selectedNodeId, JSON.parse(JSON.stringify(definition.defaultProps)));
  };

  return (
    <aside className="flex w-80 shrink-0 flex-col border-l border-slate-800/90 bg-slate-950 overflow-hidden">
      {/* Header tiêu đề Inspector */}
      <div className="flex items-center justify-between border-b border-slate-800/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-sky-400" />
          <h3 className="m-0 text-xs font-bold uppercase tracking-wider text-slate-200">
            Thuộc tính Khối
          </h3>
        </div>
        {node && (
          <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-400">
            {definition?.categoryLabel || node.type}
          </span>
        )}
      </div>

      {!node ? (
        <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-500">
            <MousePointerClick className="h-5 w-5" />
          </div>
          <p className="text-xs font-semibold text-slate-300">Chưa chọn khối nào</p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Nhấp chọn một khối trên vùng Canvas hoặc trong cây Layers để tùy biến nội dung, màu sắc và bố cục theo thời gian thực.
          </p>
        </div>
      ) : (
        <>
          {/* Thông tin khối đang chọn & Thanh thao tác nhanh */}
          <div className="border-b border-slate-800/80 bg-slate-900/30 px-4 py-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-white">
                  {definition?.label || node.type}
                </div>
                <div className="mt-0.5 truncate font-mono text-[10px] text-slate-500">
                  ID: {selectedNodeId}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  title="Khôi phục thuộc tính mặc định"
                  onClick={handleResetDefaults}
                  className="rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                {!isRoot && (
                  <>
                    <button
                      type="button"
                      title="Nhân bản khối"
                      onClick={() => duplicateNode(selectedNodeId)}
                      className="rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Xóa khối"
                      onClick={() => deleteNode(selectedNodeId)}
                      className="rounded-md border border-red-900/60 bg-red-950/40 p-1.5 text-red-400 transition-colors hover:bg-red-600 hover:text-white cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Ô tìm nhanh thuộc tính */}
            <div className="relative mt-3 flex items-center">
              <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={propSearch}
                onChange={(e) => setPropSearch(e.target.value)}
                placeholder="Tìm nhanh thuộc tính (vd: thẻ, màu, ảnh)..."
                className="w-full rounded-lg border border-slate-800 bg-slate-950 py-1.5 pl-8 pr-7 text-xs text-slate-100 placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none"
              />
              {propSearch && (
                <button
                  type="button"
                  onClick={() => setPropSearch('')}
                  className="absolute right-2 rounded p-0.5 text-slate-500 hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {/* Form động sinh từ inspectorSchema */}
          <div className="flex-1 overflow-y-auto p-3.5">
            <DynamicFormEngine
              key={selectedNodeId}
              schema={filteredSchema}
              values={node.props || {}}
              defaultProps={definition?.defaultProps || {}}
              onChange={(partialProps) => updateNodeProps(selectedNodeId, partialProps)}
            />
          </div>
        </>
      )}
    </aside>
  );
}
