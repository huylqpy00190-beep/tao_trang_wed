import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  X,
  Wand2,
  ExternalLink,
  MoreVertical,
  Copy,
  Settings2,
  Trash2,
  FileText,
  Clock,
  Globe,
  Loader2,
  CheckCircle2,
  AlertCircle,
  LayoutTemplate,
  FilePlus2,
  Sparkles,
  Camera,
} from 'lucide-react';
import { builderApi } from '../../../api/builderApi.js';
import { useBuilderStore } from '../../builder/store/useBuilderStore.js';
import {
  RESTAURANT_FULL_PRESETS,
  buildPresetPageAst,
} from '../../builder/store/restaurantPresets.js';
import WebsiteCoverPicker, {
  WEBSITE_COVER_PRESETS,
} from '../components/WebsiteCoverPicker.jsx';
import { useModalEscape } from '../../../shared/hooks/useModalEscape.js';

const TEMPLATE_GALLERY_ITEMS = RESTAURANT_FULL_PRESETS.map((preset) => ({
  id: preset.id,
  title: preset.shortTitle || preset.name,
  category: preset.category || 'Nhà hàng · 11 Khối',
  themeMode: preset.themeMode || 'light',
  globalConfig: preset.globalConfig || {},
  thumbnail: preset.thumbnail,
  preset,
}));

const DEFAULT_FALLBACK_WEBSITES = RESTAURANT_FULL_PRESETS.map((preset, index) => ({
  id: index === 0 ? 'web-default' : `web-preset-${index + 1}`,
  business_id: 'biz-default',
  name: preset.name,
  subdomain: slugifySubdomain(preset.shortTitle || preset.name),
  status: 'published',
  published_version: 'v1.0.0',
  page_count: 1,
  thumbnail_url: preset.thumbnail,
  global_config: preset.globalConfig,
  updated_at: new Date().toISOString(),
}));

function slugifySubdomain(input = '') {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function formatUpdatedTime(isoStr) {
  if (!isoStr) return 'Vừa cập nhật';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return 'Vừa cập nhật';
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function MyWebsites() {
  const navigate = useNavigate();
  const businessId = useBuilderStore((s) => s.businessId);
  const activeWebsiteId = useBuilderStore((s) => s.websiteId);
  const setActiveWebsiteMeta = useBuilderStore((s) => s.setActiveWebsiteMeta);
  const setWebsitesList = useBuilderStore((s) => s.setWebsitesList);

  const [websites, setWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'published' | 'draft'
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [duplicatingId, setDuplicatingId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // Modal Tạo Website Mới
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createMode, setCreateMode] = useState('blank'); // 'blank' | 'template'
  const [selectedTemplateId, setSelectedTemplateId] = useState(TEMPLATE_GALLERY_ITEMS[0].id);
  const [newSiteName, setNewSiteName] = useState('');
  const [newSubdomain, setNewSubdomain] = useState('');
  const [subdomainTouched, setSubdomainTouched] = useState(false);
  const [newThumbnailUrl, setNewThumbnailUrl] = useState(WEBSITE_COVER_PRESETS[0].url);
  const [newThumbTouched, setNewThumbTouched] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Modal Cài đặt nhanh Tên / Subdomain / Thumbnail
  const [editingSite, setEditingSite] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    subdomain: '',
    status: 'draft',
    thumbnail_url: '',
  });
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Modal Xác nhận Xóa Website
  const [deletingSite, setDeletingSite] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useModalEscape(
    Boolean(showCreateModal || editingSite || deletingSite || openMenuId),
    () => {
      if (deletingSite) setDeletingSite(null);
      else if (editingSite) setEditingSite(null);
      else if (showCreateModal) setShowCreateModal(false);
      else if (openMenuId) setOpenMenuId(null);
    },
    { lockScroll: Boolean(showCreateModal || editingSite || deletingSite) }
  );

  const notify = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => {
      setFeedback((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  const fetchWebsites = useCallback(async () => {
    setLoading(true);
    try {
      const res = await builderApi.listWebsites(businessId);
      const list = Array.isArray(res?.data) ? res.data : DEFAULT_FALLBACK_WEBSITES;
      setWebsites(list);
      setWebsitesList?.(list);
    } catch {
      setWebsites(DEFAULT_FALLBACK_WEBSITES);
      setWebsitesList?.(DEFAULT_FALLBACK_WEBSITES);
    } finally {
      setLoading(false);
    }
  }, [businessId, setWebsitesList]);

  useEffect(() => {
    fetchWebsites();
  }, [fetchWebsites]);

  // Đóng menu 3 chấm khi click ra ngoài
  useEffect(() => {
    if (!openMenuId) return undefined;
    const close = () => setOpenMenuId(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [openMenuId]);

  const filteredWebsites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return websites.filter((site) => {
      if (statusFilter !== 'all' && site.status !== statusFilter) return false;
      if (!q) return true;
      return (
        (site.name || '').toLowerCase().includes(q) ||
        (site.subdomain || '').toLowerCase().includes(q)
      );
    });
  }, [websites, statusFilter, searchQuery]);

  // Xử lý Mở Modal Tạo Website Mới
  const handleOpenCreateModal = () => {
    const defaultTpl = TEMPLATE_GALLERY_ITEMS[0];
    setNewSiteName('');
    setNewSubdomain('');
    setSubdomainTouched(false);
    setCreateMode('template');
    setSelectedTemplateId(defaultTpl.id);
    setNewThumbnailUrl(defaultTpl.thumbnail);
    setNewThumbTouched(false);
    setShowCreateModal(true);
  };

  const handleSelectCreateMode = (mode) => {
    setCreateMode(mode);
    if (!newThumbTouched) {
      if (mode === 'template') {
        const chosen =
          TEMPLATE_GALLERY_ITEMS.find((t) => t.id === selectedTemplateId) ||
          TEMPLATE_GALLERY_ITEMS[0];
        setNewThumbnailUrl(chosen.thumbnail);
      } else {
        setNewThumbnailUrl(WEBSITE_COVER_PRESETS[0].url);
      }
    }
  };

  const handleSelectTemplateCard = (tpl) => {
    setSelectedTemplateId(tpl.id);
    if (!newThumbTouched) {
      setNewThumbnailUrl(tpl.thumbnail);
    }
  };

  const handleNameInput = (val) => {
    setNewSiteName(val);
    if (!subdomainTouched) {
      setNewSubdomain(slugifySubdomain(val));
    }
  };

  const handleCreateWebsite = async (e) => {
    e.preventDefault();
    const cleanName = newSiteName.trim();
    const cleanSub = slugifySubdomain(newSubdomain || cleanName);

    if (!cleanName || !cleanSub) {
      notify('error', 'Vui lòng nhập đầy đủ Tên website và Subdomain hợp lệ.');
      return;
    }

    setIsCreating(true);
    try {
      let initialPages = undefined;
      let chosenGlobalConfig = undefined;
      const chosenThumb = newThumbnailUrl.trim() || null;

      if (createMode === 'template') {
        const chosenTpl =
          TEMPLATE_GALLERY_ITEMS.find((t) => t.id === selectedTemplateId) ||
          TEMPLATE_GALLERY_ITEMS[0];
        chosenGlobalConfig = chosenTpl.globalConfig;
        initialPages = [
          {
            name: 'Home',
            slug: '/',
            root_node_id: 'root',
            nodes_json: buildPresetPageAst(chosenTpl.preset),
          },
        ];
      }

      const res = await builderApi.createWebsite({
        businessId,
        name: cleanName,
        subdomain: cleanSub,
        templateId: createMode === 'blank' ? 'blank' : selectedTemplateId,
        thumbnail_url: chosenThumb,
        global_config: chosenGlobalConfig,
        initialPages,
      });

      const created = res?.data;
      setShowCreateModal(false);

      if (created?.id) {
        setActiveWebsiteMeta?.(created);
        navigate(`/builder/${created.id}`);
      } else {
        await fetchWebsites();
      }
    } catch (err) {
      notify('error', err?.message || 'Không thể tạo website mới (kiểm tra trùng Subdomain).');
    } finally {
      setIsCreating(false);
    }
  };

  // Xử lý Nhân bản Website
  const handleDuplicate = async (site) => {
    setOpenMenuId(null);
    setDuplicatingId(site.id);
    try {
      const res = await builderApi.duplicateWebsite(site.id);
      if (res?.data) {
        const nextList = [res.data, ...websites];
        setWebsites(nextList);
        setWebsitesList?.(nextList);
        notify('success', res.message || `Đã nhân bản "${site.name}" thành công!`);
      }
    } catch (err) {
      notify('error', err?.message || 'Không thể nhân bản website.');
    } finally {
      setDuplicatingId(null);
    }
  };

  // Xử lý Mở & Lưu Cài đặt nhanh (PATCH /api/websites/:id)
  const openQuickSettings = (site) => {
    setOpenMenuId(null);
    setEditingSite(site);
    setEditForm({
      name: site.name || '',
      subdomain: site.subdomain || '',
      status: site.status || 'draft',
      thumbnail_url: site.thumbnail_url || '',
    });
  };

  const handleSaveQuickSettings = async (e) => {
    e.preventDefault();
    if (!editingSite) return;
    const cleanSub = slugifySubdomain(editForm.subdomain);
    if (!editForm.name.trim() || !cleanSub) {
      notify('error', 'Tên website và Subdomain không được để trống.');
      return;
    }

    setIsSavingEdit(true);
    try {
      const res = await builderApi.patchWebsite(editingSite.id, {
        name: editForm.name.trim(),
        subdomain: cleanSub,
        status: editForm.status,
        thumbnail_url: editForm.thumbnail_url.trim() || null,
      });

      if (res?.data) {
        const nextList = websites.map((w) => (w.id === editingSite.id ? res.data : w));
        setWebsites(nextList);
        setWebsitesList?.(nextList);
        if (activeWebsiteId === editingSite.id) {
          setActiveWebsiteMeta?.(res.data);
        }
      }
      setEditingSite(null);
      notify('success', 'Đã cập nhật hình đại diện & cài đặt website thành công.');
    } catch (err) {
      notify('error', err?.message || 'Không thể cập nhật thông tin website.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  // Xử lý Xóa Website
  const handleConfirmDelete = async () => {
    if (!deletingSite) return;
    setIsDeleting(true);
    try {
      await builderApi.deleteWebsite(deletingSite.id);
      const remaining = websites.filter((w) => w.id !== deletingSite.id);
      setWebsites(remaining);
      setWebsitesList?.(remaining);

      if (activeWebsiteId === deletingSite.id && remaining[0]) {
        setActiveWebsiteMeta?.(remaining[0]);
      }

      notify('success', `Đã xóa website "${deletingSite.name}".`);
      setDeletingSite(null);
    } catch (err) {
      notify('error', err?.message || 'Không thể xóa website.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header & Nút + Tạo Website mới */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-white">Website của tôi</h1>
            <span className="rounded-full bg-blue-600/20 px-2.5 py-0.5 text-xs font-bold text-sky-400">
              {websites.length} dự án
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            Quản lý, nhân bản, cấu hình Subdomain và mở trình thiết kế kéo-thả riêng biệt cho từng Website lưu trong MySQL.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-teal-950/50 transition-all hover:from-teal-400 hover:to-emerald-400 cursor-pointer"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span className="whitespace-nowrap">Tạo Website mới</span>
        </button>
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

      {/* Thanh Lọc Trạng Thái & Tìm Kiếm */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'Tất cả Website' },
            { id: 'published', label: 'Đã xuất bản' },
            { id: 'draft', label: 'Bản nháp' },
          ].map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-950/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {tab.label}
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
            placeholder="Tìm tên website hoặc subdomain..."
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

      {/* Lưới Grid Cards Website */}
      {loading ? (
        <div className="flex h-64 items-center justify-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin text-sky-400" />
          <span>Đang tải danh sách Website từ MySQL...</span>
        </div>
      ) : filteredWebsites.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-8 text-center">
          <Globe className="h-11 w-11 text-slate-600" />
          <p className="mt-3 text-base font-bold text-slate-200">Chưa có website nào phù hợp</p>
          <p className="mt-1 max-w-md text-xs text-slate-500">
            Bắt đầu tạo website đầu tiên của bạn từ Trang trắng hoặc chọn từ Kho Mẫu Giao Diện có sẵn.
          </p>
          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-teal-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-teal-400 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Tạo Website mới ngay</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 min-[1380px]:grid-cols-3">
          {filteredWebsites.map((site) => {
            const isPublished = site.status === 'published';
            const isDuplicating = duplicatingId === site.id;
            const isSelectedSite = activeWebsiteId === site.id;
            const liveHref = `/site/${site.subdomain}${isPublished ? '' : '?preview=1'}`;

            return (
              <div
                key={site.id}
                onClick={() => setActiveWebsiteMeta?.(site)}
                className={`group relative flex flex-col justify-between rounded-2xl border bg-slate-900/50 shadow-sm transition-all hover:shadow-xl cursor-pointer ${
                  isSelectedSite
                    ? 'border-sky-500/80 ring-2 ring-sky-500/20'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Ảnh Thumbnail + Badge Trạng thái, Phiên bản & Nút Đổi Hình Nhanh */}
                <div className="relative h-44 w-full overflow-hidden rounded-t-2xl bg-slate-800">
                  {site.thumbnail_url ? (
                    <img
                      src={site.thumbnail_url}
                      alt={site.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 text-slate-500">
                      <Globe className="h-10 w-10 text-slate-600" />
                      <span className="mt-1.5 font-mono text-[11px] text-slate-400">
                        /site/{site.subdomain}
                      </span>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />

                  {/* Cụm Badge góc trên */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md ${
                          isPublished
                            ? 'border-teal-400/40 bg-teal-500/20 text-teal-300'
                            : 'border-amber-400/40 bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isPublished ? 'bg-teal-400' : 'bg-amber-400'
                          }`}
                        />
                        {isPublished ? 'Đã xuất bản' : 'Bản nháp'}
                      </span>

                      {isSelectedSite && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/50 bg-sky-500/25 px-2.5 py-1 text-[10px] font-bold text-sky-200 backdrop-blur-md">
                          <CheckCircle2 className="h-3 w-3 text-sky-300" />
                          <span>Đang chọn</span>
                        </span>
                      )}
                    </div>

                    <span className="rounded-md border border-white/10 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300 backdrop-blur-md">
                      {site.published_version || 'v1.0.0'}
                    </span>
                  </div>

                  {/* Nút Đổi Hình Đại Diện 1 Chạm trực tiếp trên ảnh bìa */}
                  <button
                    type="button"
                    title="Đổi hình đại diện để dễ nhận biết"
                    onClick={(e) => {
                      e.stopPropagation();
                      openQuickSettings(site);
                    }}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-slate-950/80 px-2.5 py-1.5 text-[11px] font-bold text-slate-100 opacity-95 backdrop-blur-md transition-all hover:border-teal-400 hover:bg-slate-900 hover:text-teal-300 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5 text-teal-400" />
                    <span>Đổi hình</span>
                  </button>
                </div>

                {/* Thông tin Website */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        className="text-base font-bold leading-snug text-balance text-white"
                        title={site.name}
                      >
                        {site.name}
                      </h3>

                      {/* Nút Menu 3 chấm */}
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          title="Tùy chọn khác"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId((prev) => (prev === site.id ? null : site.id));
                          }}
                          className="rounded-lg border border-transparent p-1 text-slate-400 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white cursor-pointer"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>

                        {openMenuId === site.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 top-8 z-30 w-56 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 py-1.5 shadow-2xl"
                          >
                            <button
                              type="button"
                              onClick={() => openQuickSettings(site)}
                              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
                            >
                              <Camera className="h-3.5 w-3.5 text-teal-400" />
                              <span>Đổi hình đại diện & Tên</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDuplicate(site)}
                              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
                            >
                              <Copy className="h-3.5 w-3.5 text-sky-400" />
                              <span>Nhân bản Website</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => openQuickSettings(site)}
                              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
                            >
                              <Settings2 className="h-3.5 w-3.5 text-amber-400" />
                              <span>Cài đặt Subdomain / Trạng thái</span>
                            </button>

                            <div className="my-1 border-t border-slate-800" />

                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setDeletingSite(site);
                              }}
                              className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-red-400 hover:bg-red-950/50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>{isPublished ? 'Xóa Website' : 'Xóa bản nháp'}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <Link
                      to={liveHref}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-sky-400 hover:text-sky-300 no-underline"
                    >
                      <span>/site/{site.subdomain}</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5 text-slate-500" />
                        <span>{site.page_count ?? 1} trang</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-500" />
                        <span>{formatUpdatedTime(site.updated_at)}</span>
                      </span>
                    </div>
                  </div>

                  {/* Nút Thao tác trực tiếp: Mở Builder Studio & Xem trang */}
                  <div className="mt-5 flex flex-wrap items-stretch gap-2 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      disabled={isDuplicating}
                      title="Mở Builder Studio"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveWebsiteMeta?.(site);
                        navigate(`/builder/${site.id}`);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow transition-colors hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
                    >
                      {isDuplicating ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                          <span className="whitespace-nowrap">Đang nhân bản...</span>
                        </>
                      ) : (
                        <>
                          <Wand2 className="h-3.5 w-3.5 shrink-0" />
                          <span className="whitespace-nowrap">Mở Builder Studio</span>
                        </>
                      )}
                    </button>

                    <Link
                      to={liveHref}
                      target="_blank"
                      rel="noreferrer"
                      title="Xem trang"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white no-underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>Xem trang</span>
                    </Link>

                    <button
                      type="button"
                      title={isPublished ? 'Xóa website đã xuất bản' : 'Xóa bản nháp này'}
                      aria-label={isPublished ? 'Xóa website đã xuất bản' : 'Xóa bản nháp này'}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeletingSite(site);
                      }}
                      className="inline-flex shrink-0 items-center justify-center rounded-xl border border-red-500/40 bg-red-500/10 px-2.5 py-2.5 text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 1: + TẠO WEBSITE MỚI (Trang trắng hoặc Kho Mẫu + Chọn Hình Bìa) */}
      {/* ===================================================================== */}
      {showCreateModal && (
        <div
          onClick={() => setShowCreateModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateWebsite}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div>
                <h3 className="m-0 text-base font-bold text-white">Tạo Website Mới</h3>
                <p className="m-0 mt-0.5 text-xs text-slate-400">
                  Khởi tạo dự án độc lập với Subdomain, hình đại diện nhận biết và hệ thống trang riêng trong MySQL
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Nhập Tên & Subdomain */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-semibold text-slate-200">
                    Tên Website <span className="text-rose-400">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={newSiteName}
                    onChange={(e) => handleNameInput(e.target.value)}
                    placeholder="Ví dụ: Nhà hàng Hải Sản Biển Đông"
                    className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-semibold text-slate-200">
                    Subdomain định danh <span className="text-rose-400">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={newSubdomain}
                    onChange={(e) => {
                      setSubdomainTouched(true);
                      setNewSubdomain(slugifySubdomain(e.target.value));
                    }}
                    placeholder="haisan-biendong"
                    className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 font-mono text-sm text-sky-300 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                  />
                  <span className="text-[11px] text-slate-500">
                    Đường dẫn: <code className="text-sky-400">/site/{newSubdomain || 'subdomain'}</code>
                  </span>
                </label>
              </div>

              {/* Bộ chọn Hình đại diện nhận biết Website (Dùng chung cho cả Trang trắng & Kho Mẫu) */}
              <WebsiteCoverPicker
                value={newThumbnailUrl}
                onChange={(pickedUrl) => {
                  setNewThumbTouched(true);
                  setNewThumbnailUrl(pickedUrl);
                }}
                previewName={newSiteName}
                previewSubdomain={newSubdomain}
              />

              {/* Chọn Phương thức Khởi tạo: Trang trắng vs Kho Mẫu Giao diện */}
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Phương thức khởi tạo
                </span>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCreateMode('blank')}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      createMode === 'blank'
                        ? 'border-teal-400 bg-teal-500/10 ring-2 ring-teal-500/30'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <FilePlus2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
                    <div>
                      <div className="text-xs font-bold text-white">Tạo từ Trang trắng</div>
                      <div className="mt-1 text-[11px] leading-relaxed text-slate-400">
                        Khung Canvas rỗng để bạn tự kéo-thả từng khối từ đầu.
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectCreateMode('template')}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      createMode === 'template'
                        ? 'border-blue-500 bg-blue-600/15 ring-2 ring-blue-500/30'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <LayoutTemplate className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                    <div>
                      <div className="text-xs font-bold text-white">Kho Mẫu Giao diện có sẵn</div>
                      <div className="mt-1 text-[11px] leading-relaxed text-slate-400">
                        Nhân bản trọn bộ bố cục từ Header đến Footer chuẩn ngành.
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Danh sách Kho Mẫu Giao Diện khi chọn mode = 'template' */}
              {createMode === 'template' && (
                <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-sky-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Chọn Mẫu Giao Diện Khởi Tạo ({TEMPLATE_GALLERY_ITEMS.length} bộ mẫu)</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCreateModal(false);
                        navigate('/dashboard/templates');
                      }}
                      className="text-[11px] font-medium text-sky-400 underline hover:text-sky-300 cursor-pointer"
                    >
                      Mở Kho Mẫu Website đầy đủ →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {TEMPLATE_GALLERY_ITEMS.map((tpl) => {
                      const active = selectedTemplateId === tpl.id;
                      return (
                        <div
                          key={tpl.id}
                          onClick={() => handleSelectTemplateCard(tpl)}
                          className={`overflow-hidden rounded-xl border transition-all cursor-pointer ${
                            active
                              ? 'border-blue-500 bg-blue-950/30 ring-2 ring-blue-500/40'
                              : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                          }`}
                        >
                          <img
                            src={tpl.thumbnail}
                            alt={tpl.title}
                            className="h-20 w-full object-cover"
                          />
                          <div className="p-2.5">
                            <div className="text-[10px] font-semibold text-sky-400">{tpl.category}</div>
                            <div className="mt-0.5 line-clamp-1 text-xs font-bold text-white">
                              {tpl.title}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 bg-slate-900/40 px-6 py-4">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isCreating}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow hover:bg-teal-400 disabled:opacity-50 cursor-pointer"
              >
                {isCreating && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{isCreating ? 'Đang khởi tạo...' : 'Tạo & Mở Builder Studio'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 2: ĐỔI HÌNH ĐẠI DIỆN & CÀI ĐẶT NHANH WEBSITE (PATCH) */}
      {/* ===================================================================== */}
      {editingSite && (
        <div
          onClick={() => setEditingSite(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveQuickSettings}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div>
                <h3 className="m-0 text-base font-bold text-white">
                  Đổi hình đại diện & Cài đặt Website
                </h3>
                <p className="m-0 mt-0.5 text-xs text-slate-400">
                  Cập nhật hình bìa nhận diện, tên dự án và Subdomain cho &ldquo;{editingSite.name}&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSite(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 p-6">
              <WebsiteCoverPicker
                value={editForm.thumbnail_url}
                onChange={(pickedUrl) =>
                  setEditForm((prev) => ({ ...prev, thumbnail_url: pickedUrl }))
                }
                previewName={editForm.name}
                previewSubdomain={editForm.subdomain}
              />

              <label className="flex flex-col gap-1.5 text-xs">
                <span className="font-medium text-slate-300">Tên Website *</span>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-medium text-slate-300">Subdomain *</span>
                  <input
                    type="text"
                    required
                    value={editForm.subdomain}
                    onChange={(e) =>
                      setEditForm({ ...editForm, subdomain: slugifySubdomain(e.target.value) })
                    }
                    className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 font-mono text-sm text-sky-300 focus:border-blue-500 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs">
                  <span className="font-medium text-slate-300">Trạng thái</span>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="draft">Bản nháp (Draft)</option>
                    <option value="published">Đã xuất bản (Published)</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 bg-slate-900/40 px-6 py-4">
              <button
                type="button"
                onClick={() => setEditingSite(null)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isSavingEdit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
              >
                {isSavingEdit && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Lưu thay đổi</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 3: XÁC NHẬN XÓA WEBSITE */}
      {/* ===================================================================== */}
      {deletingSite && (
        <div
          onClick={() => setDeletingSite(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-red-500/30 bg-slate-950 p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3 text-red-400">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/15">
                <Trash2 className="h-5 w-5" />
              </div>
              <h3 className="m-0 text-base font-bold text-white">
                {deletingSite.status === 'published' ? 'Xóa vĩnh viễn Website?' : 'Xóa bản nháp?'}
              </h3>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {deletingSite.status === 'published' ? 'Bạn có chắc chắn muốn xóa website ' : 'Bạn có chắc chắn muốn xóa bản nháp '}
              <strong className="text-white">&ldquo;{deletingSite.name}&rdquo;</strong> (
              <code className="text-sky-400">/site/{deletingSite.subdomain}</code>)? Toàn bộ{' '}
              <strong>{deletingSite.page_count ?? 1} trang</strong> thiết kế bên trong sẽ bị xóa hoàn toàn khỏi MySQL và không thể khôi phục.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeletingSite(null)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Giữ lại
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-500 disabled:opacity-50 cursor-pointer"
              >
                {isDeleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{isDeleting ? 'Đang xóa...' : 'Xác nhận Xóa'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
