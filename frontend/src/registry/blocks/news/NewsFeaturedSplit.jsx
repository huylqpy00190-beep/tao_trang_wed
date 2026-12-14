import React from 'react';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_SIDE_POSTS = [
  {
    date: '18 Tháng 12 · Thực Đơn Mới',
    title: 'Ra Mắt Bộ Sưu Tập Món Nướng Thảo Mộc Mùa Lễ Hội',
    desc: 'Thưởng thức hương vị ấm áp từ sườn cừu Úc nướng hương thảo và sốt vang đỏ nấu chậm.',
  },
  {
    date: '22 Tháng 12 · Ưu Đãi Thành Viên',
    title: 'Tặng Rượu Vang Khai Vị Cho Bàn Đặt Trước Từ 4 Khách',
    desc: 'Áp dụng cho khung giờ bữa tối từ Thứ Hai đến Thứ Năm hàng tuần khi đặt qua hotline {{business.phone}}.',
  },
  {
    date: '28 Tháng 12 · Góc Bếp Trưởng',
    title: 'Nghệ Thuật Ủ Khô Dry-Aged Tạo Nên Miếng Steak Mềm Mọng',
    desc: 'Khám phá quy trình kiểm soát nhiệt độ và độ ẩm nghiêm ngặt suốt 28 ngày tại tủ ủ thịt của nhà hàng.',
  },
];

const NEW_SIDE_POST = {
  date: 'Tin Mới Cập Nhật',
  title: 'Ưu Đãi Đặt Bàn Sớm Dành Cho Nhóm Gia Đình & Đối Tác',
  desc: 'Liên hệ lễ tân để nhận thực đơn thiết kế riêng và trang trí bàn tiệc miễn phí.',
};

function resolveLegacySidePosts(p = {}) {
  if (p.side1Title !== undefined || p.side2Title !== undefined || p.side3Title !== undefined) {
    return [
      {
        date: p.side1Date ?? DEFAULT_SIDE_POSTS[0].date,
        title: p.side1Title ?? DEFAULT_SIDE_POSTS[0].title,
        desc: p.side1Desc ?? DEFAULT_SIDE_POSTS[0].desc,
      },
      {
        date: p.side2Date ?? DEFAULT_SIDE_POSTS[1].date,
        title: p.side2Title ?? DEFAULT_SIDE_POSTS[1].title,
        desc: p.side2Desc ?? DEFAULT_SIDE_POSTS[1].desc,
      },
      {
        date: p.side3Date ?? DEFAULT_SIDE_POSTS[2].date,
        title: p.side3Title ?? DEFAULT_SIDE_POSTS[2].title,
        desc: p.side3Desc ?? DEFAULT_SIDE_POSTS[2].desc,
      },
    ].filter((item) => item.title);
  }
  return null;
}

export const NewsFeaturedSplitConfig = {
  type: 'NewsFeaturedSplit',
  category: '09_news',
  variantCode: '02 · Tiêu điểm',
  iconName: 'BookOpen',
  label: '02 · Tin Tiêu Điểm & Danh Sách Sự Kiện',
  isContainer: false,
  defaultProps: {
    eyebrow: 'TẠP CHÍ & BẢN TIN ẨM THỰC',
    heading: 'Tiêu Điểm Sự Kiện & Tin Mới Tại {{business.name}}',
    featuredBadge: 'Sự Kiện Đặc Biệt · Cuối Tuần Này',
    featuredTitle: 'Đêm Tiệc Rượu Vang Bordeaux & Thực Đơn 5 Món Tinh Hoa',
    featuredExcerpt:
      'Trải nghiệm hành trình hương vị Pháp cùng chuyên gia Sommelier khách mời và thực đơn kết hợp rượu vang được thiết kế riêng bởi Bếp trưởng {{business.name}}.',
    featuredImage:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
    ctaLabel: 'Đặt Chỗ Tham Dự',
    sidePosts: DEFAULT_SIDE_POSTS,
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn phụ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'featuredBadge', label: 'Nhãn bài tiêu điểm', type: 'text' },
    { key: 'featuredTitle', label: 'Tiêu đề bài tiêu điểm', type: 'textarea' },
    { key: 'featuredExcerpt', label: 'Mô tả bài tiêu điểm', type: 'textarea' },
    { key: 'featuredImage', label: 'Ảnh bài tiêu điểm', type: 'image' },
    { key: 'ctaLabel', label: 'Nhãn nút hành động', type: 'text' },
    {
      key: 'sidePosts',
      label: 'Danh sách Thẻ tin bên phải',
      type: 'cardList',
      itemLabel: 'Tin phụ',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      subtitleKey: 'date',
      defaultItems: DEFAULT_SIDE_POSTS,
      defaultItem: NEW_SIDE_POST,
      resolveInitial: resolveLegacySidePosts,
      fields: [
        { key: 'date', label: 'Thời gian / Chuyên mục', type: 'text' },
        { key: 'title', label: 'Tiêu đề bản tin', type: 'text' },
        { key: 'desc', label: 'Tóm tắt nội dung', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function NewsFeaturedSplit(props) {
  const {
    eyebrow = 'TẠP CHÍ & BẢN TIN ẨM THỰC',
    heading = '',
    featuredBadge = '',
    featuredTitle = '',
    featuredExcerpt = '',
    featuredImage = '',
    ctaLabel = 'Đặt Chỗ Tham Dự',
    accentColor = '#d97706',
    backgroundColor = '#ffffff',
  } = props;

  const { items: sidePosts, addCard, removeCard } = useCanvasCardList({
    propKey: 'sidePosts',
    resolvedProps: props,
    legacyBuilder: resolveLegacySidePosts,
    defaultItems: DEFAULT_SIDE_POSTS,
    newItemTemplate: NEW_SIDE_POST,
  });

  return (
    <section id="news" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-10">
          {eyebrow && (
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              {eyebrow}
            </span>
          )}
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-slate-900 sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cột trái: Bài viết tiêu điểm lớn */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm transition-shadow hover:shadow-xl lg:col-span-7">
            <div className="relative h-60 w-full overflow-hidden sm:h-80">
              {featuredImage && (
                <img
                  src={featuredImage}
                  alt={featuredTitle}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              {featuredBadge && (
                <span
                  className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-white shadow-md"
                  style={{ backgroundColor: accentColor }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {featuredBadge}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
              <div>
                <h3 className="text-balance text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
                  {featuredTitle}
                </h3>
                {featuredExcerpt && (
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600">
                    {featuredExcerpt}
                  </p>
                )}
              </div>

              {ctaLabel && (
                <div className="mt-6">
                  <a
                    href="#booking"
                    style={{ backgroundColor: accentColor }}
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white shadow-md transition-opacity hover:opacity-90 no-underline"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </article>

          {/* Cột phải: Danh sách tin tức / sự kiện phụ */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {sidePosts.map((post, idx) => (
              <article
                key={idx}
                className="relative flex flex-1 flex-col justify-center rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md"
              >
                <CanvasCardDeleteButton
                  title={`Xoá "${post.title || idx + 1}"`}
                  onClick={() => removeCard(idx)}
                />
                {post.date && (
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: accentColor }}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{post.date}</span>
                  </div>
                )}
                <h4 className="mt-1.5 pr-6 text-base font-bold leading-snug text-slate-900">
                  {post.title}
                </h4>
                {post.desc && (
                  <p className="mt-1.5 text-pretty text-xs leading-relaxed text-slate-600">
                    {post.desc}
                  </p>
                )}
              </article>
            ))}

            <CanvasAddCardBar
              label="Thêm thẻ tin bên phải"
              isEmpty={sidePosts.length === 0}
              onClick={() => addCard()}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
