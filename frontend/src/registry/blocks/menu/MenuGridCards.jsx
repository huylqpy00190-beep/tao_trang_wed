import React from 'react';
import { Flame } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_DISHES = [
  {
    name: 'Thăn Ngoại Bò Wagyu Áp Chảo',
    price: '690.000đ',
    badge: 'Best Seller',
    desc: 'Bò Wagyu Úc MB7+, sốt tiêu đen Phú Quốc, khoai tây nghiền nấm Truffle.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cá Hồi Na Uy Nướng Thảo Mộc',
    price: '385.000đ',
    badge: 'Chef Choice',
    desc: 'Cá hồi tươi phi lê áp chảo giòn da, măng tây xanh và sốt chanh dây bơ Pháp.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Mỳ Ý Hải Sản Sốt Cà Chua Nướng',
    price: '295.000đ',
    badge: 'Yêu thích',
    desc: 'Tôm sú, vẹm xanh New Zealand, mực ống tươi cùng lá húng quế Ý.',
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Súp Bí Đỏ Kem Tươi & Sò Điệp',
    price: '185.000đ',
    badge: 'Khai vị',
    desc: 'Sò điệp Hokkaido áp chảo vàng đều trên nền súp bí đỏ Nhật mịn mượt.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Sườn Cừu Pháp Nướng Hương Thảo',
    price: '620.000đ',
    badge: 'Đặc sản',
    desc: 'Sườn cừu non ướp lá Rosemary, tỏi nướng nguyên củ và sốt vang đỏ Bordeaux.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Bánh Lava Chocolate Tan Chảy',
    price: '145.000đ',
    badge: 'Tráng miệng',
    desc: 'Sô-cô-la đen Bỉ 70% nóng hổi dùng kèm kem tươi Vanilla Madagascar.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_DISH_TEMPLATE = {
  name: 'Món Đặc Sản Mới',
  price: '285.000đ',
  badge: 'Món mới',
  desc: 'Nguyên liệu tươi ngon tuyển chọn và chế biến theo công thức độc quyền của Bếp trưởng.',
  image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
};

export const MenuGridCardsConfig = {
  type: 'MenuGridCards',
  category: '03_menu',
  variantCode: '01 · Lưới thẻ',
  iconName: 'Utensils',
  label: '01 · Thực Đơn Lưới Thẻ Có Ảnh',
  isContainer: false,
  defaultProps: {
    eyebrow: 'THỰC ĐƠN ĐẶC TRƯNG',
    heading: 'Món Ngon Tuyển Chọn Bởi Bếp Trưởng {{business.name}}',
    subheading: 'Chế biến tươi mới ngay khi gọi món với nguồn nguyên liệu chuẩn quốc tế.',
    dishes: DEFAULT_DISHES,
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả phụ', type: 'textarea' },
    {
      key: 'dishes',
      label: 'Danh sách Thẻ món ăn',
      type: 'cardList',
      itemLabel: 'Thẻ món',
      addLabel: 'Thêm thẻ',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_DISHES,
      defaultItem: NEW_DISH_TEMPLATE,
      fields: [
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'badge', label: 'Nhãn góc ảnh (để trống nếu ẩn)', type: 'text' },
        { key: 'desc', label: 'Mô tả món ăn', type: 'textarea' },
        { key: 'image', label: 'Hình ảnh món ăn', type: 'image' },
      ],
    },
    { key: 'accentColor', label: 'Màu giá & nhãn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
  ],
};

export default function MenuGridCards(props) {
  const {
    eyebrow = 'THỰC ĐƠN ĐẶC TRƯNG',
    heading = '',
    subheading = '',
    accentColor = '#d97706',
    backgroundColor = '#ffffff',
  } = props;

  const { items: list, addCard, removeCard } = useCanvasCardList({
    propKey: 'dishes',
    resolvedProps: props,
    defaultItems: DEFAULT_DISHES,
    newItemTemplate: NEW_DISH_TEMPLATE,
  });

  return (
    <section id="menu" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          {eyebrow && (
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
              {eyebrow}
            </span>
          )}
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>
          {subheading && <p className="mt-3 text-pretty text-sm text-slate-600 sm:text-base">{subheading}</p>}
        </div>

        {list.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {list.map((dish, idx) => (
              <article
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <CanvasCardDeleteButton
                  title={`Xoá thẻ "${dish.name || idx + 1}"`}
                  onClick={() => removeCard(idx)}
                />

                <div className="relative h-52 overflow-hidden bg-slate-100">
                  {dish.image && (
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  {dish.badge && (
                    <span
                      className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Flame className="h-3 w-3" />
                      {dish.badge}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-slate-900">{dish.name}</h3>
                    <span className="shrink-0 text-base font-extrabold" style={{ color: accentColor }}>
                      {dish.price}
                    </span>
                  </div>
                  {dish.desc && <p className="mt-2 text-xs leading-relaxed text-slate-600">{dish.desc}</p>}
                </div>
              </article>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ món ăn"
          isEmpty={list.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
