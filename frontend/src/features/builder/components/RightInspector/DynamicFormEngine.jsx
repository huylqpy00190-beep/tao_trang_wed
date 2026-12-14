import React, { useState } from 'react';
import { Plus, Trash2, Image as ImageIcon, Braces, FolderOpen } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { resolveBindingString, buildDataBindingContext } from '../../../../renderer/DataBinder.js';
import MediaPickerModal from '../../../dashboard/MediaLibrary/MediaPickerModal.jsx';

const PRESET_SWATCHES = ['#ffffff', '#f8fafc', '#0f172a', '#2563eb', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444'];

const DATA_TOKENS = [
  { label: 'Tên DN', token: '{{business.name}}' },
  { label: 'SĐT', token: '{{business.phone}}' },
  { label: 'Địa chỉ', token: '{{business.address}}' },
];

/**
 * DynamicFormEngine:
 * Đọc `inspectorSchema` của khối đang chọn và tự động render các control chỉnh sửa theo thời gian thực:
 * - Text, Textarea (kèm gợi ý chèn nhanh biến {{business.*}})
 * - Color Picker (bảng chọn màu + mã Hex + dải màu gợi ý)
 * - Range Slider (thanh trượt + ô nhập số trực tiếp + đơn vị px/%)
 * - Image URL (ô nhập URL + biến {{business.logo_url}} + khung xem trước ảnh trực tiếp)
 * - Select, Boolean Switch, Menu List, Image List
 */
export default function DynamicFormEngine({ schema = [], values = {}, onChange }) {
  const business = useBuilderStore((s) => s.business);
  const bindingContext = buildDataBindingContext(business);

  // Quản lý callback khi mở MediaPickerModal cho bất kỳ trường image hoặc phần tử imageList nào
  const [pickerState, setPickerState] = useState({
    open: false,
    title: 'Chọn ảnh từ Thư viện Media',
    onPick: null,
  });

  const openMediaPicker = (title, onPickCallback) => {
    setPickerState({
      open: true,
      title,
      onPick: onPickCallback,
    });
  };

  if (!schema.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-800 p-5 text-center text-xs text-slate-500">
        Không có thuộc tính nào khớp với bộ lọc hiện tại.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {schema.map((field) => {
        const propKey = field.key || field.name;
        const currentVal = values[propKey];

        // 1. Boolean Pill Switch
        if (field.type === 'boolean') {
          const checked = Boolean(currentVal);
          return (
            <div
              key={propKey}
              className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2.5 text-xs"
            >
              <span className="font-medium text-slate-200">{field.label}</span>
              <button
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={() => onChange({ [propKey]: !checked })}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  checked ? 'bg-blue-600' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                    checked ? 'translate-x-4.5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          );
        }

        // 2. Range Slider + Numeric Input
        if (field.type === 'slider') {
          const min = field.min ?? 0;
          const max = field.max ?? 100;
          const step = field.step ?? 1;
          const numVal = Number(currentVal ?? min);

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-200">{field.label}</span>
                <div className="flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-1.5 py-0.5">
                  <input
                    type="number"
                    min={min}
                    max={max}
                    step={step}
                    value={numVal}
                    onChange={(e) => {
                      const parsed = Number(e.target.value);
                      if (!Number.isNaN(parsed)) {
                        onChange({ [propKey]: Math.min(max, Math.max(min, parsed)) });
                      }
                    }}
                    className="w-11 bg-transparent text-right font-mono text-[11px] text-sky-400 focus:outline-none"
                  />
                  {field.unit && <span className="text-[10px] text-slate-500">{field.unit}</span>}
                </div>
              </div>

              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={numVal}
                onChange={(e) => onChange({ [propKey]: Number(e.target.value) })}
                className="h-1.5 w-full appearance-none rounded-lg bg-slate-800 accent-blue-500 cursor-pointer"
              />
            </div>
          );
        }

        // 3. Color Picker + Hex Input + Preset Swatches
        if (field.type === 'color') {
          const colorVal = String(currentVal || '#000000');
          const safeHex = /^#[0-9A-Fa-f]{6}$/.test(colorVal) ? colorVal : '#000000';

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <span className="font-medium text-slate-200">{field.label}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={safeHex}
                  onChange={(e) => onChange({ [propKey]: e.target.value })}
                  className="h-8 w-10 shrink-0 rounded-md border border-slate-700 bg-slate-900 p-0.5 cursor-pointer"
                />
                <input
                  type="text"
                  value={colorVal}
                  onChange={(e) => onChange({ [propKey]: e.target.value })}
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-100 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {PRESET_SWATCHES.map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    title={swatch}
                    onClick={() => onChange({ [propKey]: swatch })}
                    style={{ backgroundColor: swatch }}
                    className={`h-4 w-4 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                      colorVal.toLowerCase() === swatch ? 'border-sky-400 ring-2 ring-sky-400/50' : 'border-slate-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          );
        }

        // 4. Select Dropdown
        if (field.type === 'select') {
          return (
            <label
              key={propKey}
              className="flex flex-col gap-1.5 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <span className="font-medium text-slate-200">{field.label}</span>
              <select
                value={currentVal ?? ''}
                onChange={(e) => onChange({ [propKey]: e.target.value })}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100 focus:border-blue-500 focus:outline-none"
              >
                {(field.options || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          );
        }

        // 5. Image URL + Nút "Chọn từ Thư viện" + Binding Preview
        if (field.type === 'image') {
          const rawUrl = String(currentVal ?? '');
          const previewUrl = resolveBindingString(rawUrl, bindingContext, { raw: true });
          const hasPreview = Boolean(previewUrl && !previewUrl.includes('{{'));

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-200">{field.label}</span>
                <button
                  type="button"
                  title="Dùng Logo từ Hồ sơ Doanh nghiệp"
                  onClick={() => onChange({ [propKey]: '{{business.logo_url}}' })}
                  className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-400 hover:bg-slate-700 cursor-pointer"
                >
                  {'{{logo}}'}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={rawUrl}
                  placeholder={field.placeholder || 'https://...'}
                  onChange={(e) => onChange({ [propKey]: e.target.value })}
                  className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    openMediaPicker(`Chọn ảnh: ${field.label}`, (pickedUrl) => {
                      onChange({ [propKey]: pickedUrl });
                    })
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-teal-500/50 bg-teal-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-teal-300 transition-colors hover:bg-teal-500/25 cursor-pointer"
                >
                  <FolderOpen className="h-3.5 w-3.5" />
                  <span>Chọn từ Thư viện</span>
                </button>
              </div>

              {hasPreview ? (
                <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
                  <img src={previewUrl} alt="Preview" className="h-24 w-full object-cover" />
                </div>
              ) : (
                <div className="flex h-16 items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-800 text-[11px] text-slate-500">
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Xem trước hình ảnh</span>
                </div>
              )}
            </div>
          );
        }

        // 6. Menu List Editor (NavClassic)
        if (field.type === 'menuList') {
          const list = Array.isArray(currentVal) ? currentVal : [];
          const updateItem = (idx, patch) => {
            onChange({
              [propKey]: list.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
            });
          };
          const addItem = () => {
            onChange({ [propKey]: [...list, { label: 'Mục mới', href: '#' }] });
          };
          const removeItem = (idx) => {
            onChange({ [propKey]: list.filter((_, i) => i !== idx) });
          };

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-200">{field.label}</span>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1 rounded-md bg-blue-600/20 px-2 py-1 text-[11px] font-medium text-sky-400 hover:bg-blue-600/30 cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> Thêm link
                </button>
              </div>

              <div className="space-y-1.5">
                {list.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/70 p-1.5"
                  >
                    <input
                      type="text"
                      value={item.label || ''}
                      placeholder="Tên mục"
                      onChange={(e) => updateItem(idx, { label: e.target.value })}
                      className="w-1/2 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 focus:border-blue-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={item.href || ''}
                      placeholder="#section"
                      onChange={(e) => updateItem(idx, { href: e.target.value })}
                      className="w-1/2 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-300 focus:border-blue-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(idx)}
                      className="rounded p-1 text-slate-500 hover:bg-red-500/15 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        // 7. Image List Editor (Mosaic5)
        if (field.type === 'imageList') {
          const list = Array.isArray(currentVal) ? currentVal : [];
          const updateImage = (idx, patch) => {
            onChange({
              [propKey]: list.map((img, i) => (i === idx ? { ...img, ...patch } : img)),
            });
          };

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <span className="font-medium text-slate-200">{field.label}</span>
              {list.map((img, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-1.5 rounded-lg border border-slate-800 bg-slate-950/80 p-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={img.url}
                        alt={img.caption || `Ảnh ${idx + 1}`}
                        className="h-9 w-12 shrink-0 rounded object-cover bg-slate-800"
                      />
                      <span className="truncate text-[11px] font-semibold text-slate-300">
                        Ảnh #{idx + 1} {idx === 0 && <span className="text-sky-400">(2×2)</span>}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openMediaPicker(`Chọn Ảnh #${idx + 1}`, (pickedUrl, item) => {
                          updateImage(idx, {
                            url: pickedUrl,
                            ...(item?.title && !img.caption ? { caption: item.title } : {}),
                          });
                        })
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-teal-500/40 bg-teal-500/15 px-2 py-1 text-[10px] font-semibold text-teal-300 hover:bg-teal-500/25 cursor-pointer"
                    >
                      <FolderOpen className="h-3 w-3" />
                      <span>Thư viện</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={img.url || ''}
                    placeholder="URL hình ảnh..."
                    onChange={(e) => updateImage(idx, { url: e.target.value })}
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={img.caption || ''}
                    placeholder="Chú thích ảnh..."
                    onChange={(e) => updateImage(idx, { caption: e.target.value })}
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          );
        }

        // 8. Textarea & Default Text Input (kèm chip chèn biến Data-Binding nhanh)
        const strValue = String(currentVal ?? '');
        const appendToken = (token) => {
          const separator = strValue && !strValue.endsWith(' ') ? ' ' : '';
          onChange({ [propKey]: `${strValue}${separator}${token}` });
        };

        return (
          <div
            key={propKey}
            className="flex flex-col gap-1.5 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
          >
            <span className="font-medium text-slate-200">{field.label}</span>

            {field.type === 'textarea' ? (
              <textarea
                rows={3}
                value={strValue}
                placeholder={field.placeholder || ''}
                onChange={(e) => onChange({ [propKey]: e.target.value })}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            ) : (
              <input
                type="text"
                value={strValue}
                placeholder={field.placeholder || ''}
                onChange={(e) => onChange({ [propKey]: e.target.value })}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            )}

            {/* Gợi ý chèn nhanh biến Hồ sơ Doanh nghiệp */}
            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              <Braces className="h-3 w-3 text-slate-500 mr-0.5" />
              {DATA_TOKENS.map((t) => (
                <button
                  key={t.token}
                  type="button"
                  title={`Chèn biến ${t.token}`}
                  onClick={() => appendToken(t.token)}
                  className="rounded bg-slate-800/90 px-1.5 py-0.5 text-[10px] text-slate-400 transition-colors hover:bg-slate-700 hover:text-sky-300 cursor-pointer"
                >
                  +{t.label}
                </button>
              ))}
            </div>
          </div>
        );
      })}

      {/* Modal chọn hoặc tải ảnh trực tiếp cho RightInspector */}
      <MediaPickerModal
        isOpen={pickerState.open}
        modalTitle={pickerState.title}
        defaultCategory={business?.industry || 'all'}
        onClose={() => setPickerState((prev) => ({ ...prev, open: false }))}
        onSelect={(url, item) => pickerState.onPick?.(url, item)}
      />
    </div>
  );
}
