import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useModalEscape } from '../../../../shared/hooks/useModalEscape.js';
import { X, BookmarkPlus, FolderOpen, Loader2, Image as ImageIcon } from 'lucide-react';
import { templatesApi } from '../../../../api/templatesApi.js';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import MediaPickerModal from '../../../dashboard/MediaLibrary/MediaPickerModal.jsx';
import { useTranslation } from '../../../../i18n/index.js';

export default function SaveAsTemplateModal({ isOpen, onClose, onSaved }) {
  const { t } = useTranslation();
  const websiteId = useBuilderStore((s) => s.websiteId);
  const websiteName = useBuilderStore((s) => s.websiteName);
  const business = useBuilderStore((s) => s.business);
  const pages = useBuilderStore((s) => s.pages);
  const activePageSlug = useBuilderStore((s) => s.activePageSlug);
  const nodes = useBuilderStore((s) => s.nodes);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);

  const [form, setForm] = useState({
    name: '',
    description: '',
    industry: business?.industry || 'restaurant',
    theme_mode: 'dark',
    thumbnail_url: '',
  });
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (isOpen) {
      // Thử trích xuất ảnh đầu tiên từ HeroBanner hoặc Mosaic5 trên Canvas làm ảnh đại diện gợi ý
      let autoThumb = '';
      for (const n of Object.values(nodes || {})) {
        if (n?.props?.backgroundImage && !String(n.props.backgroundImage).includes('{{')) {
          autoThumb = n.props.backgroundImage;
          break;
        }
        if (n?.props?.featureImage && !String(n.props.featureImage).includes('{{')) {
          autoThumb = n.props.featureImage;
          break;
        }
        if (Array.isArray(n?.props?.images) && n.props.images[0]?.url) {
          autoThumb = n.props.images[0].url;
          break;
        }
      }

      const rootBg = String(nodes?.[rootNodeId]?.props?.backgroundColor || '#ffffff').toLowerCase();
      const guessedTheme =
        rootBg.startsWith('#0') || rootBg.startsWith('#1') ? 'dark' : 'light';

      setForm({
        name: websiteName
          ? t('studio.saveTemplateModal.defaultNameFromSite', { name: websiteName })
          : t('studio.saveTemplateModal.defaultNameFallback'),
        description: t('studio.saveTemplateModal.defaultDesc', { count: pages.length }),
        industry: ['restaurant', 'salon', 'business'].includes(business?.industry)
          ? business.industry
          : 'restaurant',
        theme_mode: guessedTheme,
        thumbnail_url: autoThumb,
      });
      setErrorText('');
    }
  }, [isOpen, websiteName, business?.industry, pages.length, nodes, rootNodeId, t]);

  if (!isOpen) return null;

  const currentPage = pages.find((p) => p.slug === activePageSlug) || {
    name: 'Home',
    slug: activePageSlug || '/',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setErrorText(t('studio.saveTemplateModal.missingNameError'));
      return;
    }

    setIsSaving(true);
    setErrorText('');
    try {
      const res = await templatesApi.saveAsTemplate({
        name: form.name.trim(),
        description: form.description.trim(),
        industry: form.industry,
        theme_mode: form.theme_mode,
        thumbnail_url: form.thumbnail_url.trim() || null,
        websiteId,
        activePageOverride: {
          name: currentPage.name,
          slug: currentPage.slug,
          root_node_id: rootNodeId,
          nodes_json: nodes,
        },
      });

      onSaved?.(res?.data);
      onClose?.();
    } catch (err) {
      setErrorText(err?.message || t('studio.saveTemplateModal.saveError'));
    } finally {
      setIsSaving(false);
    }
  };

  useModalEscape(true, onClose);

  return createPortal(
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      >
        <form
          onClick={(e) => e.stopPropagation()}
          onSubmit={handleSubmit}
          className="flex max-h-full w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 shadow-2xl"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500/15 text-teal-400">
                <BookmarkPlus className="h-4 w-4" />
              </div>
              <div>
                <h3 className="m-0 text-sm font-bold text-white">
                  {t('studio.saveTemplateModal.title')}
                </h3>
                <p className="m-0 text-[11px] text-slate-400">
                  {t('studio.saveTemplateModal.subtitle')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
            {errorText && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                {errorText}
              </div>
            )}

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-semibold text-slate-200">
                {t('studio.saveTemplateModal.nameLabel')}
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t('studio.saveTemplateModal.namePlaceholder')}
                className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs text-white focus:border-teal-400 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-semibold text-slate-200">
                {t('studio.saveTemplateModal.descLabel')}
              </span>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder={t('studio.saveTemplateModal.descPlaceholder')}
                className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-white focus:border-teal-400 focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs">
                <span className="font-semibold text-slate-200">
                  {t('studio.saveTemplateModal.industryLabel')}
                </span>
                <select
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-teal-400 focus:outline-none"
                >
                  <option value="restaurant">{t('common.industries.restaurantFull')}</option>
                  <option value="salon">{t('common.industries.salon')}</option>
                  <option value="business">{t('common.industries.businessFull')}</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span className="font-semibold text-slate-200">
                  {t('studio.saveTemplateModal.themeLabel')}
                </span>
                <select
                  value={form.theme_mode}
                  onChange={(e) => setForm({ ...form, theme_mode: e.target.value })}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-teal-400 focus:outline-none"
                >
                  <option value="dark">{t('common.darkOption')}</option>
                  <option value="light">{t('common.lightOption')}</option>
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-1.5 text-xs">
              <span className="font-semibold text-slate-200">
                {t('studio.saveTemplateModal.thumbLabel')}
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={form.thumbnail_url}
                  onChange={(e) => setForm({ ...form, thumbnail_url: e.target.value })}
                  placeholder={t('studio.saveTemplateModal.thumbPlaceholder')}
                  className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-white focus:border-teal-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowMediaPicker(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-teal-500/50 bg-teal-500/15 px-3 py-2 text-xs font-semibold text-teal-300 hover:bg-teal-500/25 cursor-pointer"
                >
                  <FolderOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{t('common.chooseFromLibrary')}</span>
                </button>
              </div>

              {form.thumbnail_url ? (
                <div className="mt-1 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                  <img
                    src={form.thumbnail_url}
                    alt={t('common.preview')}
                    className="h-32 w-full object-cover"
                  />
                </div>
              ) : (
                <div className="mt-1 flex h-20 items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-800 text-[11px] text-slate-500">
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>{t('studio.saveTemplateModal.noThumb')}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-800 bg-slate-900/40 px-5 py-3.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-teal-500 px-5 py-2 text-xs font-bold text-slate-950 shadow hover:bg-teal-400 disabled:opacity-50 cursor-pointer"
            >
              {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>
                {isSaving
                  ? t('studio.saveTemplateModal.savingBtn')
                  : t('studio.saveTemplateModal.submitBtn')}
              </span>
            </button>
          </div>
        </form>
      </div>

      <MediaPickerModal
        isOpen={showMediaPicker}
        modalTitle={t('studio.saveTemplateModal.pickerTitle')}
        defaultCategory={form.industry}
        onClose={() => setShowMediaPicker(false)}
        onSelect={(pickedUrl) => setForm((prev) => ({ ...prev, thumbnail_url: pickedUrl }))}
      />
    </>,
    document.body
  );
}
