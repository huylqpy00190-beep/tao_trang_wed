import React from 'react';
import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES, useTranslation } from './LanguageContext.jsx';

/**
 * Bộ chọn ngôn ngữ giao diện hệ thống gọn nhẹ (VI | EN | DE):
 * - variant="sidebar": Đặt trong Sidebar của Dashboard (hiển thị nhãn + segmented 3 ngôn ngữ).
 * - variant="toolbar": Đặt trên Top Toolbar của Builder Studio & Header Mobile (h-8, shrink-0, 1 dòng gọn gàng).
 */
export default function LanguageSwitcher({ variant = 'toolbar', className = '' }) {
  const { lang, setLang, t } = useTranslation();

  if (variant === 'sidebar') {
    return (
      <div
        className={`rounded-xl border border-slate-800/90 bg-slate-900/60 p-2.5 ${className}`.trim()}
      >
        <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <Globe className="h-3 w-3 shrink-0 text-sky-400" />
            <span className="truncate">{t('dashboard.sidebar.languageLabel')}</span>
          </span>
          <span className="shrink-0 font-mono text-[10px] font-semibold uppercase text-sky-400">
            {lang.toUpperCase()}
          </span>
        </div>

        <div
          role="group"
          aria-label={t('meta.switcherLabel')}
          className="grid grid-cols-3 gap-1 rounded-lg border border-slate-800 bg-slate-950 p-0.5"
        >
          {SUPPORTED_LANGUAGES.map((item) => {
            const active = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                title={item.label}
                aria-pressed={active}
                onClick={() => setLang(item.code)}
                className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-bold tracking-wide transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                }`}
              >
                {item.shortCode}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t('meta.switcherLabel')}
      title={t('meta.switcherLabel')}
      className={`inline-flex h-8 shrink-0 items-center gap-0.5 rounded-lg border border-slate-800 bg-slate-900 p-0.5 select-none ${className}`.trim()}
    >
      <span className="hidden items-center pl-1.5 pr-1 text-sky-400 sm:inline-flex">
        <Globe className="h-3.5 w-3.5 shrink-0" />
      </span>
      {SUPPORTED_LANGUAGES.map((item) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            title={item.label}
            aria-pressed={active}
            onClick={() => setLang(item.code)}
            className={`inline-flex h-full items-center justify-center whitespace-nowrap rounded-md px-1.5 text-[11px] font-bold tracking-wide transition-colors sm:px-2 cursor-pointer ${
              active
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
            }`}
          >
            {item.shortCode}
          </button>
        );
      })}
    </div>
  );
}
