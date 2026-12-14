import React, { useState } from 'react';
import ToolRail from './ToolRail.jsx';
import BlockDrawer from './BlockDrawer.jsx';
import LayerTree from './LayerTree.jsx';

export default function LeftSidebar() {
  const [activeTab, setActiveTab] = useState('sections');

  return (
    <aside className="flex shrink-0 border-r border-slate-800/90 bg-slate-950 overflow-hidden">
      {/* Cột Icon dọc bên trái (Khối sẵn, Chia cột, Thành phần, Lớp, Cài đặt) */}
      <ToolRail activeTab={activeTab} onChangeTab={setActiveTab} />

      {/* Ngăn kéo nội dung rộng 296px */}
      <div className="flex w-[296px] flex-col overflow-hidden">
        {activeTab === 'layers' ? (
          <LayerTree />
        ) : (
          <BlockDrawer mode={activeTab} />
        )}
      </div>
    </aside>
  );
}
