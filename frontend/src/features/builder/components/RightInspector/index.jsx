import React, { useMemo, useState } from 'react';
import { Search, X, SlidersHorizontal, Copy, RotateCcw, Trash2, MousePointerClick, Anchor, ChevronDown } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { getBlockDefinition } from '../../../../registry/index.js';
import { getEffectiveSectionId, scrollToSectionId } from '../../../../shared/blockTheme.js';
import DynamicFormEngine from './DynamicFormEngine.jsx';

function PageAnchorBar() {
  const [open, setOpen] = useState(false);
  const nodes = useBuilderStore((s) => s.nodes);
  const selectNode = useBuilderStore((s) => s.selectNode);

  const anchors = useMemo(() => {
    const byId = new Map();
    for (const [nodeId, n] of Object.entries(nodes || {})) {
      const sectionId = getEffectiveSectionId(n);
      if (!sectionId) continue;
      const existing = byId.get(sectionId);
      if (existing) {
        existing.count += 1;
      } else {
        byId.set(sectionId, {
          sectionId,
          nodeId,
          label: getBlockDefinition(n.type)?.label || n.type,
          count: 1,
        });
      }
    }
    return [...byId.values()];
  }, [nodes]);

  if (!anchors.length) return null;

  const copyHash = async (sectionId) => {
    try {
      await navigator.clipboard.writeText(`#${sectionId}`);
    } catch {}
  };

  return (
    <div className="border-b border-slate-800/80 bg-slate-900/30 px-4 py-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
      >
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <Anchor className="h-3 w-3 text-sky-400" />
          Thanh điều hướng theo #anchor của trang
          <span className="shrink-0 whitespace-nowrap rounded-full bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] font-semibold normal-case tracking-normal text-slate-300">
            {anchors.length} mục
          </span>
        </span>
        <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {anchors.map((a) => (
          <span
            key={a.sectionId}
            className="inline-flex items-center overflow-hidden rounded-full border border-slate-700 bg-slate-950"
            title={`${a.label} — #${a.sectionId}${a.count > 1 ? ` (có ${a.count} khối dùng chung)` : ''}`}
          >
            <button
              type="button"
              onClick={() => {
                selectNode(a.nodeId);
                scrollToSectionId(a.sectionId);
              }}
              className="px-2 py-1 font-mono text-[10px] font-semibold text-sky-300 transition-colors hover:bg-slate-800 cursor-pointer"
            >
              #{a.sectionId}
              {a.count > 1 && <span className="ml-1 text-slate-500">×{a.count}</span>}
            </button>
            <span className="max-w-[86px] truncate text-[9px] text-slate-500">{a.label}</span>
            <button
              type="button"
              title="Sao chép để dán vào href của menu"
              onClick={() => copyHash(a.sectionId)}
              className="px-1.5 py-1 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
            >
              <Copy className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
      <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500">
        Bấm #anchor để cuộn tới khối · nút sao chép để dán vào href của menu điều hướng.
      </p>
        </>
      )}
    </div>
  );
}

export default function RightInspector({ mobileOpen = false, desktopOpen = true, onCloseMobile }) {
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
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 top-14 z-30 bg-slate-950/70 backdrop-blur-sm xl:hidden"
        />
      )}
      <aside
        className={`fixed top-14 right-0 bottom-10 z-40 flex w-80 max-w-[90vw] shrink-0 flex-col border-l border-slate-800/90 bg-slate-950 overflow-hidden transition-transform duration-200 ${
          desktopOpen
            ? 'xl:static xl:z-auto xl:max-w-none xl:translate-x-0 xl:transition-none'
            : 'xl:hidden'
        } ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'
        }`}
      >
        {/* Header tiêu đề Inspector */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-800/90 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <h3 className="m-0 truncate text-xs font-bold uppercase tracking-wider text-slate-200">
              Thuộc tính Khối
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {node && (
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-400">
                {definition?.categoryLabel || node.type}
              </span>
            )}
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Đóng bảng thuộc tính"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white xl:hidden cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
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

          <PageAnchorBar />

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
    </>
  );
}
