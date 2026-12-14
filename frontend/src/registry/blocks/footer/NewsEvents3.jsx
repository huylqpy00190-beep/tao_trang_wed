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
  category: '09_news',
  variantCode: '01 · Lưới 3 Tin',
  iconName: 'Newspaper',
  label: '01 · Tin Tức Ẩm Thực & Sự Kiện Đêm Nhạc',
  isContainer: false,
  defaultProps: {
    heading: 'Sự Kiện & Bản Tin Ẩm Thực Tại {{business.name}}',
    post1Date: DEFAULT_POSTS[0].date,
    post1Title: DEFAULT_POSTS[0].title,
    post1Excerpt: DEFAULT_POSTS[0].excerpt,
    post1Img: DEFAULT_POSTS[0].img,
    post2Date: DEFAULT_POSTS[1].date,
    post2Title: DEFAULT_POSTS[1].title,
    post2Excerpt: DEFAULT_POSTS[1].excerpt,
    post2Img: DEFAULT_POSTS[1].img,
    post3Date: DEFAULT_POSTS[2].date,
    post3Title: DEFAULT_POSTS[2].title,
    post3Excerpt: DEFAULT_POSTS[2].excerpt,
    post3Img: DEFAULT_POSTS[2].img,
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Tin tức & Sự kiện', type: 'text' },
    { key: 'post1Date', label: 'Bài 1 · Nhãn thời gian', type: 'text' },
    { key: 'post1Title', label: 'Bài 1 · Tiêu đề', type: 'text' },
    { key: 'post1Excerpt', label: 'Bài 1 · Mô tả ngắn', type: 'textarea' },
    { key: 'post1Img', label: 'Bài 1 · Hình ảnh', type: 'image' },
    { key: 'post2Date', label: 'Bài 2 · Nhãn thời gian', type: 'text' },
    { key: 'post2Title', label: 'Bài 2 · Tiêu đề', type: 'text' },
    { key: 'post2Excerpt', label: 'Bài 2 · Mô tả ngắn', type: 'textarea' },
    { key: 'post2Img', label: 'Bài 2 · Hình ảnh', type: 'image' },
    { key: 'post3Date', label: 'Bài 3 · Nhãn thời gian', type: 'text' },
    { key: 'post3Title', label: 'Bài 3 · Tiêu đề', type: 'text' },
    { key: 'post3Excerpt', label: 'Bài 3 · Mô tả ngắn', type: 'textarea' },
    { key: 'post3Img', label: 'Bài 3 · Hình ảnh', type: 'image' },
    { key: 'accentColor', label: 'Màu nhãn thời gian', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function NewsEvents3({
  heading = '',
  post1Date = DEFAULT_POSTS[0].date,
  post1Title = DEFAULT_POSTS[0].title,
  post1Excerpt = DEFAULT_POSTS[0].excerpt,
  post1Img = DEFAULT_POSTS[0].img,
  post2Date = DEFAULT_POSTS[1].date,
  post2Title = DEFAULT_POSTS[1].title,
  post2Excerpt = DEFAULT_POSTS[1].excerpt,
  post2Img = DEFAULT_POSTS[1].img,
  post3Date = DEFAULT_POSTS[2].date,
  post3Title = DEFAULT_POSTS[2].title,
  post3Excerpt = DEFAULT_POSTS[2].excerpt,
  post3Img = DEFAULT_POSTS[2].img,
  accentColor = '#d97706',
  backgroundColor = '#f8fafc',
}) {
  const posts = [
    { date: post1Date, title: post1Title, excerpt: post1Excerpt, img: post1Img },
    { date: post2Date, title: post2Title, excerpt: post2Excerpt, img: post2Img },
    { date: post3Date, title: post3Title, excerpt: post3Excerpt, img: post3Img },
  ];

  return (
    <section className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {posts.map((post, i) => (
            <article
              key={i}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              {post.img && (
                <img src={post.img} alt={post.title} className="h-48 w-full object-cover" />
              )}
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
