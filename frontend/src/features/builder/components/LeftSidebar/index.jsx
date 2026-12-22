import React, { useState } from 'react';
import { X } from 'lucide-react';
import ToolRail from './ToolRail.jsx';
import BlockDrawer from './BlockDrawer.jsx';
import LayerTree from './LayerTree.jsx';
import { useTranslation } from '../../../../i18n/index.js';

export default function LeftSidebar({ mobileOpen = false, desktopOpen = true, onCloseMobile }) {
  const [activeTab, setActiveTab] = useState('sections');
  const { t } = useTranslation();

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 top-14 z-30 bg-slate-950/70 backdrop-blur-sm xl:hidden"
        />
      )}
      <aside
        className={`fixed top-14 bottom-10 left-0 z-40 flex max-w-[92vw] shrink-0 border-r border-slate-800/90 bg-slate-950 overflow-hidden transition-transform duration-200 ${
          desktopOpen
            ? 'xl:static xl:z-auto xl:max-w-none xl:translate-x-0 xl:transition-none'
            : 'xl:hidden'
        } ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Cột Icon dọc bên trái (Khối sẵn, Chia cột, Thành phần, Lớp, Cài đặt) */}
        <ToolRail activeTab={activeTab} onChangeTab={setActiveTab} />

        {/* Ngăn kéo nội dung rộng 296px */}
        <div className="relative flex w-[280px] flex-col overflow-hidden sm:w-[296px]">
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label={t('studio.blockDrawer.closeAria')}
              className="absolute top-3 right-2.5 z-10 inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white xl:hidden cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          {activeTab === 'layers' ? (
            <LayerTree />
          ) : (
            <BlockDrawer mode={activeTab} />
          )}
        </div>
      </aside>
    </>
  );
}
