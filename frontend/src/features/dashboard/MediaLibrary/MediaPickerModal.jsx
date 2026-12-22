import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Search,
  UploadCloud,
  Link2,
  Image as ImageIcon,
  Check,
  Loader2,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import {
  mediaApi,
  MEDIA_CATEGORIES,
  FALLBACK_MEDIA_ITEMS,
} from '../../../api/mediaApi.js';
import { useBuilderStore } from '../../builder/store/useBuilderStore.js';
import { useModalEscape } from '../../../shared/hooks/useModalEscape.js';
import { useTranslation } from '../../../i18n/index.js';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

/**
 * <MediaPickerModal /> — Component dùng chung cho RightInspector (Builder Studio) và BusinessProfile (Logo)
 * Cho phép:
 * 1. Duyệt, lọc theo ngành nghề & tìm kiếm ảnh trong MySQL
 * 2. Kéo-thả hoặc chọn nhiều ảnh từ máy tính (có preview trước khi upload) và chọn ngay sau khi tải lên
 * 3. Dán nhanh đường dẫn Image URL ngoài và lưu vào MySQL
 */
export default function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  defaultCategory = 'all',
  initialTab = 'library',
  modalTitle,
}) {
  const { t } = useTranslation();
  const resolvedModalTitle = modalTitle || t('dashboard.media.picker.defaultTitle');
  const translateMediaCategory = useCallback(
    (catId) => {
      const normalized = catId || 'general';
      if (normalized === 'salon') return t('common.industries.salonShort');
      return t(`common.industries.${normalized}`);
    },
    [t]
  );
  const businessId = useBuilderStore((s) => s.businessId);
  const businessIndustry = useBuilderStore((s) => s.business?.industry || 'restaurant');

  const [activeTab, setActiveTab] = useState(initialTab); // 'library' | 'upload' | 'url'
  const [categoryFilter, setCategoryFilter] = useState(defaultCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // State cho Tab Upload nhiều ảnh từ máy
  const [queuedFiles, setQueuedFiles] = useState([]); // [{ id, file, previewUrl, title }]
  const [uploadCategory, setUploadCategory] = useState(businessIndustry);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  // State cho Tab Thêm từ URL
  const [externalUrl, setExternalUrl] = useState('');
  const [externalTitle, setExternalTitle] = useState('');
  const [externalCategory, setExternalCategory] = useState(businessIndustry);
  const [isSavingUrl, setIsSavingUrl] = useState(false);

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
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
    if (isOpen) {
      setActiveTab(initialTab || 'library');
      setSelectedItem(null);
      setErrorMsg('');
      fetchMedia();
    }
  }, [isOpen, initialTab, fetchMedia]);

  // Dọn dẹp ObjectURL preview khi đóng modal
  useEffect(() => {
    if (!isOpen && queuedFiles.length > 0) {
      queuedFiles.forEach((q) => URL.revokeObjectURL(q.previewUrl));
      setQueuedFiles([]);
    }
  }, [isOpen, queuedFiles]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        (item.title || '').toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q)
      );
    });
  }, [items, categoryFilter, searchQuery]);

  const enqueueFiles = (fileList) => {
    setErrorMsg('');
    const incoming = Array.from(fileList || []);
    const validEntries = [];
    const errors = [];

    for (const file of incoming) {
      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        errors.push(t('dashboard.media.messages.invalidMime', { name: file.name }));
        continue;
      }
      if (file.size > MAX_SIZE_BYTES) {
        errors.push(t('dashboard.media.messages.exceedSize', { name: file.name }));
        continue;
      }
      const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      validEntries.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        title: cleanTitle || t('dashboard.media.messages.uploadedDefaultTitle'),
      });
    }

    if (errors.length > 0) {
      setErrorMsg(errors.join(' '));
    }
    if (validEntries.length > 0) {
      setQueuedFiles((prev) => [...prev, ...validEntries]);
    }
  };

  const removeQueuedFile = (id) => {
    setQueuedFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleUploadAndSelect = async () => {
    if (queuedFiles.length === 0 || isUploading) return;
    setIsUploading(true);
    setErrorMsg('');

    try {
      const uploadedRecords = [];
      for (const entry of queuedFiles) {
        const res = await mediaApi.uploadFile({
          file: entry.file,
          title: entry.title,
          category: uploadCategory,
          businessId,
        });
        if (res?.data) {
          uploadedRecords.push(res.data);
        }
      }

      queuedFiles.forEach((q) => URL.revokeObjectURL(q.previewUrl));
      setQueuedFiles([]);

      if (uploadedRecords.length > 0) {
        const firstUploaded = uploadedRecords[0];
        onSelect?.(firstUploaded.url, firstUploaded);
        onClose?.();
      }
    } catch (err) {
      setErrorMsg(err?.message || t('dashboard.media.messages.uploadError'));
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddUrlAndSelect = async (e) => {
    e.preventDefault();
    const cleanUrl = externalUrl.trim();
    if (!cleanUrl || !/^https?:\/\/.+/i.test(cleanUrl)) {
      setErrorMsg(t('dashboard.media.messages.invalidUrl'));
      return;
    }

    setIsSavingUrl(true);
    setErrorMsg('');
    try {
      const defaultUrlTitle = t('dashboard.media.messages.urlDefaultTitle');
      const res = await mediaApi.addByUrl({
        url: cleanUrl,
        title: externalTitle.trim() || defaultUrlTitle,
        category: externalCategory,
        businessId,
      });
      const created = res?.data || { url: cleanUrl, title: externalTitle || defaultUrlTitle };
      setExternalUrl('');
      setExternalTitle('');
      onSelect?.(created.url, created);
      onClose?.();
    } catch (err) {
      setErrorMsg(err?.message || t('dashboard.media.messages.urlError'));
    } finally {
      setIsSavingUrl(false);
    }
  };

  useModalEscape(Boolean(isOpen), onClose);

  if (!isOpen) return null;

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-sky-400">
              <ImageIcon className="h-4 w-4" />
            </div>
            <div>
              <h3 className="m-0 text-sm font-bold text-white">{resolvedModalTitle}</h3>
              <p className="m-0 text-[11px] text-slate-400">
                {t('dashboard.media.picker.subtitle')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Chuyển Tab: Thư viện | + Tải ảnh từ máy | + Thêm từ URL */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/90 bg-slate-900/50 px-5 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('library')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'library'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>{t('dashboard.media.picker.tabLibrary', { count: items.length })}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'upload'
                ? 'bg-teal-500 text-slate-950 shadow'
                : 'border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
            }`}
          >
            <UploadCloud className="h-3.5 w-3.5" />
            <span>{t('dashboard.media.picker.tabUpload')}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'url'
                ? 'bg-indigo-600 text-white shadow'
                : 'border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>{t('dashboard.media.picker.tabUrl')}</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mx-5 mt-3 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Nội dung chính theo Tab */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'library' && (
            <div className="space-y-4">
              {/* Bộ lọc ngành nghề + Ô tìm kiếm */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {MEDIA_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryFilter(cat.id)}
                      className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        categoryFilter === cat.id
                          ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/40 font-semibold'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {translateMediaCategory(cat.id)}
                    </button>
                  ))}
                </div>

                <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('dashboard.media.picker.searchPlaceholder')}
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {loading ? (
                <div className="flex h-52 items-center justify-center gap-2 text-xs text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
                  <span>{t('dashboard.media.picker.loading')}</span>
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="flex h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 text-xs text-slate-500">
                  <p>{t('dashboard.media.picker.empty')}</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
                  {filteredItems.map((item) => {
                    const isPicked = selectedItem?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedItem(item)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedItem(item);
                          }
                        }}
                        onDoubleClick={() => {
                          onSelect?.(item.url, item);
                          onClose?.();
                        }}
                        className={`group relative overflow-hidden rounded-xl border bg-slate-900/70 transition-all cursor-pointer ${
                          isPicked
                            ? 'border-blue-500 ring-2 ring-blue-500/50'
                            : 'border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="relative h-28 w-full overflow-hidden bg-slate-800">
                          <img
                            src={item.url}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          {isPicked && (
                            <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white shadow">
                              <Check className="h-3.5 w-3.5" />
                            </div>
                          )}
                        </div>
                        <div className="p-2.5">
                          <div className="truncate text-xs font-semibold text-slate-100">{item.title}</div>
                          <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                            <span className="text-sky-400">{translateMediaCategory(item.category)}</span>
                            <span className="uppercase">{item.source_type === 'upload' ? 'Upload' : 'URL'}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="space-y-4">
              {/* Vùng kéo thả file */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingOver(true);
                }}
                onDragLeave={() => setIsDraggingOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingOver(false);
                  enqueueFiles(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors cursor-pointer ${
                  isDraggingOver
                    ? 'border-teal-400 bg-teal-500/10'
                    : 'border-slate-700 bg-slate-900/50 hover:border-slate-500 hover:bg-slate-900'
                }`}
              >
                <UploadCloud className="h-9 w-9 text-teal-400" />
                <p className="mt-2.5 text-sm font-semibold text-white">
                  {t('dashboard.media.picker.dropTitle')}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {t('dashboard.media.picker.dropSub')}
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,.gif,image/jpeg,image/png,image/webp,image/gif"
                  onChange={(e) => {
                    enqueueFiles(e.target.files);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </div>

              {/* Chọn danh mục cho đợt tải lên */}
              <div className="flex items-center gap-3 text-xs">
                <span className="font-medium text-slate-300">
                  {t('dashboard.media.picker.categoryLabel')}
                </span>
                <select
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                >
                  {MEDIA_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {translateMediaCategory(c.id)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Danh sách ảnh chờ tải lên (Preview) */}
              {queuedFiles.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {queuedFiles.map((q) => (
                    <div
                      key={q.id}
                      className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-2.5"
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
                          placeholder={t('dashboard.media.picker.titleInputPlaceholder')}
                          className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white focus:border-blue-500 focus:outline-none"
                        />
                        <div className="mt-1 text-[10px] text-slate-500">
                          {(q.file.size / 1024).toFixed(0)} KB
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeQueuedFile(q.id)}
                        className="rounded p-1.5 text-slate-400 hover:bg-red-500/15 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'url' && (
            <form id="modal-add-url-form" onSubmit={handleAddUrlAndSelect} className="mx-auto max-w-xl space-y-4">
              <label className="flex flex-col gap-1.5 text-xs">
                <span className="font-medium text-slate-300">
                  {t('dashboard.media.urlModal.urlLabel')}
                </span>
                <input
                  type="url"
                  required
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-medium text-slate-300">
                    {t('dashboard.media.picker.imageTitleLabel')}
                  </span>
                  <input
                    type="text"
                    value={externalTitle}
                    onChange={(e) => setExternalTitle(e.target.value)}
                    placeholder={t('dashboard.media.picker.imageTitlePlaceholder')}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-medium text-slate-300">
                    {t('dashboard.media.urlModal.industryLabel')}
                  </span>
                  <select
                    value={externalCategory}
                    onChange={(e) => setExternalCategory(e.target.value)}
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

              {externalUrl && /^https?:\/\/.+/i.test(externalUrl) && (
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                  <img src={externalUrl} alt={t('common.preview')} className="h-44 w-full object-cover" />
                </div>
              )}
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800 bg-slate-900/40 px-4 py-3 sm:px-5 sm:py-3.5">
          <span className="min-w-0 text-[11px] text-slate-400">
            {activeTab === 'library'
              ? selectedItem
                ? t('dashboard.media.picker.selectedHint', { title: selectedItem.title })
                : t('dashboard.media.picker.doubleClickHint')
              : activeTab === 'upload'
                ? t('dashboard.media.picker.readyToUploadCount', { count: queuedFiles.length })
                : t('dashboard.media.picker.urlFooterHint')}
          </span>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              {t('common.close')}
            </button>

            {activeTab === 'library' && (
              <button
                type="button"
                disabled={!selectedItem}
                onClick={() => {
                  if (!selectedItem) return;
                  onSelect?.(selectedItem.url, selectedItem);
                  onClose?.();
                }}
                className="whitespace-nowrap rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow hover:bg-blue-500 disabled:opacity-40 cursor-pointer"
              >
                {t('dashboard.media.picker.useImageBtn')}
              </button>
            )}

            {activeTab === 'upload' && (
              <button
                type="button"
                disabled={queuedFiles.length === 0 || isUploading}
                onClick={handleUploadAndSelect}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-teal-500 px-5 py-2 text-xs font-bold text-slate-950 shadow hover:bg-teal-400 disabled:opacity-40 cursor-pointer"
              >
                {isUploading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>
                  {isUploading
                    ? t('dashboard.media.uploadModal.uploading')
                    : t('dashboard.media.picker.uploadAndSelectBtn')}
                </span>
              </button>
            )}

            {activeTab === 'url' && (
              <button
                type="submit"
                form="modal-add-url-form"
                disabled={isSavingUrl}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow hover:bg-indigo-500 disabled:opacity-40 cursor-pointer"
              >
                {isSavingUrl && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{t('dashboard.media.picker.saveAndSelectBtn')}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
