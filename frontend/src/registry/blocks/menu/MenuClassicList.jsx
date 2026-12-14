import React from 'react';

const LEFT_COL = [
  { name: 'Gan Ngỗng Pháp Áp Chảo', price: '420.000đ', detail: 'Sốt táo xanh caramel, bánh mì Brioche nướng bơ' },
  { name: 'Hàu Pháp Fine de Claire (6 con)', price: '360.000đ', detail: 'Dùng kèm chanh vàng, sốt giấm hành tím truyền thống' },
  { name: 'Salad Cá Ngừ Đại Dương Áp Tái', price: '245.000đ', detail: 'Rau rocket hữu cơ, quả bơ, sốt mè rang Nhật Bản' },
  { name: 'Súp Nấm Truffle Đen Rừng Ý', price: '210.000đ', detail: 'Nấm tổng hợp hầm kem tươi và dầu nấm Truffle nguyên chất' },
];

const RIGHT_COL = [
  { name: 'Thăn Nội Bò Mỹ Black Angus (250g)', price: '650.000đ', detail: 'Nướng than gỗ sồi, khoai tây đút lò phô mai Parmesan' },
  { name: 'Tôm Hùm Bông Đút Lò Phô Mai', price: '890.000đ', detail: 'Tôm hùm tươi sống, sốt kem Cognac & phô mai Gruyère' },
  { name: 'Ức Vịt Pháp Áp Chảo Sốt Cam', price: '390.000đ', detail: 'Da vịt giòn, cà rốt baby glazes mật ong rừng' },
  { name: 'Cá Tuyết Đen Hấp Xì Dầu Thượng Hạng', price: '580.000đ', detail: 'Cá tuyết Bắc Cực, gừng sợi, hành lá và nước tương ủ lâu năm' },
];

export const MenuClassicListConfig = {
  type: 'MenuClassicList',
  category: '03_menu',
  variantCode: '02 · Cổ điển',
  iconName: 'BookOpen',
  label: '02 · Thực Đơn Âu 2 Cột Chấm Dòng',
  isContainer: false,
  defaultProps: {
    heading: 'Thực Đơn À La Carte — {{business.name}}',
    subheading: 'Giá chưa bao gồm VAT. Vui lòng báo trước với nhân viên nếu quý khách có dị ứng thực phẩm.',
    leftGroupTitle: 'Khai Vị & Súp Nóng',
    rightGroupTitle: 'Món Chính Đặc Sắc',
    backgroundColor: '#fafaf9',
    accentColor: '#b45309',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Thực đơn', type: 'text' },
    { key: 'subheading', label: 'Ghi chú thực đơn', type: 'textarea' },
    { key: 'leftGroupTitle', label: 'Tiêu đề cột trái', type: 'text' },
    { key: 'rightGroupTitle', label: 'Tiêu đề cột phải', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền giấy thực đơn', type: 'color' },
  ],
};

export default function MenuClassicList({
  heading = 'Thực Đơn À La Carte',
  subheading = '',
  leftGroupTitle = 'Khai Vị & Súp Nóng',
  rightGroupTitle = 'Món Chính Đặc Sắc',
  backgroundColor = '#fafaf9',
  accentColor = '#b45309',
}) {
  const renderColumn = (groupTitle, items) => (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
      <h3
        className="mb-5 border-b pb-3 font-serif text-lg font-bold sm:mb-6 sm:text-xl"
        style={{ color: accentColor, borderColor: `${accentColor}33` }}
      >
        {groupTitle}
      </h3>
      <div className="space-y-4 sm:space-y-5">
        {items.map((item, idx) => (
          <div key={idx}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-bold text-slate-900">{item.name}</span>
              <span className="hidden flex-1 border-b border-dotted border-slate-300 sm:block" />
              <span className="shrink-0 whitespace-nowrap font-extrabold" style={{ color: accentColor }}>
                {item.price}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-balance font-serif text-2xl font-bold text-slate-900 sm:text-4xl">{heading}</h2>
          {subheading && <p className="mx-auto mt-2 max-w-xl text-pretty text-xs text-slate-500">{subheading}</p>}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {renderColumn(leftGroupTitle, LEFT_COL)}
          {renderColumn(rightGroupTitle, RIGHT_COL)}
        </div>
      </div>
    </section>
  );
}
