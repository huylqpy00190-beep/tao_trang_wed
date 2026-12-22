import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Globe,
  Palette,
  Save,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  LayoutGrid,
  Wand2,
} from 'lucide-react';
import { useBuilderStore } from '../../builder/store/useBuilderStore.js';
import { builderApi } from '../../../api/builderApi.js';
import { useTranslation } from '../../../i18n/index.js';

export default function WebsiteSettings() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const businessId = useBuilderStore((s) => s.businessId);
  const websiteId = useBuilderStore((s) => s.websiteId);
  const websiteStatus = useBuilderStore((s) => s.websiteStatus);
  const subdomain = useBuilderStore((s) => s.subdomain);
  const storeWebsitesList = useBuilderStore((s) => s.websitesList);
  const setWebsitesList = useBuilderStore((s) => s.setWebsitesList);
  const setActiveWebsiteMeta = useBuilderStore((s) => s.setActiveWebsiteMeta);
  const setSubdomain = useBuilderStore((s) => s.setSubdomain);

  const [localSites, setLocalSites] = useState([]);
  const websitesList =
    Array.isArray(storeWebsitesList) && storeWebsitesList.length > 0
      ? storeWebsitesList
      : localSites;

  const [form, setForm] = useState({
    name: '',
    subdomain: subdomain || 'lamaison',
    custom_domain: '',
    status: websiteStatus || 'published',
    thumbnail_url: '',
    primaryColor: '#d97706',
    fontFamily: 'Inter',
    themeMode: 'light',
  });
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    builderApi
      .listWebsites(businessId)
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setLocalSites(res.data);
          setWebsitesList?.(res.data);
        }
      })
      .catch(() => {});
  }, [businessId, setWebsitesList]);

  useEffect(() => {
    if (!websiteId) return;
    builderApi
      .getWebsite(websiteId)
      .then((res) => {
        const site = res?.data;
        if (!site) return;
        const cfg = site.global_config || {};
        setActiveWebsiteMeta?.(site);
        setForm({
          name: site.name || '',
          subdomain: site.subdomain || 'lamaison',
          custom_domain: site.custom_domain || '',
          status: site.status || 'draft',
          thumbnail_url: site.thumbnail_url || '',
          primaryColor: cfg.primaryColor || '#d97706',
          fontFamily: cfg.fontFamily || 'Inter',
          themeMode: cfg.themeMode || 'light',
        });
      })
      .catch(() => {});
  }, [websiteId, setActiveWebsiteMeta]);

  const handleSwitchSite = (nextId) => {
    const chosen = websitesList.find((w) => w.id === nextId);
    setStatusMsg(null);
    if (chosen) {
      setActiveWebsiteMeta?.(chosen);
    } else if (nextId) {
      setActiveWebsiteMeta?.({ id: nextId });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const cleanSub =
        form.subdomain.trim().toLowerCase().replace(/[^a-z0-9-]/g, '') || 'lamaison';
      const cleanName = form.name.trim() || t('dashboard.settings.messages.defaultSiteName');
      const res = await builderApi.updateWebsite(websiteId, {
        name: cleanName,
        subdomain: cleanSub,
        custom_domain: form.custom_domain.trim() || null,
        status: form.status,
        global_config: {
          primaryColor: form.primaryColor,
          fontFamily: form.fontFamily,
          themeMode: form.themeMode,
        },
      });
      setSubdomain?.(cleanSub);
      if (res?.data) {
        setActiveWebsiteMeta?.(res.data);
        setLocalSites((prev) => prev.map((w) => (w.id === res.data.id ? { ...w, ...res.data } : w)));
      }
      setForm((prev) => ({ ...prev, name: cleanName, subdomain: cleanSub }));
      setStatusMsg({
        type: 'success',
        text: t('dashboard.settings.messages.saveSuccess', {
          name: cleanName,
          subdomain: cleanSub,
        }),
      });
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err?.message || t('dashboard.settings.messages.saveError'),
      });
    } finally {
      setSaving(false);
    }
  };

  const liveHref = `/site/${form.subdomain}${form.status === 'published' ? '' : '?preview=1'}`;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {t('dashboard.settings.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {t('dashboard.settings.subtitlePrefix')}{' '}
            <code className="text-sky-400">/site/:subdomain</code>{' '}
            {t('dashboard.settings.subtitleSuffix')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(`/builder/${websiteId}`)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-blue-500/40 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-blue-500/20 cursor-pointer"
          >
            <Wand2 className="h-3.5 w-3.5 shrink-0" />
            <span>{t('dashboard.settings.openBuilder')}</span>
          </button>

          <Link
            to={liveHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 no-underline"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span>{t('dashboard.settings.openLiveSite', { subdomain: form.subdomain })}</span>
          </Link>
        </div>
      </div>

      {/* Bộ chọn nhanh Website ngay trên trang Cài đặt */}
      <div className="rounded-2xl border border-sky-500/35 bg-slate-900/75 p-4 shadow-lg shadow-sky-950/20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
            <LayoutGrid className="h-4 w-4 shrink-0" />
            <span>
              {t('dashboard.settings.selectSiteHeader', { count: websitesList.length || 1 })}
            </span>
          </div>
          <span
            className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
              form.status === 'published'
                ? 'border-teal-400/40 bg-teal-500/15 text-teal-300'
                : 'border-amber-400/40 bg-amber-500/15 text-amber-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                form.status === 'published' ? 'bg-teal-400' : 'bg-amber-400'
              }`}
            />
            {form.status === 'published' ? t('common.published') : t('common.draft')}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          {form.thumbnail_url ? (
            <img
              src={form.thumbnail_url}
              alt={form.name}
              className="hidden h-11 w-16 shrink-0 rounded-lg border border-slate-700 object-cover sm:block"
            />
          ) : null}

          <select
            value={websiteId}
            onChange={(e) => handleSwitchSite(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm font-semibold text-white focus:border-sky-500 focus:outline-none cursor-pointer"
          >
            {websitesList.length > 0 ? (
              websitesList.map((site) => (
                <option key={site.id} value={site.id}>
                  {site.name} — /site/{site.subdomain} (
                  {site.status === 'published' ? t('common.published') : t('common.draft')})
                </option>
              ))
            ) : (
              <option value={websiteId}>
                {form.name || t('dashboard.settings.currentSiteFallback')} — /site/{form.subdomain}
              </option>
            )}
          </select>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
            statusMsg.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-300'
          }`}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Globe className="h-4 w-4 text-sky-400" />
            <span>{t('dashboard.settings.publicInfoHeader')}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-xs sm:col-span-2">
              <span className="font-medium text-slate-300">
                {t('dashboard.settings.displayNameLabel')}
              </span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t('dashboard.settings.displayNamePlaceholder')}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">
                {t('dashboard.settings.subdomainLabel')}
              </span>
              <input
                type="text"
                value={form.subdomain}
                onChange={(e) => setForm({ ...form, subdomain: e.target.value })}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-blue-500 focus:outline-none"
              />
              <span className="text-[11px] text-slate-500">
                URL: /site/{form.subdomain || 'lamaison'}
              </span>
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">
                {t('dashboard.settings.customDomainLabel')}
              </span>
              <input
                type="text"
                value={form.custom_domain}
                placeholder={t('dashboard.settings.customDomainPlaceholder')}
                onChange={(e) => setForm({ ...form, custom_domain: e.target.value })}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Palette className="h-4 w-4 text-sky-400" />
            <span>{t('dashboard.settings.globalConfigHeader')}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">
                {t('dashboard.settings.fontLabel')}
              </span>
              <select
                value={form.fontFamily}
                onChange={(e) => setForm({ ...form, fontFamily: e.target.value })}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="Inter">{t('dashboard.settings.fontModern')}</option>
                <option value="Georgia">{t('dashboard.settings.fontClassic')}</option>
                <option value="system-ui">{t('dashboard.settings.fontSystem')}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">
                {t('dashboard.settings.themeModeLabel')}
              </span>
              <select
                value={form.themeMode}
                onChange={(e) => setForm({ ...form, themeMode: e.target.value })}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="light">{t('common.lightOption')}</option>
                <option value="dark">{t('common.darkOption')}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">
                {t('dashboard.settings.primaryColorLabel')}
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={form.primaryColor}
                  onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                  className="h-10 w-12 rounded-lg border border-slate-700 bg-slate-950 p-1 cursor-pointer"
                />
                <input
                  type="text"
                  value={form.primaryColor}
                  onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                  className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 font-mono text-sm text-white focus:border-sky-500 focus:outline-none"
                />
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-800 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? t('common.saving') : t('dashboard.settings.saveBtn')}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
