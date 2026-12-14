import React from 'react';
import { Calendar } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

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

const NEW_POST_CARD = {
  date: 'Sự Kiện Mới',
  title: 'Đêm Tiệc Ẩm Thực & Ưu Đãi Đặc Biệt Cuối Tuần',
  excerpt: 'Trải nghiệm không gian sang trọng và các món ăn mới nhất dành riêng cho thực khách đặt bàn trước.',
  img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
};

function resolveLegacyPosts(p = {}) {
  if (p.post1Title !== undefined || p.post2Title !== undefined || p.post3Title !== undefined) {
    return [
      {
        date: p.post1Date ?? DEFAULT_POSTS[0].date,
        title: p.post1Title ?? DEFAULT_POSTS[0].title,
        excerpt: p.post1Excerpt ?? DEFAULT_POSTS[0].excerpt,
        img: p.post1Img ?? DEFAULT_POSTS[0].img,
      },
      {
        date: p.post2Date ?? DEFAULT_POSTS[1].date,
        title: p.post2Title ?? DEFAULT_POSTS[1].title,
        excerpt: p.post2Excerpt ?? DEFAULT_POSTS[1].excerpt,
        img: p.post2Img ?? DEFAULT_POSTS[1].img,
      },
      {
        date: p.post3Date ?? DEFAULT_POSTS[2].date,
        title: p.post3Title ?? DEFAULT_POSTS[2].title,
        excerpt: p.post3Excerpt ?? DEFAULT_POSTS[2].excerpt,
        img: p.post3Img ?? DEFAULT_POSTS[2].img,
      },
    ].filter((post) => post.title);
  }
  return null;
}

export const NewsEvents3Config = {
  type: 'NewsEvents3',
  category: '09_news',
  variantCode: '01 · Lưới 3 Tin',
  iconName: 'Newspaper',
  label: '01 · Tin Tức Ẩm Thực & Sự Kiện Đêm Nhạc',
  isContainer: false,
  defaultProps: {
    heading: 'Sự Kiện & Bản Tin Ẩm Thực Tại {{business.name}}',
    posts: DEFAULT_POSTS,
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Tin tức & Sự kiện', type: 'text' },
    {
      key: 'posts',
      label: 'Danh sách Thẻ bài viết',
      type: 'cardList',
      itemLabel: 'Thẻ tin tức',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      subtitleKey: 'date',
      imageKey: 'img',
      defaultItems: DEFAULT_POSTS,
      defaultItem: NEW_POST_CARD,
      resolveInitial: resolveLegacyPosts,
      fields: [
        { key: 'date', label: 'Nhãn thời gian / Chuyên mục', type: 'text' },
        { key: 'title', label: 'Tiêu đề bài viết', type: 'text' },
        { key: 'excerpt', label: 'Mô tả ngắn', type: 'textarea' },
        { key: 'img', label: 'Ảnh đại diện', type: 'image' },
      ],
    },
    { key: 'accentColor', label: 'Màu nhãn thời gian', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function NewsEvents3(props) {
  const {
    heading = '',
    accentColor = '#d97706',
    backgroundColor = '#f8fafc',
  } = props;

  const { items: posts, addCard, removeCard } = useCanvasCardList({
    propKey: 'posts',
    resolvedProps: props,
    legacyBuilder: resolveLegacyPosts,
    defaultItems: DEFAULT_POSTS,
    newItemTemplate: NEW_POST_CARD,
  });

  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-balance text-center text-2xl font-extrabold text-slate-900 sm:mb-10 sm:text-4xl">
          {heading}
        </h2>

        {posts.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {posts.map((post, i) => (
              <article
                key={i}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <CanvasCardDeleteButton
                  title={`Xoá bài "${post.title || i + 1}"`}
                  onClick={() => removeCard(i)}
                />
                {post.img && (
                  <img src={post.img} alt={post.title} className="h-48 w-full object-cover" />
                )}
                <div className="p-5">
                  {post.date && (
                    <div
                      className="inline-flex items-center gap-1.5 text-xs font-bold"
                      style={{ color: accentColor }}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{post.date}</span>
                    </div>
                  )}
                  <h3 className="mt-2 text-base font-bold leading-snug text-slate-900">{post.title}</h3>
                  {post.excerpt && (
                    <p className="mt-2 text-pretty text-xs leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ tin tức"
          isEmpty={posts.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
