import React, { useState } from 'react';

const TAB_MENU_DATA = {
  starters: {
    label: 'Khai Vị',
    items: [
      {
        name: 'Carpaccio Bò Wagyu Tươi',
        price: '290.000đ',
        desc: 'Thịt bò thái lát mỏng, phô mai Parmigiano 24 tháng & dầu ô-liu ép lạnh.',
        img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Bruschetta Cà Chua Organic & Burrata',
        price: '195.000đ',
        desc: 'Phô mai tươi Burrata béo ngậy trên bánh mì nướng giòn tỏi thơm.',
        img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  mains: {
    label: 'Món Chính',
    items: [
      {
        name: 'Tomahawk Steak Nướng Than Hồng (1kg)',
        price: '1.850.000đ',
        desc: 'Phục vụ tại bàn cho 2–3 thực khách kèm 3 loại sốt đặc chế.',
        img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Risotto Nấm Rừng & Sò Điệp Nhật',
        price: '395.000đ',
        desc: 'Gạo Arborio Ý nấu chậm cùng nước dùng hải sản cô đặc.',
        img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  drinks: {
    label: 'Tráng Miệng & Rượu Vang',
    items: [
      {
        name: 'Tiramisu Truyền Thống Ý',
        price: '145.000đ',
        desc: 'Bánh Sampa thấm đẫm Espresso & rượu Marsala, kem Mascarpone tươi.',
        img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Rượu Vang Đỏ Château Margaux (Ly)',
        price: '320.000đ',
        desc: 'Hương trái cây chín đỏ tinh tế, hậu vị sâu lắng hoàn hảo cho món Steak.',
        img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
};

export const MenuCategoryTabsConfig = {
  type: 'MenuCategoryTabs',
  category: '03_menu',
  variantCode: '03 · Tab nhóm',
  iconName: 'LayoutList',
  label: '03 · Thực Đơn Phân Nhóm Theo Tab',
  isContainer: false,
  defaultProps: {
    heading: 'Khám Phá Thực Đơn Theo Nhóm Món',
    ctaNote: 'Đặt bàn trước qua {{business.phone}} để được tư vấn ghép rượu vang phù hợp.',
    accentColor: '#2563eb',
    backgroundColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'ctaNote', label: 'Dòng chú thích chân thực đơn', type: 'text' },
    { key: 'accentColor', label: 'Màu Tab đang chọn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền tối sang trọng', type: 'color' },
  ],
};

export default function MenuCategoryTabs({
  heading = 'Khám Phá Thực Đơn Theo Nhóm Món',
  ctaNote = '',
  accentColor = '#f59e0b',
  backgroundColor = '#0f172a',
}) {
  const [activeTab, setActiveTab] = useState('mains');
  const currentGroup = TAB_MENU_DATA[activeTab] || TAB_MENU_DATA.mains;

  return (
    <section className="w-full px-6 py-16 text-white" style={{ backgroundColor }}>
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-extrabold sm:text-4xl">{heading}</h2>

        {/* Thanh chuyển Tab */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {Object.entries(TAB_MENU_DATA).map(([key, group]) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                style={{ backgroundColor: active ? accentColor : 'rgba(255,255,255,0.08)' }}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all cursor-pointer ${
                  active ? 'text-slate-950 shadow-lg' : 'text-slate-300 hover:bg-white/15'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Danh sách món trong Tab */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {currentGroup.items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-20 w-20 shrink-0 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <span className="shrink-0 font-extrabold" style={{ color: accentColor }}>
                    {item.price}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {ctaNote && <p className="mt-8 text-center text-xs text-slate-400">{ctaNote}</p>}
      </div>
    </section>
  );
}
