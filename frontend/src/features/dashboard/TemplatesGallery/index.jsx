import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  Eye,
  Wand2,
  Monitor,
  Tablet,
  Smartphone,
  Moon,
  Sun,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  LayoutTemplate,
  PlusCircle,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  templatesApi,
  TEMPLATE_FILTER_TABS,
  INDUSTRY_BADGES,
  FALLBACK_TEMPLATES,
} from '../../../api/templatesApi.js';
import { builderApi } from '../../../api/builderApi.js';
import { useBuilderStore } from '../../builder/store/useBuilderStore.js';
import NodeRenderer from '../../../renderer/NodeRenderer.jsx';
import WebsiteCoverPicker from '../components/WebsiteCoverPicker.jsx';
import { useModalEscape } from '../../../shared/hooks/useModalEscape.js';
import { useTranslation } from '../../../i18n/index.js';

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

export default function TemplatesGallery() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();

  const businessId = useBuilderStore((s) => s.businessId);
  const business = useBuilderStore((s) => s.business);
  const currentWebsiteId = useBuilderStore((s) => s.websiteId);
  const setActiveWebsiteMeta = useBuilderStore((s) => s.setActiveWebsiteMeta);

  const initialTab = searchParams.get('tab') || 'all';
  const [activeTabId, setActiveTabId] = useState(
    TEMPLATE_FILTER_TABS.some((t) => t.id === initialTab) ? initialTab : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [templates, setTemplates] = useState([]);
  const [userWebsites, setUserWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);

  // Xóa mẫu của người dùng (is_system = false)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Modal Xem trước Toàn màn hình (Desktop / Mobile + NodeRenderer isEditMode = false)
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [previewViewport, setPreviewViewport] = useState('desktop'); // 'desktop' | 'mobile'
  const [previewPageIdx, setPreviewPageIdx] = useState(0);

  // Modal Dùng mẫu này (create_new | overwrite)
  const [applyingTemplate, setApplyingTemplate] = useState(null);
  const [applyMode, setApplyMode] = useState('create_new'); // 'create_new' | 'overwrite'
  const [newSiteName, setNewSiteName] = useState('');
  const [newSubdomain, setNewSubdomain] = useState('');
  const [subTouched, setSubTouched] = useState(false);
  const [applyThumbnailUrl, setApplyThumbnailUrl] = useState('');
  const [targetWebsiteId, setTargetWebsiteId] = useState(currentWebsiteId || 'web-default');
  const [isSubmittingApply, setIsSubmittingApply] = useState(false);

  useModalEscape(
    Boolean(applyingTemplate || previewTemplate),
    () => {
      if (applyingTemplate) setApplyingTemplate(null);
      else if (previewTemplate) setPreviewTemplate(null);
    }
  );

  const notify = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => {
      setFeedback((prev) => (prev?.text === text ? null : prev));
    }, 4200);
  };

  const fetchAllTemplates = useCallback(async () => {
    setLoading(true);
    try {
      const res = await templatesApi.list({ industry: 'all', type: 'all' });
      setTemplates(Array.isArray(res?.data) && res.data.length > 0 ? res.data : FALLBACK_TEMPLATES);
    } catch {
      setTemplates(FALLBACK_TEMPLATES);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllTemplates();
    builderApi
      .listWebsites(businessId)
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setUserWebsites(res.data);
          setTargetWebsiteId((prev) =>
            res.data.some((w) => w.id === prev) ? prev : res.data[0].id
          );
        }
      })
      .catch(() => {});
  }, [fetchAllTemplates, businessId]);

  const handleSelectTab = (tabId) => {
    setActiveTabId(tabId);
    if (tabId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ tab: tabId });
    }
  };

  const tabCounts = useMemo(() => {
    const counts = {
      all: templates.length,
      restaurant: 0,
      salon: 0,
      business: 0,
      custom: 0,
    };
    templates.forEach((t) => {
      if (!t.is_system) counts.custom += 1;
      if (t.industry && counts[t.industry] !== undefined) {
        counts[t.industry] += 1;
      }
    });
    return counts;
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    const tabConfig =
      TEMPLATE_FILTER_TABS.find((t) => t.id === activeTabId) || TEMPLATE_FILTER_TABS[0];
    const q = searchQuery.trim().toLowerCase();

    return templates.filter((tpl) => {
      if (tabConfig.type === 'custom' && tpl.is_system) return false;
      if (tabConfig.industry !== 'all' && tpl.industry !== tabConfig.industry) return false;
      if (!q) return true;
      return (
        (tpl.name || '').toLowerCase().includes(q) ||
        (tpl.description || '').toLowerCase().includes(q)
      );
    });
  }, [templates, activeTabId, searchQuery]);

  // Mở Modal Xem trước
  const openFullPreview = (tpl) => {
    setPreviewTemplate(tpl);
    setPreviewViewport('desktop');
    setPreviewPageIdx(0);
  };

  // Mở Hộp thoại Dùng mẫu này
  const openApplyModal = (tpl) => {
    const suggestedName = `${business?.name || 'Website'} — ${tpl.name}`;
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    setApplyingTemplate(tpl);
    setApplyMode('create_new');
    setNewSiteName(suggestedName);
    setNewSubdomain(`${slugifySubdomain(tpl.name)}-${randomSuffix}`);
    setApplyThumbnailUrl(tpl.thumbnail_url || '');
    setSubTouched(false);
  };

  const handleConfirmApply = async (e) => {
    e.preventDefault();
    if (!applyingTemplate) return;

    if (applyMode === 'create_new') {
      const cleanSub = slugifySubdomain(newSubdomain || newSiteName);
      if (!newSiteName.trim() || !cleanSub) {
        notify('error', t('dashboard.templates.messages.missingNameSub'));
        return;
      }
    }

    setIsSubmittingApply(true);
    try {
      const payload =
        applyMode === 'create_new'
          ? {
              mode: 'create_new',
              businessId,
              newSiteName: newSiteName.trim(),
              newSubdomain: slugifySubdomain(newSubdomain || newSiteName),
              thumbnail_url: applyThumbnailUrl.trim() || null,
            }
          : {
              mode: 'overwrite',
              businessId,
              websiteId: targetWebsiteId,
            };

      const res = await templatesApi.applyTemplate(applyingTemplate.id, payload);
      const nextWebsiteId = res?.data?.websiteId || targetWebsiteId;
      const nextWebsiteObj = res?.data?.website;

      if (nextWebsiteObj) {
        setActiveWebsiteMeta(nextWebsiteObj);
      } else if (nextWebsiteId) {
        setActiveWebsiteMeta({ id: nextWebsiteId });
      }

      setApplyingTemplate(null);
      setPreviewTemplate(null);
      navigate(`/builder/${nextWebsiteId}`);
    } catch (err) {
      notify('error', err?.message || t('dashboard.templates.messages.applyError'));
    } finally {
      setIsSubmittingApply(false);
    }
  };

  // Xóa mẫu do người dùng tạo (is_system = false)
  const handleDeleteCustomTemplate = async (tpl) => {
    setDeletingId(tpl.id);
    try {
      await templatesApi.remove(tpl.id);
      setTemplates((prev) => prev.filter((item) => item.id !== tpl.id));
      setConfirmDeleteId(null);
      notify('success', t('dashboard.templates.messages.deleteSuccess', { name: tpl.name }));
    } catch (err) {
      notify('error', err?.message || t('dashboard.templates.messages.deleteError'));
    } finally {
      setDeletingId(null);
    }
  };

  const activePreviewPage =
    previewTemplate?.pages_json?.[previewPageIdx] || previewTemplate?.pages_json?.[0] || null;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {t('dashboard.templates.title')}
            </h1>
            <span className="whitespace-nowrap rounded-full bg-teal-500/15 px-2.5 py-0.5 text-xs font-bold text-teal-300">
              {t('dashboard.templates.countBadge', {
                total: templates.length,
                restaurant: tabCounts.restaurant,
              })}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            {t('dashboard.templates.subtitlePrefix')}{' '}
            <code className="text-sky-400">{business?.name || '{{business.name}}'}</code>.
          </p>
        </div>
      </div>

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

      {/* Thanh Lọc Tab (Tất cả | Nhà hàng | Salon & Spa | Doanh nghiệp | Mẫu của tôi) & Ô tìm kiếm */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {TEMPLATE_FILTER_TABS.map((tab) => {
            const active = activeTabId === tab.id;
            const countVal = tabCounts[tab.id] ?? 0;
            const tabLabel = t(`common.industries.${tab.id}`);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-950/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <span>{tabLabel}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-800 text-sky-400'
                  }`}
                >
                  {countVal}
                </span>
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
            placeholder={t('dashboard.templates.searchPlaceholder')}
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

      {/* Lưới Thẻ Mẫu Giao Diện */}
      {loading ? (
        <div className="flex h-64 items-center justify-center gap-2 text-sm text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin text-sky-400" />
          <span>{t('dashboard.templates.loading')}</span>
        </div>
      ) : filteredTemplates.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-8 text-center">
          <LayoutTemplate className="h-11 w-11 text-slate-600" />
          <p className="mt-3 text-base font-bold text-slate-200">
            {activeTabId === 'custom'
              ? t('dashboard.templates.emptyCustomTitle')
              : t('dashboard.templates.emptySearchTitle')}
          </p>
          <p className="mt-1 max-w-md text-xs text-slate-500">
            {activeTabId === 'custom'
              ? t('dashboard.templates.emptyCustomDesc')
              : t('dashboard.templates.emptySearchDesc')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 min-[1340px]:grid-cols-3">
          {filteredTemplates.map((tpl) => {
            const industryBadge = INDUSTRY_BADGES[tpl.industry] || INDUSTRY_BADGES.restaurant;
            const isDarkTheme = tpl.theme_mode === 'dark';
            const isConfirmingDelete = confirmDeleteId === tpl.id;
            const homeRootChildren =
              tpl.pages_json?.[0]?.nodes_json?.[tpl.pages_json?.[0]?.root_node_id || 'root']
                ?.childrenIds;
            const blockCount = Array.isArray(homeRootChildren) ? homeRootChildren.length : 0;
            const accentHex = tpl.global_config?.primaryColor || '#f59e0b';
            const fontLabel = tpl.global_config?.fontFamily || 'Inter';

            return (
              <div
                key={tpl.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 shadow-sm transition-all hover:border-slate-700 hover:shadow-xl"
              >
                {/* Ảnh Thumbnail + Nhãn Ngành nghề & Nhãn Tông tối / Tông sáng */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                  {tpl.thumbnail_url ? (
                    <img
                      src={tpl.thumbnail_url}
                      alt={tpl.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-indigo-950 text-slate-500">
                      <LayoutTemplate className="h-12 w-12" />
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-slate-950/35" />

                  {/* Badges góc trên */}
                  <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md ${industryBadge.className}`}
                      >
                        {t(`common.industries.${tpl.industry || 'restaurant'}`)}
                      </span>

                      {!tpl.is_system && (
                        <span className="whitespace-nowrap rounded-full border border-teal-400/40 bg-teal-500/20 px-2.5 py-1 text-[11px] font-bold text-teal-300 backdrop-blur-md">
                          {t('dashboard.templates.myTemplateBadge')}
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
                        isDarkTheme
                          ? 'border-slate-600 bg-slate-950/85 text-slate-200'
                          : 'border-amber-300/50 bg-white/90 text-slate-900'
                      }`}
                    >
                      {isDarkTheme ? (
                        <>
                          <Moon className="h-3 w-3 shrink-0 text-indigo-400" />
                          <span>{t('common.darkTheme')}</span>
                        </>
                      ) : (
                        <>
                          <Sun className="h-3 w-3 shrink-0 text-amber-500" />
                          <span>{t('common.lightTheme')}</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Metadata chân ảnh: Số khối + Tông màu chủ đạo + Font */}
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-[11px]">
                    {blockCount > 0 && (
                      <span className="whitespace-nowrap rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 font-semibold text-slate-200 backdrop-blur-md">
                        {t('dashboard.templates.uxBlocksCount', { count: blockCount })}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 font-medium text-slate-300 backdrop-blur-md">
                      <span
                        className="h-2.5 w-2.5 rounded-full ring-1 ring-white/40"
                        style={{ backgroundColor: accentHex }}
                      />
                      <span>{fontLabel}</span>
                    </span>
                  </div>
                </div>

                {/* Nội dung & Cụm Nút Hành Động */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold leading-snug text-white">{tpl.name}</h3>

                      {!tpl.is_system && !isConfirmingDelete && (
                        <button
                          type="button"
                          title={t('dashboard.templates.deleteMyTemplateTooltip')}
                          onClick={() => setConfirmDeleteId(tpl.id)}
                          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-950/50 hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {tpl.description || t('dashboard.templates.fallbackDesc')}
                    </p>
                  </div>

                  {isConfirmingDelete ? (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-500/40 bg-red-950/40 px-3.5 py-2.5 text-xs">
                      <span className="font-medium text-red-200">
                        {t('dashboard.templates.confirmDeleteInline')}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg bg-slate-800 px-3 py-1 text-slate-300 hover:bg-slate-700 cursor-pointer"
                        >
                          {t('common.cancel')}
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === tpl.id}
                          onClick={() => handleDeleteCustomTemplate(tpl)}
                          className="rounded-lg bg-red-600 px-3 py-1 font-bold text-white hover:bg-red-500 cursor-pointer"
                        >
                          {deletingId === tpl.id ? t('common.deleting') : t('common.delete')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 flex items-center gap-2.5 border-t border-slate-800/80 pt-4">
                      <button
                        type="button"
                        onClick={() => openFullPreview(tpl)}
                        className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-500 hover:text-white cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span className="truncate">{t('dashboard.templates.previewBtn')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openApplyModal(tpl)}
                        className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-3 py-2.5 text-xs font-bold text-slate-950 shadow transition-all hover:from-teal-400 hover:to-emerald-400 cursor-pointer"
                      >
                        <Wand2 className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{t('dashboard.templates.useTemplateBtn')}</span>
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
      {/* MODAL 1: XEM TRƯỚC TOÀN MÀN HÌNH BẰNG <NodeRenderer isEditMode={false} /> */}
      {/* ===================================================================== */}
      {previewTemplate && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 text-slate-100">
          {/* Top Bar của Modal Xem trước */}
          <div className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-slate-800 bg-slate-950 px-3 py-2 sm:px-5">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-teal-400" />
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-white sm:text-sm">{previewTemplate.name}</div>
                <div className="hidden truncate text-[11px] text-slate-400 md:block">
                  {t('dashboard.templates.previewModal.liveWithBrand')} <strong>{business?.name}</strong>
                </div>
              </div>
            </div>

            {/* Bộ chuyển đổi Desktop / Tablet / Mobile + Chọn Trang trong Mẫu */}
            <div className="flex items-center gap-2 sm:gap-3">
              {previewTemplate.pages_json?.length > 1 && (
                <div className="flex max-w-[220px] items-center gap-1 overflow-x-auto no-scrollbar rounded-xl border border-slate-800 bg-slate-900 p-1 sm:max-w-none">
                  {previewTemplate.pages_json.map((p, idx) => (
                    <button
                      key={p.slug || idx}
                      type="button"
                      onClick={() => setPreviewPageIdx(idx)}
                      className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        previewPageIdx === idx
                          ? 'bg-slate-800 text-sky-400'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {p.name || p.slug}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewViewport('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 cursor-pointer ${
                    previewViewport === 'desktop'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t('studio.topBar.viewportDesktop')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewViewport('tablet')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 cursor-pointer ${
                    previewViewport === 'tablet'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Tablet className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t('studio.topBar.viewportTablet')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewViewport('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 cursor-pointer ${
                    previewViewport === 'mobile'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t('studio.topBar.viewportMobile')}</span>
                </button>
              </div>
            </div>

            {/* Nút Dùng mẫu ngay & Đóng */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => openApplyModal(previewTemplate)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-teal-500 px-3 py-2 text-xs font-bold text-slate-950 shadow hover:bg-teal-400 sm:px-4 cursor-pointer"
              >
                <Wand2 className="h-3.5 w-3.5 shrink-0" />
                <span>{t('dashboard.templates.useTemplateBtn')}</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Khung hiển thị trang thực tế bằng NodeRenderer isEditMode = false */}
          <div
            data-canvas-scroll="true"
            onClick={(e) => {
              if (e.target.closest('a')) e.preventDefault();
            }}
            className="flex flex-1 justify-center overflow-y-auto bg-slate-900 p-2.5 sm:p-6"
          >
            <div
              data-bp-lock={
                previewViewport === 'mobile'
                  ? 'mobile'
                  : previewViewport === 'tablet'
                    ? 'tablet'
                    : undefined
              }
              style={{
                width:
                  previewViewport === 'mobile'
                    ? '390px'
                    : previewViewport === 'tablet'
                      ? '768px'
                      : '100%',
                maxWidth:
                  previewViewport === 'mobile'
                    ? '100%'
                    : previewViewport === 'tablet'
                      ? '100%'
                      : '1360px',
                fontFamily: previewTemplate.global_config?.fontFamily
                  ? `${previewTemplate.global_config.fontFamily}, Inter, sans-serif`
                  : undefined,
              }}
              className={`overflow-x-clip-safe bg-white text-slate-900 shadow-2xl transition-all duration-300 ${
                previewViewport === 'mobile' || previewViewport === 'tablet'
                  ? 'rounded-[24px] border-4 border-slate-800 sm:rounded-[28px] sm:border-[6px]'
                  : 'rounded-xl'
              }`}
            >
              {activePreviewPage ? (
                <NodeRenderer
                  nodeId={activePreviewPage.root_node_id || 'root'}
                  isEditMode={false}
                  externalNodes={activePreviewPage.nodes_json || {}}
                  externalRootId={activePreviewPage.root_node_id || 'root'}
                  externalBusiness={business}
                />
              ) : (
                <div className="p-12 text-center text-sm text-slate-500">
                  {t('dashboard.templates.previewModal.emptyPage')}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 2: HỘP THOẠI "DÙNG MẪU NÀY" (Tạo Website mới vs Ghi đè hiện tại) */}
      {/* ===================================================================== */}
      {applyingTemplate && (
        <div
          onClick={() => setApplyingTemplate(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleConfirmApply}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div>
                <h3 className="m-0 text-base font-bold text-white">
                  {t('dashboard.templates.applyModal.title', { name: applyingTemplate.name })}
                </h3>
                <p className="m-0 mt-0.5 text-xs text-slate-400">
                  {t('dashboard.templates.applyModal.subtitle')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingTemplate(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-5 p-6">
              {/* Chọn chế độ: Tạo Website mới vs Áp dụng vào Website hiện tại */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setApplyMode('create_new')}
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    applyMode === 'create_new'
                      ? 'border-teal-400 bg-teal-500/10 ring-2 ring-teal-500/30'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <PlusCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                  <div>
                    <div className="text-xs font-bold text-white">
                      {t('dashboard.templates.applyModal.createNewTitle')}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {t('dashboard.templates.applyModal.createNewDesc')}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setApplyMode('overwrite')}
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    applyMode === 'overwrite'
                      ? 'border-amber-400 bg-amber-500/10 ring-2 ring-amber-500/30'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <div className="text-xs font-bold text-white">
                      {t('dashboard.templates.applyModal.overwriteTitle')}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {t('dashboard.templates.applyModal.overwriteDesc')}
                    </div>
                  </div>
                </button>
              </div>

              {applyMode === 'create_new' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5 text-xs">
                      <span className="font-semibold text-slate-200">
                        {t('dashboard.templates.applyModal.newNameLabel')}
                      </span>
                      <input
                        type="text"
                        required
                        value={newSiteName}
                        onChange={(e) => {
                          setNewSiteName(e.target.value);
                          if (!subTouched) {
                            setNewSubdomain(slugifySubdomain(e.target.value));
                          }
                        }}
                        placeholder={t('dashboard.templates.applyModal.newNamePlaceholder')}
                        className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:border-teal-400 focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5 text-xs">
                      <span className="font-semibold text-slate-200">
                        {t('dashboard.templates.applyModal.newSubdomainLabel')}
                      </span>
                      <input
                        type="text"
                        required
                        value={newSubdomain}
                        onChange={(e) => {
                          setSubTouched(true);
                          setNewSubdomain(slugifySubdomain(e.target.value));
                        }}
                        placeholder="lamaison-q1"
                        className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 font-mono text-sm text-sky-300 focus:border-teal-400 focus:outline-none"
                      />
                      <span className="text-[11px] text-slate-500">
                        {t('dashboard.templates.applyModal.publishedUrl')}{' '}
                        <code className="text-sky-400">/site/{newSubdomain || 'subdomain'}</code>
                      </span>
                    </label>
                  </div>

                  <WebsiteCoverPicker
                    value={applyThumbnailUrl}
                    onChange={setApplyThumbnailUrl}
                    previewName={newSiteName}
                    previewSubdomain={newSubdomain}
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <label className="flex flex-col gap-1.5 text-xs">
                    <span className="font-semibold text-slate-200">
                      {t('dashboard.templates.applyModal.targetSiteLabel')}
                    </span>
                    <select
                      value={targetWebsiteId}
                      onChange={(e) => setTargetWebsiteId(e.target.value)}
                      className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                    >
                      {userWebsites.length > 0 ? (
                        userWebsites.map((w) => (
                          <option key={w.id} value={w.id}>
                            {w.name} (/site/{w.subdomain})
                          </option>
                        ))
                      ) : (
                        <option value={currentWebsiteId || 'web-default'}>
                          {t('dashboard.templates.applyModal.currentSiteFallback', {
                            id: currentWebsiteId || 'web-default',
                          })}
                        </option>
                      )}
                    </select>
                  </label>

                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] leading-relaxed text-amber-200">
                    {t('dashboard.templates.applyModal.overwriteWarningPrefix')}{' '}
                    <strong>{applyingTemplate.name}</strong>.
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 bg-slate-900/40 px-6 py-4">
              <button
                type="button"
                onClick={() => setApplyingTemplate(null)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                disabled={isSubmittingApply}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-teal-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow hover:bg-teal-400 disabled:opacity-50 cursor-pointer"
              >
                {isSubmittingApply && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>
                  {isSubmittingApply
                    ? t('common.processing')
                    : applyMode === 'create_new'
                      ? t('dashboard.templates.applyModal.submitCreate')
                      : t('dashboard.templates.applyModal.submitOverwrite')}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
