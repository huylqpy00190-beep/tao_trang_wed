import React from 'react';
import { LayoutGrid, Columns2, Shapes, Layers, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * Thanh công cụ dọc bên trái cùng (Vertical Icon Rail) theo đúng phong cách Studio chuyên nghiệp:
 * Khối sẵn | Chia cột | Thành phần | Lớp | Cài đặt
 */
export default function ToolRail({ activeTab, onChangeTab }) {
  const navigate = useNavigate();

  const items = [
    { id: 'sections', label: 'Khối sẵn', icon: LayoutGrid },
    { id: 'columns', label: 'Chia cột', icon: Columns2 },
    { id: 'primitives', label: 'Thành phần', icon: Shapes },
    { id: 'layers', label: 'Lớp', icon: Layers },
  ];

  return (
    <nav className="flex w-[68px] shrink-0 flex-col items-center gap-2 border-r border-slate-800/90 bg-[#0b111e] py-3 select-none">
      {items.map(({ id, label, icon: Icon }) => {
        const active = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChangeTab(id)}
            className={`flex w-[60px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[9.5px] font-semibold transition-all cursor-pointer ${
              active
                ? 'bg-white text-slate-950 shadow-md'
                : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span className="whitespace-nowrap leading-tight text-center">{label}</span>
          </button>
        );
      })}

      <div className="mt-auto pt-2 border-t border-slate-800/80">
        <button
          type="button"
          onClick={() => navigate('/dashboard/profile')}
          title="Cài đặt Hồ sơ Nhà hàng"
          className="flex w-[60px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[9.5px] font-semibold text-slate-400 transition-colors hover:bg-slate-800/70 hover:text-slate-100 cursor-pointer"
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span className="whitespace-nowrap">Cài đặt</span>
        </button>
      </div>
    </nav>
  );
}
