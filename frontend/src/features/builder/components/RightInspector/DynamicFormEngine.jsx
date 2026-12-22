import React, { useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  Image as ImageIcon,
  Braces,
  FolderOpen,
  ChevronDown,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Copy,
} from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore.js';
import { resolveBindingString, buildDataBindingContext } from '../../../../renderer/DataBinder.js';
import { resolveCardArray } from '../../../../renderer/BlockEditContext.jsx';
import MediaPickerModal from '../../../dashboard/MediaLibrary/MediaPickerModal.jsx';
import {
  GLOBAL_COLOR_KEYS,
  QUICK_COLORS,
  GRANULAR_COLOR_KEYS,
  normalizeHex,
  parseHexColor,
  resolveBlockColors,
  slugifyAnchor,
} from '../../../../shared/blockTheme.js';
import { useTranslation } from '../../../../i18n/index.js';

function QuickColorSwatches({ current, onPick }) {
  const { t, tSchemaText } = useTranslation();
  const active = current ? normalizeHex(current) : '';
  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-1">
      <span className="mr-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
        {t('studio.inspector.swatchesLabel')}
      </span>
      {QUICK_COLORS.map((c) => (
        <button
          key={c.hex}
          type="button"
          title={`${tSchemaText(c.name)} ${c.hex}`}
          onClick={() => onPick?.(c.hex)}
          style={{ backgroundColor: c.hex }}
          className={`h-[18px] w-[18px] rounded-full border transition-transform hover:scale-125 cursor-pointer ${
            active === c.hex ? 'border-sky-400 ring-2 ring-sky-400/60' : 'border-slate-600'
          }`}
        />
      ))}
    </div>
  );
}

const GLOBAL_COLOR_ALIASES = [
  ...GLOBAL_COLOR_KEYS,
  'ctaColor',
  'goldAccent',
  'topBarBg',
  'topBarTextColor',
  'wrapperBg',
  'pillBg',
];

function ColorAccordion({ title, subtitle, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left cursor-pointer"
      >
        <span className="min-w-0">
          <span className="block truncate text-[11px] font-bold uppercase tracking-wider text-slate-200">{title}</span>
          {subtitle && <span className="block truncate text-[10px] text-slate-500">{subtitle}</span>}
        </span>
        <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="space-y-2 border-t border-slate-800/80 px-3 py-3">{children}</div>}
    </div>
  );
}

/**
 * DynamicFormEngine:
 * Đọc `inspectorSchema` của khối đang chọn và tự động render các control chỉnh sửa theo thời gian thực:
 * - Text, Textarea (kèm gợi ý chèn nhanh biến {{business.*}})
 * - Color Picker (bảng chọn màu + mã Hex + dải màu gợi ý)
 * - Range Slider (thanh trượt + ô nhập số trực tiếp + đơn vị px/%)
 * - Image URL (ô nhập URL + biến {{business.logo_url}} + khung xem trước ảnh trực tiếp)
 * - Select, Boolean Switch, Menu List, Image List, Card List (Thêm / Xoá / Nhân bản / Sắp xếp thẻ)
 */
export default function DynamicFormEngine({ schema = [], values = {}, defaultProps = {}, onChange }) {
  const { t, tSchemaText } = useTranslation();
  const business = useBuilderStore((s) => s.business);
  const bindingContext = buildDataBindingContext(business);

  const dataTokens = useMemo(
    () => [
      { label: t('studio.inspector.tokens.businessName'), token: '{{business.name}}' },
      { label: t('studio.inspector.tokens.phone'), token: '{{business.phone}}' },
      { label: t('studio.inspector.tokens.address'), token: '{{business.address}}' },
    ],
    [t]
  );

  // Quản lý thẻ đang mở rộng trong các danh sách cardList theo khoá `${propKey}:${idx}`
  const [expandedCards, setExpandedCards] = useState({});

  // Quản lý callback khi mở MediaPickerModal cho bất kỳ trường image, imageList hoặc cardList nào
  const [pickerState, setPickerState] = useState({
    open: false,
    title: '',
    onPick: null,
  });

  const openMediaPicker = (title, onPickCallback) => {
    setPickerState({
      open: true,
      title,
      onPick: onPickCallback,
    });
  };

  const toggleCardExpand = (propKey, idx) => {
    const mapKey = `${propKey}:${idx}`;
    setExpandedCards((prev) => ({ ...prev, [mapKey]: !prev[mapKey] }));
  };

  const theme = useMemo(() => resolveBlockColors(values || {}, defaultProps || {}), [values, defaultProps]);

  const groupedColors = { global: [], header: [], card: [], featuredButton: [] };
  const restSchema = [];
  for (const field of schema) {
    if (field.type === 'color') {
      const group = field.group || (GLOBAL_COLOR_ALIASES.includes(field.key) ? 'global' : null);
      if (group && groupedColors[group]) {
        groupedColors[group].push(field);
        continue;
      }
    }
    restSchema.push(field);
  }

  const resetAllColors = () => {
    if (!onChange) return;
    const cleared = {};
    for (const key of [...GLOBAL_COLOR_ALIASES, ...GRANULAR_COLOR_KEYS]) cleared[key] = '';
    onChange(cleared);
  };

  const renderColorControl = (field, granular = false) => {
    const rawValue = values?.[field.key];
    const autoValue = theme?.[field.key] || '';
    const displayValue = granular
      ? rawValue || autoValue
      : rawValue || defaultProps?.[field.key] || '';
    const inputValue = parseHexColor(displayValue) ? normalizeHex(displayValue) : '#000000';
    const isAuto = granular && !rawValue;
    return (
      <div key={field.key}>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-[11px] font-medium text-slate-300">
            {tSchemaText(field.label)}
          </div>
          {isAuto && (
            <div className="truncate text-[10px] text-slate-500">
              {t('studio.inspector.autoColor')}{autoValue ? `: ${autoValue}` : ''}
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <input
            type="color"
            value={inputValue}
            onChange={(e) => onChange?.({ [field.key]: e.target.value })}
            className="h-7 w-9 cursor-pointer rounded-md border border-slate-700 bg-slate-900 p-0.5"
          />
          <input
            type="text"
            value={displayValue}
            spellCheck={false}
            onChange={(e) => onChange?.({ [field.key]: e.target.value })}
            className="w-[74px] rounded-md border border-slate-700 bg-slate-950 px-1.5 py-1 font-mono text-[10px] text-slate-200 focus:border-sky-500 focus:outline-none"
          />
          {granular && rawValue && (
            <button
              type="button"
              title={t('studio.inspector.clearOverrideTooltip')}
              onClick={() => onChange?.({ [field.key]: '' })}
              className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-xs text-slate-400 hover:border-slate-500 hover:text-white cursor-pointer"
            >
              ×
            </button>
          )}
        </div>
      </div>
      <QuickColorSwatches current={displayValue} onPick={(hex) => onChange?.({ [field.key]: hex })} />
      </div>
    );
  };

  if (!schema.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-800 p-5 text-center text-xs text-slate-500">
        {t('studio.inspector.noMatchingProps')}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {restSchema.map((field) => {
        const propKey = field.key || field.name;
        const currentVal = values[propKey] !== undefined ? values[propKey] : defaultProps[propKey];
        const fieldLabel = tSchemaText(field.label);

        // 1. Boolean Pill Switch
        if (field.type === 'boolean') {
          const checked = Boolean(currentVal);
          return (
            <div
              key={propKey}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-900/50 px-3 py-2.5 text-xs"
            >
              <span className="font-medium text-slate-200">{fieldLabel}</span>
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
                    checked ? 'translate-x-[18px]' : 'translate-x-1'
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
                <span className="font-medium text-slate-200">{fieldLabel}</span>
                <div className="flex shrink-0 items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-1.5 py-0.5">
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

        // 2b. Anchor ID (chuẩn hóa slug: bỏ dấu, khoảng trắng -> '-')
        if (field.type === 'anchor') {
          const slug = slugifyAnchor(values[propKey] || '');
          const defaultSlug = slugifyAnchor(defaultProps?.[propKey] || '');
          return (
            <div key={propKey}>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {fieldLabel}
              </label>
              <div className="flex items-center overflow-hidden rounded-lg border border-slate-700 bg-slate-900 focus-within:border-sky-500">
                <span className="shrink-0 border-r border-slate-700 bg-slate-800/70 px-2.5 py-2 font-mono text-xs text-slate-400">#</span>
                <input
                  type="text"
                  value={values[propKey] ?? ''}
                  spellCheck={false}
                  placeholder={defaultSlug || 'gallery'}
                  onChange={(e) => onChange?.({ [propKey]: slugifyAnchor(e.target.value) })}
                  className="w-full bg-transparent px-2.5 py-2 font-mono text-xs text-slate-100 placeholder-slate-600 focus:outline-none"
                />
              </div>
              <p className="mt-1 font-mono text-[10px] text-slate-500">
                {slug
                  ? t('studio.inspector.anchorBoundTo', { slug })
                  : defaultSlug
                    ? t('studio.inspector.anchorDefault', { slug: defaultSlug })
                    : t('studio.inspector.anchorLeaveBlank')}
              </p>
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
              <span className="font-medium text-slate-200">{fieldLabel}</span>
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

              <QuickColorSwatches current={colorVal} onPick={(hex) => onChange({ [propKey]: hex })} />
            </div>
          );
        }

        // 4. Select Dropdown / Segmented Pill Toggle (khi <= 3 lựa chọn như Đổi Trái / Phải)
        if (field.type === 'select') {
          const opts = field.options || [];
          if (opts.length >= 2 && opts.length <= 3) {
            return (
              <div
                key={propKey}
                className="flex flex-col gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
              >
                <span className="font-medium text-slate-200">{fieldLabel}</span>
                <div className="grid gap-1.5 rounded-xl border border-slate-800 bg-slate-950 p-1" style={{ gridTemplateColumns: `repeat(${opts.length}, minmax(0, 1fr))` }}>
                  {opts.map((opt) => {
                    const active = String(currentVal ?? opts[0]?.value) === String(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onChange({ [propKey]: opt.value })}
                        className={`rounded-lg px-2 py-1.5 text-center text-[11px] font-semibold leading-tight transition-all cursor-pointer ${
                          active
                            ? 'bg-blue-600 text-white shadow'
                            : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                        }`}
                      >
                        {tSchemaText(opt.label)}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          return (
            <label
              key={propKey}
              className="flex flex-col gap-1.5 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <span className="font-medium text-slate-200">{fieldLabel}</span>
              <select
                value={currentVal ?? ''}
                onChange={(e) => onChange({ [propKey]: e.target.value })}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100 focus:border-blue-500 focus:outline-none"
              >
                {opts.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {tSchemaText(opt.label)}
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
                <span className="font-medium text-slate-200">{fieldLabel}</span>
                <button
                  type="button"
                  title={t('studio.inspector.useBusinessLogoTooltip')}
                  onClick={() => onChange({ [propKey]: '{{business.logo_url}}' })}
                  className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-400 hover:bg-slate-700 cursor-pointer"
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
                    openMediaPicker(
                      t('studio.inspector.pickImageTitle', { label: fieldLabel }),
                      (pickedUrl) => {
                        onChange({ [propKey]: pickedUrl });
                      }
                    )
                  }
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-teal-500/50 bg-teal-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-teal-300 transition-colors hover:bg-teal-500/25 cursor-pointer"
                >
                  <FolderOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{t('common.chooseFromLibrary')}</span>
                </button>
              </div>

              {hasPreview ? (
                <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
                  <img src={previewUrl} alt={t('common.preview')} className="h-24 w-full object-cover" />
                </div>
              ) : (
                <div className="flex h-16 items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-800 text-[11px] text-slate-500">
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>{t('studio.inspector.imagePreviewPlaceholder')}</span>
                </div>
              )}
            </div>
          );
        }

        // 6. Menu List Editor (NavClassic, NavDoubleBar, NavFloatingPill)
        if (field.type === 'menuList') {
          const list = Array.isArray(currentVal) ? currentVal : [];
          const updateItem = (idx, patch) => {
            onChange({
              [propKey]: list.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
            });
          };
          const addItem = () => {
            onChange({
              [propKey]: [...list, { label: t('studio.inspector.newMenuItem'), href: '#' }],
            });
          };
          const removeItem = (idx) => {
            onChange({ [propKey]: list.filter((_, i) => i !== idx) });
          };

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-200">
                  {fieldLabel} <span className="text-slate-500">({list.length})</span>
                </span>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-blue-600/20 px-2 py-1 text-[11px] font-medium text-sky-400 hover:bg-blue-600/30 cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> {t('studio.inspector.addLinkBtn')}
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
                      placeholder={t('studio.inspector.menuItemPlaceholder')}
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
                      title={t('studio.inspector.deleteItemTooltip')}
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

        // 7. Image List Editor (Mosaic5 — hỗ trợ Thêm ảnh & Xoá ảnh)
        if (field.type === 'imageList') {
          const list = Array.isArray(currentVal) ? currentVal : [];
          const updateImage = (idx, patch) => {
            onChange({
              [propKey]: list.map((img, i) => (i === idx ? { ...img, ...patch } : img)),
            });
          };
          const addImage = () => {
            onChange({
              [propKey]: [
                ...list,
                {
                  url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
                  caption: t('studio.inspector.imageNumber', { index: list.length + 1 }),
                },
              ],
            });
          };
          const removeImage = (idx) => {
            onChange({ [propKey]: list.filter((_, i) => i !== idx) });
          };

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/40 p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-200">
                  {fieldLabel} <span className="text-slate-500">({list.length})</span>
                </span>
                <button
                  type="button"
                  onClick={addImage}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-teal-500/40 bg-teal-500/15 px-2 py-1 text-[11px] font-semibold text-teal-300 hover:bg-teal-500/25 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                  <span>{t('studio.inspector.addImageCardBtn')}</span>
                </button>
              </div>

              {list.length === 0 && (
                <div className="rounded-lg border border-dashed border-slate-800 p-3 text-center text-[11px] text-slate-500">
                  {t('studio.inspector.emptyImageList')}
                </div>
              )}

              {list.map((img, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-1.5 rounded-lg border border-slate-800 bg-slate-950/80 p-2"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <img
                        src={img.url}
                        alt={
                          img.caption ||
                          t('studio.inspector.imageNumber', { index: idx + 1 })
                        }
                        className="h-9 w-12 shrink-0 rounded bg-slate-800 object-cover"
                      />
                      <span className="truncate text-[11px] font-semibold text-slate-300">
                        {t('studio.inspector.imageNumber', { index: idx + 1 })}{' '}
                        {idx === 0 && list.length >= 5 && <span className="text-sky-400">(2×2)</span>}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          openMediaPicker(
                            t('studio.inspector.pickImageNumberTitle', { index: idx + 1 }),
                            (pickedUrl, item) => {
                              updateImage(idx, {
                                url: pickedUrl,
                                ...(item?.title && !img.caption ? { caption: item.title } : {}),
                              });
                            }
                          )
                        }
                        className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-teal-500/40 bg-teal-500/15 px-2 py-1 text-[10px] font-semibold text-teal-300 hover:bg-teal-500/25 cursor-pointer"
                      >
                        <FolderOpen className="h-3 w-3" />
                        <span>{t('common.library')}</span>
                      </button>

                      <button
                        type="button"
                        title={t('studio.inspector.deleteImageCardTooltip')}
                        onClick={() => removeImage(idx)}
                        className="rounded-md border border-red-900/50 bg-red-950/40 p-1 text-red-400 transition-colors hover:bg-red-600 hover:text-white cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={img.url || ''}
                    placeholder={t('studio.inspector.imageUrlPlaceholder')}
                    onChange={(e) => updateImage(idx, { url: e.target.value })}
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={img.caption || ''}
                    placeholder={t('studio.inspector.imageCaptionPlaceholder')}
                    onChange={(e) => updateImage(idx, { caption: e.target.value })}
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          );
        }

        // 8. Card List Editor (Thêm thẻ, Xoá thẻ, Nhân bản, Đổi thứ tự & Chỉnh sửa chi tiết từng thẻ)
        if (field.type === 'cardList') {
          const fallbackItems = field.defaultItems || defaultProps[propKey] || [];
          const list = resolveCardArray(
            values,
            propKey,
            field.resolveInitial,
            fallbackItems,
            field.normalizeItem
          );
          const itemLabel = field.itemLabel
            ? tSchemaText(field.itemLabel)
            : t('studio.inspector.defaultCardItem');
          const addLabel = field.addLabel
            ? tSchemaText(field.addLabel)
            : t('studio.inspector.defaultAddCard');
          const subFields = Array.isArray(field.fields) ? field.fields : [];

          const commitList = (nextList) => {
            onChange({ [propKey]: nextList });
          };

          const handleAddCard = () => {
            const nextIdx = list.length;
            const template = field.defaultItem
              ? JSON.parse(JSON.stringify(field.defaultItem))
              : {};
            commitList([...list, template]);
            setExpandedCards((prev) => ({ ...prev, [`${propKey}:${nextIdx}`]: true }));
          };

          const handleRemoveCard = (idx) => {
            commitList(list.filter((_, i) => i !== idx));
          };

          const handleDuplicateCard = (idx) => {
            const cloned = JSON.parse(JSON.stringify(list[idx] || {}));
            const next = [...list];
            next.splice(idx + 1, 0, cloned);
            commitList(next);
            setExpandedCards((prev) => ({ ...prev, [`${propKey}:${idx + 1}`]: true }));
          };

          const handleMoveCard = (idx, dir) => {
            const targetIdx = dir === 'up' ? idx - 1 : idx + 1;
            if (targetIdx < 0 || targetIdx >= list.length) return;
            const next = [...list];
            const [moved] = next.splice(idx, 1);
            next.splice(targetIdx, 0, moved);
            commitList(next);
          };

          const handleUpdateCardField = (idx, subKey, subVal) => {
            commitList(
              list.map((card, i) => (i === idx ? { ...card, [subKey]: subVal } : card))
            );
          };

          return (
            <div
              key={propKey}
              className="flex flex-col gap-2.5 rounded-xl border border-teal-500/30 bg-slate-900/60 p-3 text-xs"
            >
              {/* Header Danh sách thẻ + Nút Thêm thẻ */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-100">
                  {fieldLabel}{' '}
                  <span className="rounded-full bg-teal-500/20 px-1.5 py-0.5 text-[10px] text-teal-300">
                    {list.length}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleAddCard}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-teal-500/50 bg-teal-500/20 px-2.5 py-1 text-[11px] font-bold text-teal-300 transition-colors hover:bg-teal-500/30 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{addLabel}</span>
                </button>
              </div>

              {list.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/60 p-4 text-center text-[11px] text-slate-500">
                  {t('studio.inspector.emptyCardGroup', { item: itemLabel, add: addLabel })}
                </div>
              ) : (
                <div className="space-y-2">
                  {list.map((card, idx) => {
                    const isOpen = Boolean(expandedCards[`${propKey}:${idx}`]);
                    const rawTitle = field.titleKey ? card?.[field.titleKey] : '';
                    const displayTitle = rawTitle
                      ? resolveBindingString(String(rawTitle), bindingContext)
                      : `${itemLabel} #${idx + 1}`;
                    const rawSubtitle = field.subtitleKey ? card?.[field.subtitleKey] : '';
                    const thumbUrl = field.imageKey
                      ? resolveBindingString(String(card?.[field.imageKey] || ''), bindingContext, { raw: true })
                      : '';
                    const hasThumb = Boolean(thumbUrl && !thumbUrl.includes('{{'));

                    return (
                      <div
                        key={idx}
                        className={`overflow-hidden rounded-xl border transition-colors ${
                          isOpen
                            ? 'border-teal-500/50 bg-slate-950/95'
                            : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                        }`}
                      >
                        {/* Thanh tiêu đề từng thẻ + Nút Sắp xếp / Nhân bản / Xoá */}
                        <div className="flex items-center justify-between gap-1.5 px-2 py-2">
                          <button
                            type="button"
                            onClick={() => toggleCardExpand(propKey, idx)}
                            className="flex min-w-0 flex-1 items-center gap-2 text-left cursor-pointer"
                          >
                            {isOpen ? (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                            )}

                            {hasThumb && (
                              <img
                                src={thumbUrl}
                                alt={displayTitle}
                                className="h-7 w-9 shrink-0 rounded bg-slate-800 object-cover"
                              />
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[11px] font-bold text-slate-200">
                                {displayTitle}
                              </div>
                              {rawSubtitle && (
                                <div className="truncate text-[10px] font-medium text-amber-400">
                                  {rawSubtitle}
                                </div>
                              )}
                            </div>
                          </button>

                          <div className="flex shrink-0 items-center gap-0.5">
                            <button
                              type="button"
                              title={t('studio.inspector.moveCardUpTooltip')}
                              disabled={idx === 0}
                              onClick={() => handleMoveCard(idx, 'up')}
                              className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              title={t('studio.inspector.moveCardDownTooltip')}
                              disabled={idx === list.length - 1}
                              onClick={() => handleMoveCard(idx, 'down')}
                              className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowDown className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              title={t('studio.inspector.duplicateCardTooltip')}
                              onClick={() => handleDuplicateCard(idx)}
                              className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-sky-300 cursor-pointer"
                            >
                              <Copy className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              title={t('studio.inspector.deleteCardItemTooltip', {
                                item: itemLabel,
                              })}
                              onClick={() => handleRemoveCard(idx)}
                              className="rounded p-1 text-red-400 hover:bg-red-600 hover:text-white cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Nội dung chi tiết các trường bên trong thẻ */}
                        {isOpen && (
                          <div className="space-y-2.5 border-t border-slate-800/90 bg-slate-900/50 p-2.5">
                            {subFields.map((sf) => {
                              const sfVal = card?.[sf.key];
                              const sfLabel = tSchemaText(sf.label);

                              if (sf.type === 'boolean') {
                                const checked = Boolean(sfVal);
                                return (
                                  <div
                                    key={sf.key}
                                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-2"
                                  >
                                    <span className="text-[11px] font-medium text-slate-300">
                                      {sfLabel}
                                    </span>
                                    <button
                                      type="button"
                                      role="switch"
                                      aria-checked={checked}
                                      onClick={() => handleUpdateCardField(idx, sf.key, !checked)}
                                      className={`relative inline-flex h-[18px] w-8 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                                        checked ? 'bg-teal-500' : 'bg-slate-700'
                                      }`}
                                    >
                                      <span
                                        className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                          checked ? 'translate-x-4' : 'translate-x-1'
                                        }`}
                                      />
                                    </button>
                                  </div>
                                );
                              }

                              if (sf.type === 'image') {
                                const rawImg = String(sfVal ?? '');
                                const resolvedImg = resolveBindingString(rawImg, bindingContext, {
                                  raw: true,
                                });
                                const showImg = Boolean(resolvedImg && !resolvedImg.includes('{{'));

                                return (
                                  <div key={sf.key} className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[11px] font-medium text-slate-300">
                                        {sfLabel}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          openMediaPicker(
                                            t('studio.inspector.pickImageTitle', {
                                              label: displayTitle,
                                            }),
                                            (pickedUrl) => {
                                              handleUpdateCardField(idx, sf.key, pickedUrl);
                                            }
                                          )
                                        }
                                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-teal-500/40 bg-teal-500/15 px-2 py-0.5 text-[10px] font-semibold text-teal-300 hover:bg-teal-500/25 cursor-pointer"
                                      >
                                        <FolderOpen className="h-3 w-3" />
                                        <span>{t('common.library')}</span>
                                      </button>
                                    </div>
                                    <input
                                      type="text"
                                      value={rawImg}
                                      placeholder="https://..."
                                      onChange={(e) =>
                                        handleUpdateCardField(idx, sf.key, e.target.value)
                                      }
                                      className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-100 focus:border-teal-400 focus:outline-none"
                                    />
                                    {showImg && (
                                      <img
                                        src={resolvedImg}
                                        alt={displayTitle}
                                        className="h-20 w-full rounded-lg border border-slate-800 object-cover"
                                      />
                                    )}
                                  </div>
                                );
                              }

                              const sfStr = String(sfVal ?? '');
                              const appendSubToken = (token) => {
                                const sep = sfStr && !sfStr.endsWith(' ') ? ' ' : '';
                                handleUpdateCardField(idx, sf.key, `${sfStr}${sep}${token}`);
                              };

                              return (
                                <div key={sf.key} className="space-y-1">
                                  <span className="text-[11px] font-medium text-slate-300">
                                    {sfLabel}
                                  </span>
                                  {sf.type === 'textarea' ? (
                                    <textarea
                                      rows={2}
                                      value={sfStr}
                                      placeholder={sf.placeholder || ''}
                                      onChange={(e) =>
                                        handleUpdateCardField(idx, sf.key, e.target.value)
                                      }
                                      className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-100 focus:border-teal-400 focus:outline-none"
                                    />
                                  ) : (
                                    <input
                                      type="text"
                                      value={sfStr}
                                      placeholder={sf.placeholder || ''}
                                      onChange={(e) =>
                                        handleUpdateCardField(idx, sf.key, e.target.value)
                                      }
                                      className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-100 focus:border-teal-400 focus:outline-none"
                                    />
                                  )}
                                  <div className="flex flex-wrap items-center gap-1">
                                    {dataTokens.map((tok) => (
                                      <button
                                        key={tok.token}
                                        type="button"
                                        title={t('studio.inspector.insertTokenTooltip', {
                                          token: tok.token,
                                        })}
                                        onClick={() => appendSubToken(tok.token)}
                                        className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] text-slate-400 hover:bg-slate-700 hover:text-sky-300 cursor-pointer"
                                      >
                                        +{tok.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        }

        // 9. Textarea & Default Text Input (kèm chip chèn biến Data-Binding nhanh)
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
            <span className="font-medium text-slate-200">{fieldLabel}</span>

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
              <Braces className="mr-0.5 h-3 w-3 text-slate-500" />
              {dataTokens.map((tok) => (
                <button
                  key={tok.token}
                  type="button"
                  title={t('studio.inspector.insertTokenTooltip', { token: tok.token })}
                  onClick={() => appendToken(tok.token)}
                  className="rounded bg-slate-800/90 px-1.5 py-0.5 text-[10px] text-slate-400 transition-colors hover:bg-slate-700 hover:text-sky-300 cursor-pointer"
                >
                  +{tok.label}
                </button>
              ))}
            </div>
          </div>
        );
      })}

      {groupedColors.global.length > 0 && (
        <ColorAccordion
          title={t('studio.inspector.colorGroups.globalTitle')}
          subtitle={t('studio.inspector.colorGroups.globalSub')}
          defaultOpen
        >
          {groupedColors.global.map((field) => renderColorControl(field, false))}
          <div className="mt-1 border-t border-slate-800/80 pt-2.5">
            <button
              type="button"
              onClick={resetAllColors}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
            >
              {t('studio.inspector.colorGroups.resetColorsBtn')}
            </button>
          </div>
        </ColorAccordion>
      )}

      {groupedColors.header.length > 0 && (
        <ColorAccordion
          title={t('studio.inspector.colorGroups.headerTitle')}
          subtitle={t('studio.inspector.colorGroups.headerSub')}
        >
          {groupedColors.header.map((field) => renderColorControl(field, true))}
        </ColorAccordion>
      )}

      {groupedColors.card.length > 0 && (
        <ColorAccordion
          title={t('studio.inspector.colorGroups.cardTitle')}
          subtitle={t('studio.inspector.colorGroups.cardSub')}
        >
          {groupedColors.card.map((field) => renderColorControl(field, true))}
        </ColorAccordion>
      )}

      {groupedColors.featuredButton.length > 0 && (
        <ColorAccordion
          title={t('studio.inspector.colorGroups.featuredButtonTitle')}
          subtitle={t('studio.inspector.colorGroups.featuredButtonSub')}
        >
          {groupedColors.featuredButton.map((field) => renderColorControl(field, true))}
        </ColorAccordion>
      )}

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
