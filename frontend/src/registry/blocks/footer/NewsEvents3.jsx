import React from 'react';
import { Calendar } from 'lucide-react';

const DEFAULT_POSTS = [
  {
    date: 'Thứ Sáu Hàng Tuần · 20:00',
    title: 'Đêm Nhạc Jazz Acoustic & Rượu Vang Không Giới Hạn',
    excerpt: 'Thưởng thức giai điệu Saxophone lãng mạn cùng ưu đãi mua 1 tặng 1 dòng vang Pháp tuyển chọn.',
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    date: 'Thực Đơn Mùa Mới',
    title: 'Ra Mắt Bộ Sưu Tập Món Hải Sản Nướng Thảo Mộc Địa Trung Hải',
    excerpt: 'Sự kết hợp tươi mát từ dầu ô-liu nguyên chất, chanh vàng Sorrento và hải sản đánh bắt trong ngày.',
    img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
  },
  {
    date: 'Cẩm Nang Ẩm Thực',
    title: 'Bí Quyết Chọn Độ Chín Steak Hoàn Hảo Từ Bếp Trưởng',
    excerpt: 'Khám phá sự khác biệt tinh tế giữa Rare, Medium Rare và Medium cho từng phần thăn bò Wagyu.',
    img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
  },
];

export const NewsEvents3Config = {
  type: 'NewsEvents3',
  category: '09_footer',
  variantCode: '01 · Tin & Sự kiện',
  iconName: 'Newspaper',
  label: '01 · Tin Tức Ẩm Thực & Sự Kiện Đêm Nhạc',
  isContainer: false,
  defaultProps: {
    heading: 'Sự Kiện & Bản Tin Ẩm Thực Tại {{business.name}}',
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Tin tức & Sự kiện', type: 'text' },
    { key: 'accentColor', label: 'Màu nhãn thời gian', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function NewsEvents3({
  heading = '',
  accentColor = '#d97706',
  backgroundColor = '#f8fafc',
}) {
  return (
    <section className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {DEFAULT_POSTS.map((post, i) => (
            <article
              key={i}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <img src={post.img} alt={post.title} className="h-48 w-full object-cover" />
              <div className="p-5">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: accentColor }}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{post.date}</span>
                </div>
                <h3 className="mt-2 text-base font-bold leading-snug text-slate-900">{post.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
