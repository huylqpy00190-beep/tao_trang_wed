import React, { useState } from 'react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_STARTERS = [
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
];

const DEFAULT_MAINS = [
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
];

const DEFAULT_DRINKS = [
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
];

const NEW_TAB_DISH = {
  name: 'Món Đặc Sản Mới',
  price: '265.000đ',
  desc: 'Hương vị tinh tế được chế biến từ nguyên liệu tuyển chọn.',
  img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
};

const DISH_SUB_FIELDS = [
  { key: 'name', label: 'Tên món', type: 'text' },
  { key: 'price', label: 'Giá bán', type: 'text' },
  { key: 'desc', label: 'Mô tả món', type: 'textarea' },
  { key: 'img', label: 'Ảnh món', type: 'image' },
];

export const MenuCategoryTabsConfig = {
  type: 'MenuCategoryTabs',
  category: '03_menu',
  variantCode: '03 · Tab nhóm',
  iconName: 'LayoutList',
  label: '03 · Thực Đơn Phân Nhóm Theo Tab',
  isContainer: false,
  defaultProps: {
    heading: 'Khám Phá Thực Đơn Theo Nhóm Món',
    tab1Label: 'Khai Vị',
    startersItems: DEFAULT_STARTERS,
    tab2Label: 'Món Chính',
    mainsItems: DEFAULT_MAINS,
    tab3Label: 'Tráng Miệng & Rượu Vang',
    drinksItems: DEFAULT_DRINKS,
    ctaNote: 'Đặt bàn trước qua {{business.phone}} để được tư vấn ghép rượu vang phù hợp.',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'tab1Label', label: 'Tên Tab 1', type: 'text' },
    {
      key: 'startersItems',
      label: 'Thẻ món · Tab 1',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'img',
      defaultItems: DEFAULT_STARTERS,
      defaultItem: NEW_TAB_DISH,
      fields: DISH_SUB_FIELDS,
    },
    { key: 'tab2Label', label: 'Tên Tab 2', type: 'text' },
    {
      key: 'mainsItems',
      label: 'Thẻ món · Tab 2',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'img',
      defaultItems: DEFAULT_MAINS,
      defaultItem: NEW_TAB_DISH,
      fields: DISH_SUB_FIELDS,
    },
    { key: 'tab3Label', label: 'Tên Tab 3', type: 'text' },
    {
      key: 'drinksItems',
      label: 'Thẻ món · Tab 3',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'img',
      defaultItems: DEFAULT_DRINKS,
      defaultItem: NEW_TAB_DISH,
      fields: DISH_SUB_FIELDS,
    },
    { key: 'ctaNote', label: 'Dòng chú thích chân thực đơn', type: 'text' },
    { key: 'accentColor', label: 'Màu Tab đang chọn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền tối sang trọng', type: 'color' },
  ],
};

export default function MenuCategoryTabs(props) {
  const {
    heading = 'Khám Phá Thực Đơn Theo Nhóm Món',
    tab1Label = 'Khai Vị',
    tab2Label = 'Món Chính',
    tab3Label = 'Tráng Miệng & Rượu Vang',
    ctaNote = '',
    accentColor = '#f59e0b',
    backgroundColor = '#0f172a',
  } = props;

  const [activeTab, setActiveTab] = useState('mains');

  const startersCtrl = useCanvasCardList({
    propKey: 'startersItems',
    resolvedProps: props,
    defaultItems: DEFAULT_STARTERS,
    newItemTemplate: NEW_TAB_DISH,
  });

  const mainsCtrl = useCanvasCardList({
    propKey: 'mainsItems',
    resolvedProps: props,
    defaultItems: DEFAULT_MAINS,
    newItemTemplate: NEW_TAB_DISH,
  });

  const drinksCtrl = useCanvasCardList({
    propKey: 'drinksItems',
    resolvedProps: props,
    defaultItems: DEFAULT_DRINKS,
    newItemTemplate: NEW_TAB_DISH,
  });

  const tabMap = {
    starters: { label: tab1Label, ctrl: startersCtrl },
    mains: { label: tab2Label, ctrl: mainsCtrl },
    drinks: { label: tab3Label, ctrl: drinksCtrl },
  };

  const currentTab = tabMap[activeTab] || tabMap.mains;

  return (
    <section className="w-full px-4 py-12 text-white sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-5xl">
        <h2 className="text-balance text-center text-2xl font-extrabold sm:text-4xl">{heading}</h2>

        {/* Thanh chuyển Tab */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          {Object.entries(tabMap).map(([key, group]) => {
            if (!group.label) return null;
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(key);
                }}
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
        {currentTab.ctrl.items.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
            {currentTab.ctrl.items.map((item, idx) => (
              <div
                key={idx}
                className="relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >
                <CanvasCardDeleteButton
                  title={`Xoá thẻ "${item.name || idx + 1}"`}
                  onClick={() => currentTab.ctrl.removeCard(idx)}
                />
                {item.img && (
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-white">{item.name}</h4>
                    <span className="shrink-0 font-extrabold" style={{ color: accentColor }}>
                      {item.price}
                    </span>
                  </div>
                  {item.desc && <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          dark
          label={`Thêm thẻ món vào "${currentTab.label}"`}
          isEmpty={currentTab.ctrl.items.length === 0}
          onClick={() => currentTab.ctrl.addCard()}
        />

        {ctaNote && <p className="mt-8 text-pretty text-center text-xs text-slate-400">{ctaNote}</p>}
      </div>
    </section>
  );
}
