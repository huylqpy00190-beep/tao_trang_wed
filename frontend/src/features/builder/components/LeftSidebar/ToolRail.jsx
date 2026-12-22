import React from 'react';
import { LayoutGrid, Columns2, Shapes, Layers, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../../../i18n/index.js';

/**
 * Thanh công cụ dọc bên trái cùng (Vertical Icon Rail) theo đúng phong cách Studio chuyên nghiệp:
 * Khối sẵn | Chia cột | Thành phần | Lớp | Cài đặt
 */
export default function ToolRail({ activeTab, onChangeTab }) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const items = [
    { id: 'sections', label: t('studio.toolRail.sections'), icon: LayoutGrid },
    { id: 'columns', label: t('studio.toolRail.columns'), icon: Columns2 },
    { id: 'primitives', label: t('studio.toolRail.primitives'), icon: Shapes },
    { id: 'layers', label: t('studio.toolRail.layers'), icon: Layers },
  ];

  return (
    <nav className="flex w-16 shrink-0 flex-col items-center gap-2 border-r border-slate-800/90 bg-[#0b111e] py-3 select-none">
      {items.map(({ id, label, icon: Icon }) => {
        const active = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            title={label}
            onClick={() => onChangeTab(id)}
            className={`flex w-[56px] flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-2 text-[10px] font-semibold transition-all cursor-pointer ${
              active
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="max-w-full truncate text-center leading-tight">{label}</span>
          </button>
        );
      })}

      <div className="mt-auto pt-2 border-t border-slate-800/80">
        <button
          type="button"
          onClick={() => navigate('/dashboard/profile')}
          title={t('studio.toolRail.settingsTooltip')}
          className="flex w-[56px] flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-2 text-[10px] font-semibold text-slate-400 transition-colors hover:bg-slate-800/70 hover:text-slate-100 cursor-pointer"
        >
          <SlidersHorizontal className="h-4 w-4 shrink-0" />
          <span className="max-w-full truncate text-center leading-tight">
            {t('studio.toolRail.settings')}
          </span>
        </button>
      </div>
    </nav>
  );
}
