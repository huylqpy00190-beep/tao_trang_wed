import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Palette, Save, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import { useBuilderStore } from '../../builder/store/useBuilderStore.js';
import { builderApi } from '../../../api/builderApi.js';

export default function WebsiteSettings() {
  const websiteId = useBuilderStore((s) => s.websiteId);
  const subdomain = useBuilderStore((s) => s.subdomain);
  const setSubdomain = useBuilderStore((s) => s.setSubdomain);

  const [form, setForm] = useState({
    subdomain: subdomain || 'lamaison',
    custom_domain: '',
    primaryColor: '#2563eb',
    fontFamily: 'Inter',
    themeMode: 'light',
  });
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    builderApi
      .getWebsite(websiteId)
      .then((res) => {
        const site = res?.data;
        if (!site) return;
        const cfg = site.global_config || {};
        setSubdomain(site.subdomain);
        setForm({
          subdomain: site.subdomain || 'lamaison',
          custom_domain: site.custom_domain || '',
          primaryColor: cfg.primaryColor || '#2563eb',
          fontFamily: cfg.fontFamily || 'Inter',
          themeMode: cfg.themeMode || 'light',
        });
      })
      .catch(() => {});
  }, [websiteId, setSubdomain]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    try {
      const cleanSub = form.subdomain.trim().toLowerCase().replace(/[^a-z0-9-]/g, '') || 'lamaison';
      await builderApi.updateWebsite(websiteId, {
        subdomain: cleanSub,
        custom_domain: form.custom_domain.trim() || null,
        global_config: {
          primaryColor: form.primaryColor,
          fontFamily: form.fontFamily,
          themeMode: form.themeMode,
        },
      });
      setSubdomain(cleanSub);
      setForm((prev) => ({ ...prev, subdomain: cleanSub }));
      setStatusMsg({ type: 'success', text: 'Đã lưu cấu hình Website & Subdomain xuống MySQL.' });
    } catch (err) {
      setStatusMsg({ type: 'error', text: err?.message || 'Không thể lưu cấu hình Website.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Cài đặt Website & Tên miền</h1>
          <p className="mt-1 text-sm text-slate-400">
            Quản lý định danh Subdomain cho đường dẫn xuất bản <code className="text-sky-400">/site/:subdomain</code> và cấu hình giao diện chung.
          </p>
        </div>

        <Link
          to={`/site/${form.subdomain}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 no-underline"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Mở /site/{form.subdomain}</span>
        </Link>
      </div>

      {statusMsg && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
            statusMsg.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-300'
          }`}
        >
          {statusMsg.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Globe className="h-4 w-4 text-sky-400" />
            <span>Tên miền & Đường dẫn Public</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">Subdomain định danh</span>
              <input
                type="text"
                value={form.subdomain}
                onChange={(e) => setForm({ ...form, subdomain: e.target.value })}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-blue-500 focus:outline-none"
              />
              <span className="text-[11px] text-slate-500">URL: /site/{form.subdomain || 'lamaison'}</span>
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">Custom Domain (Tùy chọn)</span>
              <input
                type="text"
                value={form.custom_domain}
                placeholder="www.tenmiencuaban.vn"
                onChange={(e) => setForm({ ...form, custom_domain: e.target.value })}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Palette className="h-4 w-4 text-sky-400" />
            <span>Global Config (Font & Màu chủ đạo)</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">Phông chữ toàn trang</span>
              <select
                value={form.fontFamily}
                onChange={(e) => setForm({ ...form, fontFamily: e.target.value })}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="Inter">Inter (Hiện đại)</option>
                <option value="Georgia">Georgia (Cổ điển / Sang trọng)</option>
                <option value="system-ui">System UI</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <span className="font-medium text-slate-300">Màu thương hiệu chủ đạo</span>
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
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white"
                />
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-800 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Đang lưu...' : 'Lưu Cài đặt'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
