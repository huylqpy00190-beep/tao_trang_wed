import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { builderApi } from '../../../../api/builderApi.js';
import { buildPageAstFromBlockTypes } from '../../store/restaurantPresets.js';

export default function BottomBar() {
  const websiteId = useBuilderStore((s) => s.websiteId);
  const pages = useBuilderStore((s) => s.pages);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const setActivePageSlug = useBuilderStore((s) => s.setActivePageSlug);
  const ensurePageBySlug = useBuilderStore((s) => s.ensurePageBySlug);

  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const handleCreateSubpage = async (e) => {
    e.preventDefault();
    const cleanTitle = newTitle.trim();
    if (!cleanTitle) return;

    const slugBody = cleanTitle
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/gi, 'd')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (!slugBody) return;
    const nextSlug = `/${slugBody}`;

    ensurePageBySlug(nextSlug, cleanTitle);
    setNewTitle('');
    setAdding(false);

    // Lưu ngay trang con mới lên MySQL cho đúng websiteId hiện tại
    try {
      await builderApi.savePageBySlug(websiteId, nextSlug, {
        name: cleanTitle,
        nodes_json: buildPageAstFromBlockTypes([]),
        root_node_id: 'root',
      });
    } catch {
      // Giữ tạm trên Store nếu chạy offline
    }
  };

  return (
    <footer className="flex h-10 shrink-0 items-center gap-2 overflow-x-auto border-t border-slate-800 bg-slate-950 px-4 text-xs">
      <span className="mr-1 shrink-0 font-medium text-slate-500">Trang ({pages.length}):</span>

      {pages.map((page) => (
        <button
          key={page.slug}
          type="button"
          onClick={() => setActivePageSlug(page.slug)}
          className={`shrink-0 rounded-md border px-3 py-1 text-xs transition-colors cursor-pointer ${
            activePageSlug === page.slug
              ? 'border-blue-500 bg-blue-600 font-medium text-white'
              : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          {page.name} <span className="opacity-60">({page.slug})</span>
        </button>
      ))}

      {adding ? (
        <form onSubmit={handleCreateSubpage} className="flex shrink-0 items-center gap-1">
          <input
            type="text"
            autoFocus
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Tên trang (vd: Thực đơn)..."
            className="w-40 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-white focus:border-teal-400 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-teal-500 px-2.5 py-1 text-[11px] font-bold text-slate-950 cursor-pointer"
          >
            Tạo
          </button>
          <button
            type="button"
            onClick={() => setAdding(false)}
            className="rounded-md px-2 py-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
          >
            Hủy
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-dashed border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-400 transition-colors hover:border-teal-400 hover:text-teal-300 cursor-pointer"
        >
          <Plus className="h-3 w-3" />
          <span>Thêm trang</span>
        </button>
      )}
    </footer>
  );
}
