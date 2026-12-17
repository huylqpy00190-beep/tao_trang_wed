import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  Undo2,
  Redo2,
  Eye,
  Pencil,
  Save,
  Rocket,
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertCircle,
  UtensilsCrossed,
  Plus,
  BookmarkPlus,
} from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { RESTAURANT_FULL_PRESETS } from '../../store/restaurantPresets.js';
import { builderApi } from '../../../../api/builderApi.js';
import SaveAsTemplateModal from './SaveAsTemplateModal.jsx';

const VIEWPORT_OPTIONS = [
  { id: 'desktop', label: 'Desktop', widthHint: '1280px', icon: Monitor },
  { id: 'tablet', label: 'Tablet', widthHint: '768px', icon: Tablet },
  { id: 'mobile', label: 'Mobile', widthHint: '390px', icon: Smartphone },
];

export default function TopBar() {
  const websiteId = useBuilderStore((s) => s.websiteId);
  const websiteName = useBuilderStore((s) => s.websiteName);
  const subdomain = useBuilderStore((s) => s.subdomain);
  const setActiveWebsiteMeta = useBuilderStore((s) => s.setActiveWebsiteMeta);
  const pages = useBuilderStore((s) => s.pages);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const nodes = useBuilderStore((s) => s.nodes);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const viewport = useBuilderStore((s) => s.viewport);
  const setViewport = useBuilderStore((s) => s.setViewport);
  const zoom = useBuilderStore((s) => s.zoom);
  const setZoom = useBuilderStore((s) => s.setZoom);
  const isEditMode = useBuilderStore((s) => s.isEditMode);
  const setEditMode = useBuilderStore((s) => s.setEditMode);
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const pastCount = useBuilderStore((s) => s.history.past.length);
  const futureCount = useBuilderStore((s) => s.history.future.length);
  const isDirty = useBuilderStore((s) => s.isDirty);
  const markSaved = useBuilderStore((s) => s.markSaved);
  const markPageSaved = useBuilderStore((s) => s.markPageSaved);
  const applyRestaurantPreset = useBuilderStore((s) => s.applyRestaurantPreset);

  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showSaveTemplateModal, setShowSaveTemplateModal] = useState(false);
  const [publishedVersion, setPublishedVersion] = useState(null);
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', text: string }

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const currentPage = pages.find((p) => p.slug === activePageSlug) || { name: 'Home', slug: activePageSlug };

  // Nút Lưu: Gọi trực tiếp PUT /api/pages/:websiteId/:slug
  const handleSavePage = async () => {
    if (isSaving) return false;
    setIsSaving(true);
    try {
      await builderApi.savePageBySlug(websiteId, activePageSlug, {
        name: currentPage.name,
        nodes_json: nodes,
        root_node_id: rootNodeId,
      });
      markSaved();
      markPageSaved(activePageSlug);
      showToast('success', `Đã lưu trang "${currentPage.name}" thành công.`);
      return true;
    } catch (error) {
      showToast('error', error?.message || 'Không thể lưu lên MySQL (kiểm tra Backend API).');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // Nút Xuất bản: Đảm bảo lưu bản nháp mới nhất trước khi gọi POST /api/websites/:id/publish
  const handlePublishWebsite = async () => {
    if (isPublishing) return;
    setIsPublishing(true);
    try {
      if (isDirty) {
        await builderApi.savePageBySlug(websiteId, activePageSlug, {
          name: currentPage.name,
          nodes_json: nodes,
          root_node_id: rootNodeId,
        });
        markSaved();
        markPageSaved(activePageSlug);
      }

      const res = await builderApi.publishWebsite(websiteId);
      const version = res?.data?.published_version || 'v1.0.0';
      setPublishedVersion(version);
      setActiveWebsiteMeta({ status: 'published', published_version: version });
      showToast('success', res?.message || `Đã xuất bản website (${version})!`);
    } catch (error) {
      showToast('error', error?.message || 'Xuất bản thất bại (kiểm tra kết nối Backend).');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <header className="relative z-40 flex h-14 shrink-0 items-center justify-between border-b border-slate-800/90 bg-slate-950 px-4 select-none">
      {/* Left: Navigation, Active Website Name & Preset Selector */}
      <div className="flex items-center gap-2.5">
        <Link
          to="/dashboard/websites"
          title="Quay về danh sách Website của tôi"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white no-underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span className="hidden xl:inline">Website của tôi</span>
        </Link>

        <div className="hidden lg:flex flex-col max-w-[160px]">
          <span className="truncate text-xs font-bold text-white" title={websiteName}>
            {websiteName || subdomain}
          </span>
          <span className="truncate font-mono text-[10px] text-sky-400">/site/{subdomain}</span>
        </div>

        {/* Nút Tạo Trang Trống + Bộ Chọn 3 Mẫu Nhà Hàng Hoàn Chỉnh (Header -> Footer) */}
        <button
          type="button"
          onClick={() => {
            applyRestaurantPreset('blank');
            showToast('success', 'Đã mở trang trống mới (có thể Undo để quay lại).');
          }}
          className="inline-flex items-center gap-1 rounded-lg bg-teal-500 px-2.5 py-1.5 text-xs font-bold text-slate-950 shadow transition-colors hover:bg-teal-400 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Trang trống</span>
        </button>

        <div className="relative flex items-center">
          <UtensilsCrossed className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-teal-400" />
          <select
            defaultValue={RESTAURANT_FULL_PRESETS[0].id}
            onChange={(e) => {
              applyRestaurantPreset(e.target.value);
              const chosen = RESTAURANT_FULL_PRESETS.find((p) => p.id === e.target.value);
              if (chosen) showToast('success', `Đã nạp ${chosen.name}`);
            }}
            className="rounded-lg border border-teal-500/40 bg-slate-900 py-1.5 pl-8 pr-3 text-xs font-semibold text-teal-300 focus:border-teal-400 focus:outline-none cursor-pointer"
          >
            {RESTAURANT_FULL_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center: Undo/Redo + Viewport Switcher + Zoom */}
      <div className="flex items-center gap-2">
        {/* Undo / Redo */}
        <div className="flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5">
          <button
            type="button"
            onClick={undo}
            disabled={pastCount === 0}
            title={`Hoàn tác (Ctrl+Z) — ${pastCount} bước`}
            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <Undo2 className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Undo</span>
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={futureCount === 0}
            title={`Làm lại (Ctrl+Y) — ${futureCount} bước`}
            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <Redo2 className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Redo</span>
          </button>
        </div>

        {/* Viewport Switcher */}
        <div className="flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5">
          {VIEWPORT_OPTIONS.map(({ id, label, widthHint, icon: Icon }) => {
            const active = viewport === id;
            return (
              <button
                key={id}
                type="button"
                title={`${label} (${widthHint})`}
                onClick={() => setViewport(id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Zoom Controls */}
        <div className="hidden xl:flex items-center rounded-lg border border-slate-800 bg-slate-900 px-1 py-0.5 text-xs">
          <button
            type="button"
            onClick={() => setZoom(zoom - 10)}
            className="rounded px-1.5 py-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            −
          </button>
          <button
            type="button"
            title="Đặt lại 100%"
            onClick={() => setZoom(100)}
            className="min-w-[44px] text-center font-mono text-[11px] text-slate-200 hover:text-sky-400 cursor-pointer"
          >
            {zoom}%
          </button>
          <button
            type="button"
            onClick={() => setZoom(zoom + 10)}
            className="rounded px-1.5 py-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      {/* Right: Save as Template, Preview, Save, Publish */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowSaveTemplateModal(true)}
          title="Lưu bố cục hiện tại vào tab Mẫu của tôi"
          className="inline-flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-300 transition-colors hover:bg-teal-500/20 cursor-pointer"
        >
          <BookmarkPlus className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Lưu thành Mẫu</span>
        </button>

        <button
          type="button"
          onClick={() => setEditMode(!isEditMode)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
            !isEditMode
              ? 'border-sky-500/70 bg-sky-500/15 text-sky-300 hover:bg-sky-500/25'
              : 'border-slate-800 bg-slate-900 text-slate-200 hover:border-slate-700 hover:bg-slate-800'
          }`}
        >
          {isEditMode ? <Eye className="h-3.5 w-3.5 text-sky-400" /> : <Pencil className="h-3.5 w-3.5" />}
          <span>{isEditMode ? 'Preview' : 'Thoát Preview'}</span>
        </button>

        <button
          type="button"
          onClick={handleSavePage}
          disabled={isSaving}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-slate-700 disabled:opacity-50 cursor-pointer"
        >
          {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5 text-sky-400" />}
          <span>{isSaving ? 'Đang lưu...' : 'Lưu'}</span>
        </button>

        <button
          type="button"
          onClick={handlePublishWebsite}
          disabled={isPublishing}
          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 cursor-pointer"
        >
          {isPublishing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Rocket className="h-3.5 w-3.5" />}
          <span>{isPublishing ? 'Đang xuất bản...' : 'Xuất bản'}</span>
        </button>

        <Link
          to={`/site/${subdomain}${activePageSlug === '/' ? '' : activePageSlug}`}
          target="_blank"
          rel="noreferrer"
          title="Mở trang Public đã xuất bản trong tab mới"
          className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 no-underline"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span className="hidden xl:inline">Xem Live</span>
        </Link>
      </div>

      {/* Non-blocking Toast Notification */}
      {toast && (
        <div
          className={`fixed top-16 right-5 z-50 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-2xl backdrop-blur-md transition-all ${
            toast.type === 'success'
              ? 'border-emerald-500/40 bg-slate-900/95 text-emerald-300'
              : 'border-red-500/40 bg-slate-900/95 text-red-300'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
          )}
          <span>{toast.text}</span>
          {toast.linkTo && (
            <Link
              to={toast.linkTo}
              className="ml-2 rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-sky-300 hover:bg-white/20 no-underline"
            >
              Xem Mẫu của tôi →
            </Link>
          )}
        </div>
      )}

      <SaveAsTemplateModal
        isOpen={showSaveTemplateModal}
        onClose={() => setShowSaveTemplateModal(false)}
        onSaved={(savedTpl) => {
          setToast({
            type: 'success',
            text: `Đã lưu mẫu "${savedTpl?.name || 'Mẫu mới'}" thành công!`,
            linkTo: '/dashboard/templates?tab=custom',
          });
          setTimeout(() => setToast(null), 5500);
        }}
      />
    </header>
  );
}
