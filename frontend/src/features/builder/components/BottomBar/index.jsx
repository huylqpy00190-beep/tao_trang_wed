import React, { useState } from 'react';
import { Plus, Trash2, Loader2 } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { builderApi } from '../../../../api/builderApi.js';
import { buildPageAstFromBlockTypes } from '../../store/restaurantPresets.js';
import { useTranslation } from '../../../../i18n/index.js';

export default function BottomBar() {
  const { t } = useTranslation();
  const websiteId = useBuilderStore((s) => s.websiteId);
  const pages = useBuilderStore((s) => s.pages);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const setActivePageSlug = useBuilderStore((s) => s.setActivePageSlug);
  const ensurePageBySlug = useBuilderStore((s) => s.ensurePageBySlug);
  const removePageBySlug = useBuilderStore((s) => s.removePageBySlug);
  const markPageSaved = useBuilderStore((s) => s.markPageSaved);

  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [deletingPage, setDeletingPage] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [notice, setNotice] = useState(null); // { type: 'success' | 'error', text: string }

  const showNotice = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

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
      markPageSaved(nextSlug);
    } catch {
      // Giữ tạm trên Store nếu chạy offline
    }
  };

  // Xoá trang con: gọi DELETE /api/pages/:websiteId/:slug rồi gỡ khỏi Store.
  // Trang chủ "/" được backend bảo vệ (400) nên UI không hiển thị nút xoá cho Home.
  const handleConfirmDeletePage = async () => {
    if (!deletingPage || isDeleting) return;
    const target = deletingPage;
    setIsDeleting(true);
    try {
      await builderApi.deletePageBySlug(websiteId, target.slug);
    } catch (err) {
      const message = err?.message || '';
      // Interceptor của axiosClient rút gọn lỗi thành { success, message } (mất HTTP status):
      // nếu backend báo "Không tìm thấy trang" thì đây là trang mới tạo chưa lưu DB -> vẫn xoá cục bộ.
      if (!/không tìm thấy/i.test(message)) {
        showNotice('error', message || t('studio.bottomBar.deleteError'));
        setIsDeleting(false);
        return;
      }
    }
    removePageBySlug(target.slug);
    setDeletingPage(null);
    setIsDeleting(false);
    showNotice('success', t('studio.bottomBar.deleteSuccess', { name: target.name }));
  };

  return (
    <footer className="flex h-10 shrink-0 items-center gap-2 overflow-x-auto border-t border-slate-800 bg-slate-950 px-4 text-xs">
      <span className="mr-1 shrink-0 whitespace-nowrap font-medium text-slate-500">
        {t('studio.bottomBar.pagesLabel', { count: pages.length })}
      </span>

      {pages.map((page) => {
        const isActive = activePageSlug === page.slug;
        return (
          <div
            key={page.slug}
            className={`inline-flex shrink-0 items-center rounded-md border transition-colors ${
              isActive
                ? 'border-blue-500 bg-blue-600 font-medium text-white'
                : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <button
              type="button"
              onClick={() => setActivePageSlug(page.slug)}
              className="px-3 py-1 text-xs cursor-pointer"
            >
              {page.name} <span className="opacity-60">({page.slug})</span>
            </button>
            {page.slug !== '/' && (
              <button
                type="button"
                title={t('studio.bottomBar.deletePageTooltip', { name: page.name })}
                onClick={(e) => {
                  e.stopPropagation();
                  setDeletingPage(page);
                }}
                className="mr-1 rounded p-1 text-slate-400 transition-colors hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        );
      })}

      {adding ? (
        <form onSubmit={handleCreateSubpage} className="flex shrink-0 items-center gap-1">
          <input
            type="text"
            autoFocus
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={t('studio.bottomBar.pageNamePlaceholder')}
            className="w-44 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-white focus:border-teal-400 focus:outline-none"
          />
          <button
            type="submit"
            className="whitespace-nowrap rounded-md bg-teal-500 px-2.5 py-1 text-[11px] font-bold text-slate-950 cursor-pointer"
          >
            {t('common.create')}
          </button>
          <button
            type="button"
            onClick={() => setAdding(false)}
            className="whitespace-nowrap rounded-md px-2 py-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
          >
            {t('common.cancel')}
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-dashed border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-400 transition-colors hover:border-teal-400 hover:text-teal-300 cursor-pointer"
        >
          <Plus className="h-3 w-3" />
          <span>{t('studio.bottomBar.addPageBtn')}</span>
        </button>
      )}

      {notice && (
        <span
          className={`shrink-0 text-[11px] font-medium ${
            notice.type === 'success' ? 'text-teal-400' : 'text-red-400'
          }`}
        >
          {notice.text}
        </span>
      )}

      {/* Modal xác nhận xoá trang */}
      {deletingPage && (
        <div
          onClick={() => !isDeleting && setDeletingPage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-red-500/30 bg-slate-950 p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3 text-red-400">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15">
                <Trash2 className="h-5 w-5" />
              </div>
              <h3 className="m-0 text-base font-bold text-white">
                {t('studio.bottomBar.deleteModalTitle')}
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {t('studio.bottomBar.deleteModalLead')}{' '}
              <strong className="text-white">&ldquo;{deletingPage.name}&rdquo;</strong> (
              <code className="text-sky-400">{deletingPage.slug}</code>)?{' '}
              {t('studio.bottomBar.deleteModalBody')}
              {deletingPage.slug === activePageSlug && t('studio.bottomBar.deleteModalActiveHint')}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeletingPage(null)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
              >
                {t('common.keep')}
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDeletePage}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-500 disabled:opacity-50 cursor-pointer"
              >
                {isDeleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{isDeleting ? t('common.deleting') : t('common.confirmDelete')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
