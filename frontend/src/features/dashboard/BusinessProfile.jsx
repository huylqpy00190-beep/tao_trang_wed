import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Image as ImageIcon,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ExternalLink,
  Wand2,
  FolderOpen,
} from 'lucide-react';
import { businessApi } from '../../api/businessApi.js';
import { builderApi } from '../../api/builderApi.js';
import { useBuilderStore } from '../builder/store/useBuilderStore.js';
import { INDUSTRY_OPTIONS, getIndustryStrategy } from './IndustryConfig/industryStrategies.js';
import MediaPickerModal from './MediaLibrary/MediaPickerModal.jsx';
import { useTranslation } from '../../i18n/index.js';

export default function BusinessProfile() {
  const { t } = useTranslation();
  const businessId = useBuilderStore((s) => s.businessId);
  const websiteId = useBuilderStore((s) => s.websiteId);
  const subdomain = useBuilderStore((s) => s.subdomain);
  const storeBusiness = useBuilderStore((s) => s.business);
  const setBusiness = useBuilderStore((s) => s.setBusiness);
  const applyIndustryStrategy = useBuilderStore((s) => s.applyIndustryStrategy);

  const [form, setForm] = useState({
    name: storeBusiness.name || '',
    industry: storeBusiness.industry || 'restaurant',
    email: storeBusiness.email || '',
    phone: storeBusiness.phone || '',
    address: storeBusiness.address || '',
    logo_url: storeBusiness.logo_url || '',
  });

  const [syncHeroOnIndustryChange, setSyncHeroOnIndustryChange] = useState(true);
  const [showLogoPicker, setShowLogoPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', message: string }

  // Tải hồ sơ doanh nghiệp từ MySQL khi mở trang
  useEffect(() => {
    let active = true;
    setIsLoading(true);
    businessApi
      .getById(businessId)
      .then((res) => {
        if (!active || !res?.data) return;
        const data = res.data;
        setBusiness(data);
        setForm({
          name: data.name || '',
          industry: data.industry || 'restaurant',
          email: data.email || '',
          phone: data.phone || '',
          address: data.address || '',
          logo_url: data.logo_url || '',
        });
      })
      .catch(() => {
        // Giữ dữ liệu mặc định trong Store nếu chưa bật Backend
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [businessId, setBusiness]);

  const activeStrategy = getIndustryStrategy(form.industry);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setBusiness({ [field]: value });
  };

  // Khi đổi ngành nghề -> kích hoạt ngay Strategy Pattern cập nhật Menu gợi ý trên Sidebar & NavClassic
  const handleSelectIndustry = (industryCode) => {
    setForm((prev) => ({ ...prev, industry: industryCode }));
    applyIndustryStrategy(industryCode, {
      syncNavAndPages: true,
      syncHero: syncHeroOnIndustryChange,
    });
  };

  // Lưu Hồ sơ Doanh nghiệp xuống MySQL qua PUT /api/business/:id
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFeedback({ type: 'error', message: t('dashboard.profile.messages.missingName') });
      return;
    }

    setIsSaving(true);
    setFeedback(null);

    try {
      const res = await businessApi.update(businessId, {
        name: form.name.trim(),
        industry: form.industry,
        email: form.email.trim() || null,
        phone: form.phone.trim() || null,
        address: form.address.trim() || null,
        logo_url: form.logo_url.trim() || null,
      });

      if (res?.data) {
        setBusiness(res.data);
      }

      // Đồng bộ luôn cây AST trang chủ mới nhất (nếu đổi ngành nghề đã cập nhật NavClassic/HeroBanner)
      const latestState = useBuilderStore.getState();
      await builderApi
        .savePageBySlug(websiteId, '/', {
          name: 'Home',
          nodes_json: latestState.nodes,
          root_node_id: latestState.rootNodeId,
        })
        .catch(() => {});

      setFeedback({
        type: 'success',
        message: t('dashboard.profile.messages.saveSuccess'),
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error?.message || t('dashboard.profile.messages.saveError'),
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {t('dashboard.profile.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {t('dashboard.profile.subtitlePrefix')}{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-sky-400">{'{{business.name}}'}</code>,{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-sky-400">{'{{business.phone}}'}</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={`/site/${subdomain}?preview=1`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 no-underline"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span>{t('dashboard.profile.viewSiteBtn', { subdomain })}</span>
          </Link>

          <Link
            to={websiteId ? `/builder/${websiteId}` : '/builder'}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-md transition-colors hover:bg-blue-500 no-underline"
          >
            <Wand2 className="h-3.5 w-3.5 shrink-0" />
            <span>{t('dashboard.profile.openStudioBtn')}</span>
          </Link>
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
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Cột trái (2/3): Form chỉnh sửa Hồ sơ & Ngành nghề */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 xl:col-span-2"
        >
          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>{t('dashboard.profile.syncing')}</span>
            </div>
          )}

          {/* Chọn Ngành nghề (Strategy Pattern Trigger) */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {t('dashboard.profile.step1Title')}
              </label>
              <label className="flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={syncHeroOnIndustryChange}
                  onChange={(e) => setSyncHeroOnIndustryChange(e.target.checked)}
                  className="accent-blue-600 cursor-pointer"
                />
                <span>{t('dashboard.profile.syncHeroToggle')}</span>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {INDUSTRY_OPTIONS.map((option) => {
                const selected = form.industry === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectIndustry(option.id)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-blue-500 bg-blue-600/15 ring-2 ring-blue-500/30'
                        : 'border-slate-800 bg-slate-950/70 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <span
                      className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${option.badgeClass}`}
                    >
                      {t(`dashboard.industry.strategies.${option.id}.shortLabel`)}
                    </span>
                    <span className="mt-2 text-xs font-bold text-white">
                      {t(`dashboard.industry.strategies.${option.id}.label`)}
                    </span>
                    <span className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                      {t(`dashboard.industry.strategies.${option.id}.description`)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thông tin định danh & Liên hệ */}
          <div className="space-y-4 pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {t('dashboard.profile.step2Title')}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs sm:col-span-2">
                <span className="flex items-center gap-1.5 font-medium text-slate-300">
                  <Building2 className="h-3.5 w-3.5 text-sky-400" />
                  {t('dashboard.profile.businessNameLabel')} <span className="text-rose-400">*</span>
                </span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder={t('dashboard.profile.businessNamePlaceholder')}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-slate-300">
                  <Mail className="h-3.5 w-3.5 text-sky-400" />
                  {t('dashboard.profile.emailLabel')}
                </span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="contact@domain.vn"
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-slate-300">
                  <Phone className="h-3.5 w-3.5 text-sky-400" />
                  {t('dashboard.profile.phoneLabel')}
                </span>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  placeholder="0901 234 567"
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs sm:col-span-2">
                <span className="flex items-center gap-1.5 font-medium text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {t('dashboard.profile.addressLabel')}
                </span>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => handleFieldChange('address', e.target.value)}
                  placeholder={t('dashboard.profile.addressPlaceholder')}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-2 text-xs sm:col-span-2">
                <span className="flex items-center gap-1.5 font-medium text-slate-300">
                  <ImageIcon className="h-3.5 w-3.5 text-sky-400" />
                  {t('dashboard.profile.logoUrlLabel')}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={form.logo_url}
                    onChange={(e) => handleFieldChange('logo_url', e.target.value)}
                    placeholder={t('dashboard.profile.logoUrlPlaceholder')}
                    className="min-w-[220px] flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLogoPicker(true)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-teal-500/50 bg-teal-500/15 px-4 py-2.5 text-xs font-semibold text-teal-300 transition-colors hover:bg-teal-500/25 cursor-pointer"
                  >
                    <FolderOpen className="h-4 w-4 shrink-0" />
                    <span>{t('common.chooseFromLibrary')}</span>
                  </button>
                </div>

                {form.logo_url && (
                  <div className="mt-1 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
                    <img
                      src={form.logo_url}
                      alt={t('dashboard.profile.logoPreviewAlt')}
                      className="h-10 w-auto max-w-[160px] rounded bg-slate-900 object-contain"
                    />
                    <span className="text-[11px] text-slate-400">
                      {t('dashboard.profile.logoPreviewAlt')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end border-t border-slate-800 pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-colors hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
            >
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>
                {isSaving ? t('dashboard.profile.savingBtn') : t('dashboard.profile.saveBtn')}
              </span>
            </button>
          </div>
        </form>

        {/* Cột phải (1/3): Xem trước Strategy & Biến Data-Binding */}
        <div className="space-y-5">
          {/* Card Strategy hiện tại */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
              <Sparkles className="h-4 w-4" />
              <span>{t('dashboard.profile.suggestedMenuCardTitle')}</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              {t('dashboard.profile.applyingStrategyPrefix')}{' '}
              <strong className="text-white">
                {t(`dashboard.industry.strategies.${activeStrategy.id}.label`)}
              </strong>{' '}
              {t('dashboard.profile.applyingStrategySuffix')}
            </p>

            <ul className="mt-3 space-y-2 p-0 list-none">
              {activeStrategy.suggestedSidebarMenus.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs"
                >
                  <span className="truncate font-medium text-slate-200">
                    {t(`dashboard.industry.strategies.${activeStrategy.id}.menus.${item.id}`)}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-sky-400">{item.slug}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card Biến Data Binding trực tiếp */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
              {t('dashboard.profile.dataBindingCardTitle')}
            </div>
            <div className="mt-3 space-y-2.5 text-xs">
              {[
                { token: '{{business.name}}', val: form.name },
                { token: '{{business.phone}}', val: form.phone },
                { token: '{{business.email}}', val: form.email },
                { token: '{{business.address}}', val: form.address },
              ].map((row) => (
                <div key={row.token} className="rounded-lg border border-slate-800/80 bg-slate-950/70 p-2.5">
                  <div className="font-mono text-[11px] text-sky-400">{row.token}</div>
                  <div className="mt-0.5 truncate text-slate-200">{row.val || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal chọn hoặc upload Logo trực tiếp cho Hồ sơ Doanh nghiệp */}
      <MediaPickerModal
        isOpen={showLogoPicker}
        modalTitle={t('dashboard.profile.logoModalTitle')}
        defaultCategory={form.industry || 'all'}
        onClose={() => setShowLogoPicker(false)}
        onSelect={(pickedUrl) => handleFieldChange('logo_url', pickedUrl)}
      />
    </div>
  );
}
