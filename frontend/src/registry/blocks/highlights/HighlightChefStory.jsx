import React from 'react';
import { Quote } from 'lucide-react';

export const HighlightChefStoryConfig = {
  type: 'HighlightChefStory',
  category: '04_highlights',
  variantCode: '02 · Bếp trưởng',
  iconName: 'ChefHat',
  label: '02 · Câu Chuyện Thương Hiệu & Bếp Trưởng',
  isContainer: false,
  defaultProps: {
    eyebrow: 'CÂU CHUYỆN CỦA CHÚNG TÔI',
    heading: 'Hành Trình Đưa Tinh Hoa Ẩm Thực Thủ Công Đến {{business.name}}',
    story: 'Mỗi món ăn tại {{business.name}} được chăm chút như một tác phẩm nghệ thuật. Chúng tôi tin rằng bữa ăn ngon nhất bắt đầu từ sự tôn trọng nguyên liệu bản địa tươi mới kết hợp kỹ thuật nấu chậm chuẩn Pháp.',
    quote: '“Ẩm thực không chỉ là hương vị trên đầu lưỡi, mà là khoảnh khắc gắn kết ấm áp bên bàn ăn.”',
    chefName: 'Chef Minh Quân — Executive Chef',
    chefImage: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80',
    accentColor: '#b45309',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn phụ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề câu chuyện', type: 'textarea' },
    { key: 'story', label: 'Nội dung câu chuyện', type: 'textarea' },
    { key: 'quote', label: 'Câu trích dẫn tâm đắc', type: 'textarea' },
    { key: 'chefName', label: 'Tên & chức danh Bếp trưởng', type: 'text' },
    { key: 'chefImage', label: 'Ảnh Bếp trưởng / Gian bếp', type: 'image' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function HighlightChefStory({
  eyebrow = 'CÂU CHUYỆN CỦA CHÚNG TÔI',
  heading = '',
  story = '',
  quote = '',
  chefName = '',
  chefImage = '',
  accentColor = '#b45309',
  backgroundColor = '#ffffff',
}) {
  return (
    <section id="story" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img src={chefImage} alt={chefName} className="h-72 w-full object-cover sm:h-[440px]" />
          </div>
        </div>

        <div className="space-y-4 sm:space-y-5 lg:col-span-7">
          {eyebrow && (
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
              {eyebrow}
            </span>
          )}
          <h2 className="text-balance font-serif text-2xl font-bold leading-snug text-slate-900 sm:text-4xl">{heading}</h2>
          <p className="text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">{story}</p>

          {quote && (
            <blockquote
              className="rounded-2xl border-l-4 bg-stone-50 p-5 italic text-slate-800"
              style={{ borderColor: accentColor }}
            >
              <Quote className="mb-2 h-5 w-5 opacity-60" style={{ color: accentColor }} />
              <p className="text-sm leading-relaxed">{quote}</p>
              {chefName && <footer className="mt-2 not-italic text-xs font-bold text-slate-900">— {chefName}</footer>}
            </blockquote>
          )}
        </div>
      </div>
    </section>
  );
}
