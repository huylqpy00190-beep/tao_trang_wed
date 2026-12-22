import React, { useState } from 'react';
import {
  Image as ImageIcon,
  UploadCloud,
  FolderOpen,
  Check,
  X,
  Globe,
  Link2,
} from 'lucide-react';
import MediaPickerModal from '../MediaLibrary/MediaPickerModal.jsx';
import { useTranslation } from '../../../i18n/index.js';

/**
 * 8 Ảnh bìa nhận diện nhanh theo chủ đề Nhà hàng / F&B
 * Giúp người dùng phân biệt trực quan từng dự án trong "Website của tôi" chỉ với 1 chạm
 */
export const WEBSITE_COVER_PRESETS = [
  {
    id: 'seafood_ocean',
    label: 'Hải sản Biển',
    url: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'bistro_steak',
    label: 'Bistro & Steak',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'fine_dining',
    label: 'Fine Dining',
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'garden_rooftop',
    label: 'Sân vườn',
    url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'omakase_heritage',
    label: 'Á Đông & Omakase',
    url: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'family_banquet',
    label: 'Tiệc & Buffet',
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'wine_lounge',
    label: 'Hầm Vang & Bar',
    url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'bbq_hotpot',
    label: 'Lẩu Nướng BBQ',
    url: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'vegetarian_zen',
    label: 'Chay Thực Dưỡng',
    url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'cafe_bakery',
    label: 'Brunch & Cafe',
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80',
  },
];

export default function WebsiteCoverPicker({
  value = '',
  onChange,
  previewName = '',
  previewSubdomain = '',
  compact = false,
}) {
  const { t } = useTranslation();
  const [pickerState, setPickerState] = useState({ open: false, tab: 'library' });
  const [showUrlInput, setShowUrlInput] = useState(false);

  const currentUrl = (value || '').trim();

  return (
    <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/45 p-4">
      {/* Tiêu đề & Cụm nút Tải ảnh máy tính / Thư viện / Link URL */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-4 w-4 shrink-0 text-teal-400" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {t('dashboard.coverPicker.title')}
            </span>
            <p className="m-0 text-[11px] text-slate-400">
              {t('dashboard.coverPicker.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPickerState({ open: true, tab: 'upload' })}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-teal-500/40 bg-teal-500/15 px-3 py-1.5 text-[11px] font-bold text-teal-300 transition-colors hover:bg-teal-500/25 cursor-pointer"
          >
            <UploadCloud className="h-3.5 w-3.5 shrink-0" />
            <span>{t('dashboard.coverPicker.uploadBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => setPickerState({ open: true, tab: 'library' })}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 cursor-pointer"
          >
            <FolderOpen className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span>{t('dashboard.coverPicker.libraryBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowUrlInput((v) => !v)}
            title={t('dashboard.coverPicker.urlTooltip')}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
              showUrlInput
                ? 'border-blue-500 bg-blue-600/20 text-sky-300'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Link2 className="h-3.5 w-3.5 shrink-0" />
            <span>{t('dashboard.coverPicker.urlBtn')}</span>
          </button>
        </div>
      </div>

      {/* Ô nhập URL trực tiếp (tùy chọn mở rộng) */}
      {showUrlInput && (
        <div className="flex items-center gap-2">
          <input
            type="url"
            value={currentUrl}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={t('dashboard.coverPicker.urlPlaceholder')}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-teal-400 focus:outline-none"
          />
          {currentUrl && (
            <button
              type="button"
              onClick={() => onChange?.('')}
              className="whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              {t('common.clear')}
            </button>
          )}
        </div>
      )}

      {/* Bố cục: Khung xem trước Thẻ Website bên trái + Lưới 8 Hình mẫu chọn nhanh bên phải */}
      <div className={`grid grid-cols-1 gap-3.5 ${compact ? '' : 'sm:grid-cols-12'}`}>
        {/* Khung Preview trực quan đúng tỷ lệ thẻ trong "Website của tôi" */}
        <div className={compact ? '' : 'sm:col-span-5'}>
          <div className="relative h-32 w-full overflow-hidden rounded-xl border border-slate-700/90 bg-slate-950 shadow-inner">
            {currentUrl ? (
              <>
                <img
                  src={currentUrl}
                  alt={previewName || t('dashboard.coverPicker.title')}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <button
                  type="button"
                  title={t('dashboard.coverPicker.removeTooltip')}
                  onClick={() => onChange?.('')}
                  className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950/80 text-slate-300 backdrop-blur-md transition-colors hover:bg-red-600 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 px-2 text-center text-slate-500">
                <Globe className="h-7 w-7 text-slate-600" />
                <span className="mt-1 text-[10px] font-medium text-slate-400">
                  {t('dashboard.coverPicker.noCover')}
                </span>
              </div>
            )}

            {/* Nhãn mô phỏng tên Website trên thẻ */}
            <div className="pointer-events-none absolute inset-x-2.5 bottom-2">
              <div className="truncate text-xs font-bold text-white drop-shadow">
                {previewName || t('dashboard.coverPicker.previewFallbackName')}
              </div>
              <div className="truncate font-mono text-[10px] text-sky-300">
                /site/{previewSubdomain || 'subdomain'}
              </div>
            </div>
          </div>
        </div>

        {/* Lưới 8 Ảnh chủ đề chọn nhanh 1 chạm */}
        <div className={compact ? '' : 'sm:col-span-7'}>
          <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>{t('dashboard.coverPicker.quickPresetHint')}</span>
            {currentUrl && (
              <button
                type="button"
                onClick={() => onChange?.('')}
                className="shrink-0 text-[11px] text-slate-400 underline hover:text-slate-200 cursor-pointer"
              >
                {t('dashboard.coverPicker.useDefaultFrame')}
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {WEBSITE_COVER_PRESETS.map((preset) => {
              const isSelected = currentUrl === preset.url;
              const presetLabel = t(`dashboard.coverPicker.presets.${preset.id}`);
              return (
                <button
                  key={preset.id}
                  type="button"
                  title={presetLabel}
                  onClick={() => onChange?.(preset.url)}
                  className={`group relative h-14 overflow-hidden rounded-lg border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-teal-400 ring-2 ring-teal-400/50'
                      : 'border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={presetLabel}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <span className="absolute inset-x-1.5 bottom-1 truncate text-[10px] font-bold text-white">
                    {presetLabel}
                  </span>
                  {isSelected && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-teal-500 text-slate-950 shadow">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <MediaPickerModal
        isOpen={pickerState.open}
        initialTab={pickerState.tab}
        modalTitle={t('dashboard.coverPicker.modalTitle')}
        onClose={() => setPickerState((prev) => ({ ...prev, open: false }))}
        onSelect={(pickedUrl) => onChange?.(pickedUrl)}
      />
    </div>
  );
}
