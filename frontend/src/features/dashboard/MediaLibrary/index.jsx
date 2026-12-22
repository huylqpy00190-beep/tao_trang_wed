import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Copy,
  Check,
  Trash2,
  UploadCloud,
  Link2,
  Search,
  X,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';
import {
  mediaApi,
  MEDIA_CATEGORIES,
  FALLBACK_MEDIA_ITEMS,
} from '../../../api/mediaApi.js';
import { useBuilderStore } from '../../builder/store/useBuilderStore.js';
import { useModalEscape } from '../../../shared/hooks/useModalEscape.js';
import { useTranslation } from '../../../i18n/index.js';

const ALLOWED_MIMES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export default function MediaLibrary() {
  const { t } = useTranslation();
  const translateMediaCategory = useCallback(
    (catId) => {
      const normalized = catId || 'general';
      if (normalized === 'salon') return t('common.industries.salonShort');
      return t(`common.industries.${normalized}`);
    },
    [t]
  );
  const businessId = useBuilderStore((s) => s.businessId);
  const currentIndustry = useBuilderStore((s) => s.business?.industry || 'restaurant');

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text: string }

  // Modal "+ Tải ảnh từ máy" (kéo-thả + chọn nhiều ảnh + preview)
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [queuedFiles, setQueuedFiles] = useState([]);
  const [uploadCategory, setUploadCategory] = useState(currentIndustry);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Modal "+ Thêm từ URL"
  const [showUrlModal, setShowUrlModal] = useState(false);
  const [urlForm, setUrlForm] = useState({
    url: '',
    title: '',
    category: currentIndustry,
  });
  const [isSavingUrl, setIsSavingUrl] = useState(false);

  useModalEscape(
    Boolean(showUploadModal || showUrlModal),
    () => {
      if (showUploadModal) setShowUploadModal(false);
      else if (showUrlModal) setShowUrlModal(false);
    }
  );

  const notify = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => {
      setFeedback((prev) => (prev?.text === text ? null : prev));
    }, 3800);
  };

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const res = await mediaApi.list({ businessId, category: 'all' });
      setItems(Array.isArray(res?.data) ? res.data : FALLBACK_MEDIA_ITEMS);
    } catch {
      setItems(FALLBACK_MEDIA_ITEMS);
    } finally {
      setLoading(false);
    }
  }, [businessId]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        (item.title || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q) ||
        (item.file_name || '').toLowerCase().includes(q)
      );
    });
  }, [items, activeCategory, searchQuery]);

  const handleCopy = (item) => {
    navigator.clipboard?.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Xử lý kéo-thả / chọn nhiều ảnh từ máy
  const handleFilesSelected = (fileList) => {
    const rawFiles = Array.from(fileList || []);
    const accepted = [];
    const errors = [];

    for (const file of rawFiles) {
      if (!ALLOWED_MIMES.includes(file.type)) {
        errors.push(t('dashboard.media.messages.invalidMime', { name: file.name }));
        continue;
      }
      if (file.size > MAX_BYTES) {
        errors.push(t('dashboard.media.messages.exceedSize', { name: file.name }));
        continue;
      }
      const baseTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        title: baseTitle || t('dashboard.media.messages.uploadedDefaultTitle'),
      });
    }

    if (errors.length > 0) {
      notify('error', errors.join(' '));
    }
    if (accepted.length > 0) {
      setQueuedFiles((prev) => [...prev, ...accepted]);
    }
  };

  const closeUploadModal = () => {
    queuedFiles.forEach((q) => URL.revokeObjectURL(q.previewUrl));
    setQueuedFiles([]);
    setShowUploadModal(false);
  };

  const handleConfirmUploadAll = async () => {
    if (queuedFiles.length === 0 || isUploading) return;
    setIsUploading(true);

    try {
      const createdList = [];
      for (const q of queuedFiles) {
        const res = await mediaApi.uploadFile({
          file: q.file,
          title: q.title,
          category: uploadCategory,
          businessId,
        });
        if (res?.data) {
          createdList.push(res.data);
        }
      }

      setItems((prev) => {
        const existingIds = new Set(createdList.map((x) => x.id));
        return [...createdList, ...prev.filter((x) => !existingIds.has(x.id))];
      });
      notify(
        'success',
        t('dashboard.media.messages.uploadSuccessCount', { count: createdList.length })
      );
      closeUploadModal();
    } catch (err) {
      notify('error', err?.message || t('dashboard.media.messages.uploadError'));
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmitUrl = async (e) => {
    e.preventDefault();
    const cleanUrl = urlForm.url.trim();
    if (!cleanUrl || !/^https?:\/\/.+/i.test(cleanUrl)) {
      notify('error', t('dashboard.media.messages.invalidUrl'));
      return;
    }

    setIsSavingUrl(true);
    try {
      const res = await mediaApi.addByUrl({
        url: cleanUrl,
        title: urlForm.title.trim() || t('dashboard.media.messages.urlDefaultTitle'),
        category: urlForm.category,
        businessId,
      });

      if (res?.data) {
        setItems((prev) => [res.data, ...prev.filter((x) => x.id !== res.data.id)]);
      }
      setUrlForm({ url: '', title: '', category: currentIndustry });
      setShowUrlModal(false);
      notify('success', t('dashboard.media.messages.urlSuccess'));
    } catch (err) {
      notify('error', err?.message || t('dashboard.media.messages.urlError'));
    } finally {
      setIsSavingUrl(false);
    }
  };

  const handleConfirmDelete = async (item) => {
    setDeletingId(item.id);
    try {
      if (!String(item.id).startsWith('fallback-')) {
        await mediaApi.remove(item.id);
      }
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      setConfirmDeleteId(null);
      notify('success', t('dashboard.media.messages.deleteSuccess', { title: item.title }));
    } catch (err) {
      notify('error', err?.message || t('dashboard.media.messages.deleteError'));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header & 2 Nút hành động chính */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="min-w-[260px] flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {t('dashboard.media.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {t('dashboard.media.subtitlePrefix')} (<code className="text-sky-400">/uploads</code>){' '}
            {t('dashboard.media.subtitleMid')} <code className="text-sky-400">Builder Studio</code>{' '}
            & <code className="text-sky-400">{t('dashboard.media.brandLogoCode')}</code>.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setUploadCategory(currentIndustry);
              setShowUploadModal(true);
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-teal-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-teal-950/50 transition-colors hover:bg-teal-400 cursor-pointer"
          >
            <UploadCloud className="h-4 w-4 shrink-0" />
            <span>{t('dashboard.media.uploadBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setUrlForm((prev) => ({ ...prev, category: currentIndustry }));
              setShowUrlModal(true);
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-500 hover:bg-slate-800 cursor-pointer"
          >
            <Link2 className="h-4 w-4 shrink-0 text-sky-400" />
            <span>{t('dashboard.media.addUrlBtn')}</span>
          </button>
        </div>
      </div>

      {/* Thông báo phản hồi */}
      {feedback && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
            feedback.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-300'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Thanh công cụ: Bộ lọc Ngành nghề + Ô tìm kiếm */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {MEDIA_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-950/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {translateMediaCategory(cat.id)}
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('dashboard.media.searchPlaceholder')}
            className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2 pl-9 pr-8 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-200 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Lưới Thẻ Ảnh */}
      {loading ? (
        <div className="flex h-64 items-center justify-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin text-sky-400" />
          <span>{t('dashboard.media.loading')}</span>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-8 text-center">
          <ImageIcon className="h-10 w-10 text-slate-600" />
          <p className="mt-3 text-sm font-semibold text-slate-300">{t('dashboard.media.emptyTitle')}</p>
          <p className="mt-1 text-xs text-slate-500">
            {t('dashboard.media.emptyDesc')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => {
            const isCopied = copiedId === item.id;
            const isConfirming = confirmDeleteId === item.id;
            const isDeleting = deletingId === item.id;

            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 transition-colors hover:border-slate-700"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-800">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-3 right-3 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase backdrop-blur-md ${
                      item.source_type === 'upload'
                        ? 'bg-teal-500/90 text-slate-950'
                        : 'bg-slate-950/80 text-slate-200'
                    }`}
                  >
                    {item.source_type === 'upload'
                      ? t('dashboard.media.badgeUpload')
                      : t('dashboard.media.badgeUrl')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-sky-400">
                      {translateMediaCategory(item.category)}
                    </span>
                    <div className="mt-1.5 line-clamp-1 text-sm font-semibold text-white" title={item.title}>
                      {item.title}
                    </div>
                  </div>

                  {/* Cụm nút: Sao chép URL & Xóa ảnh (có bước xác nhận) */}
                  {isConfirming ? (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs">
                      <span className="font-medium text-red-200">
                        {t('dashboard.media.confirmDelete')}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-slate-700 cursor-pointer"
                        >
                          {t('common.cancel')}
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => handleConfirmDelete(item)}
                          className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-red-500 disabled:opacity-50 cursor-pointer"
                        >
                          {isDeleting ? t('common.deleting') : t('common.delete')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(item)}
                        className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500 hover:text-white cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span className="truncate text-emerald-400">
                              {t('dashboard.media.copiedUrl')}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{t('dashboard.media.copyUrl')}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        title={t('dashboard.media.deleteTooltip')}
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-red-500/60 hover:bg-red-950/40 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 1: + TẢI ẢNH TỪ MÁY (Kéo-thả, chọn nhiều ảnh + Preview) */}
      {/* ===================================================================== */}
      {showUploadModal && (
        <div
          onClick={closeUploadModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <h3 className="m-0 text-base font-bold text-white">
                {t('dashboard.media.uploadModal.title')}
              </h3>
              <button
                type="button"
                onClick={closeUploadModal}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragOver(false);
                  handleFilesSelected(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors cursor-pointer ${
                  isDragOver
                    ? 'border-teal-400 bg-teal-500/10'
                    : 'border-slate-700 bg-slate-900/60 hover:border-slate-500'
                }`}
              >
                <UploadCloud className="h-10 w-10 text-teal-400" />
                <p className="mt-2 text-sm font-semibold text-white">
                  {t('dashboard.media.uploadModal.dropTitle')}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {t('dashboard.media.uploadModal.dropSub')}
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,.gif,image/jpeg,image/png,image/webp,image/gif"
                  onChange={(e) => {
                    handleFilesSelected(e.target.files);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="font-medium text-slate-300">
                  {t('dashboard.media.uploadModal.assignCategory')}
                </span>
                <select
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                >
                  {MEDIA_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {translateMediaCategory(c.id)}
                    </option>
                  ))}
                </select>
              </div>

              {queuedFiles.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-slate-300">
                    {t('dashboard.media.uploadModal.previewQueueCount', {
                      count: queuedFiles.length,
                    })}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {queuedFiles.map((q) => (
                      <div
                        key={q.id}
                        className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-2.5"
                      >
                        <img
                          src={q.previewUrl}
                          alt={q.title}
                          className="h-14 w-16 shrink-0 rounded-lg object-cover bg-slate-800"
                        />
                        <div className="flex-1 min-w-0">
                          <input
                            type="text"
                            value={q.title}
                            onChange={(e) =>
                              setQueuedFiles((prev) =>
                                prev.map((item) =>
                                  item.id === q.id ? { ...item, title: e.target.value } : item
                                )
                              )
                            }
                            className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white focus:border-blue-500 focus:outline-none"
                          />
                          <div className="mt-1 text-[10px] text-slate-500">
                            {(q.file.size / 1024).toFixed(0)} KB
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(q.previewUrl);
                            setQueuedFiles((prev) => prev.filter((item) => item.id !== q.id));
                          }}
                          className="rounded p-1 text-slate-400 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 bg-slate-900/40 px-5 py-3.5">
              <button
                type="button"
                onClick={closeUploadModal}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                {t('common.cancel')}
              </button>
              <button
                type="button"
                disabled={queuedFiles.length === 0 || isUploading}
                onClick={handleConfirmUploadAll}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-teal-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-teal-400 disabled:opacity-40 cursor-pointer"
              >
                {isUploading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>
                  {isUploading
                    ? t('dashboard.media.uploadModal.uploading')
                    : t('dashboard.media.uploadModal.uploadCountBtn', {
                        count: queuedFiles.length,
                      })}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 2: + THÊM TỪ URL */}
      {/* ===================================================================== */}
      {showUrlModal && (
        <div
          onClick={() => setShowUrlModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmitUrl}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <h3 className="m-0 text-base font-bold text-white">
                {t('dashboard.media.urlModal.title')}
              </h3>
              <button
                type="button"
                onClick={() => setShowUrlModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <label className="flex flex-col gap-1.5 text-xs">
                <span className="font-medium text-slate-300">
                  {t('dashboard.media.urlModal.urlLabel')}
                </span>
                <input
                  type="url"
                  required
                  value={urlForm.url}
                  onChange={(e) => setUrlForm({ ...urlForm, url: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-medium text-slate-300">
                    {t('dashboard.media.urlModal.titleLabel')}
                  </span>
                  <input
                    type="text"
                    required
                    value={urlForm.title}
                    onChange={(e) => setUrlForm({ ...urlForm, title: e.target.value })}
                    placeholder={t('dashboard.media.urlModal.titlePlaceholder')}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-medium text-slate-300">
                    {t('dashboard.media.urlModal.industryLabel')}
                  </span>
                  <select
                    value={urlForm.category}
                    onChange={(e) => setUrlForm({ ...urlForm, category: e.target.value })}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                  >
                    {MEDIA_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {translateMediaCategory(c.id)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {urlForm.url && /^https?:\/\/.+/i.test(urlForm.url) && (
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                  <img src={urlForm.url} alt={t('common.preview')} className="h-44 w-full object-cover" />
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 bg-slate-900/40 px-5 py-3.5">
              <button
                type="button"
                onClick={() => setShowUrlModal(false)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                disabled={isSavingUrl}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-40 cursor-pointer"
              >
                {isSavingUrl && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{t('dashboard.media.urlModal.saveToLibrary')}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
