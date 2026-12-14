import React from 'react';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';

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
    side1Date: '18 Tháng 12 · Thực Đơn Mới',
    side1Title: 'Ra Mắt Bộ Sưu Tập Món Nướng Thảo Mộc Mùa Lễ Hội',
    side1Desc: 'Thưởng thức hương vị ấm áp từ sườn cừu Úc nướng hương thảo và sốt vang đỏ nấu chậm.',
    side2Date: '22 Tháng 12 · Ưu Đãi Thành Viên',
    side2Title: 'Tặng Rượu Vang Khai Vị Cho Bàn Đặt Trước Từ 4 Khách',
    side2Desc: 'Áp dụng cho khung giờ bữa tối từ Thứ Hai đến Thứ Năm hàng tuần khi đặt qua hotline {{business.phone}}.',
    side3Date: '28 Tháng 12 · Góc Bếp Trưởng',
    side3Title: 'Nghệ Thuật Ủ Khô Dry-Aged Tạo Nên Miếng Steak Mềm Mọng',
    side3Desc: 'Khám phá quy trình kiểm soát nhiệt độ và độ ẩm nghiêm ngặt suốt 28 ngày tại tủ ủ thịt của nhà hàng.',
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
    { key: 'side1Date', label: 'Tin phụ 1 · Thời gian / Chuyên mục', type: 'text' },
    { key: 'side1Title', label: 'Tin phụ 1 · Tiêu đề', type: 'text' },
    { key: 'side1Desc', label: 'Tin phụ 1 · Tóm tắt', type: 'textarea' },
    { key: 'side2Date', label: 'Tin phụ 2 · Thời gian / Chuyên mục', type: 'text' },
    { key: 'side2Title', label: 'Tin phụ 2 · Tiêu đề', type: 'text' },
    { key: 'side2Desc', label: 'Tin phụ 2 · Tóm tắt', type: 'textarea' },
    { key: 'side3Date', label: 'Tin phụ 3 · Thời gian / Chuyên mục', type: 'text' },
    { key: 'side3Title', label: 'Tin phụ 3 · Tiêu đề', type: 'text' },
    { key: 'side3Desc', label: 'Tin phụ 3 · Tóm tắt', type: 'textarea' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function NewsFeaturedSplit({
  eyebrow = 'TẠP CHÍ & BẢN TIN ẨM THỰC',
  heading = '',
  featuredBadge = '',
  featuredTitle = '',
  featuredExcerpt = '',
  featuredImage = '',
  ctaLabel = 'Đặt Chỗ Tham Dự',
  side1Date = '',
  side1Title = '',
  side1Desc = '',
  side2Date = '',
  side2Title = '',
  side2Desc = '',
  side3Date = '',
  side3Title = '',
  side3Desc = '',
  accentColor = '#d97706',
  backgroundColor = '#ffffff',
}) {
  const sidePosts = [
    { date: side1Date, title: side1Title, desc: side1Desc },
    { date: side2Date, title: side2Title, desc: side2Desc },
    { date: side3Date, title: side3Title, desc: side3Desc },
  ].filter((item) => item.title);

  return (
    <section id="news" className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          {eyebrow && (
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              {eyebrow}
            </span>
          )}
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">{heading}</h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cột trái: Bài viết tiêu điểm lớn */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm transition-shadow hover:shadow-xl lg:col-span-7">
            <div className="relative h-64 w-full overflow-hidden sm:h-80">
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

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
                  {featuredTitle}
                </h3>
                {featuredExcerpt && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{featuredExcerpt}</p>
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

          {/* Cột phải: Danh sách 3 tin tức / sự kiện phụ */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {sidePosts.map((post, idx) => (
              <article
                key={idx}
                className="flex flex-1 flex-col justify-center rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md"
              >
                {post.date && (
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: accentColor }}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{post.date}</span>
                  </div>
                )}
                <h4 className="mt-1.5 text-base font-bold leading-snug text-slate-900">
                  {post.title}
                </h4>
                {post.desc && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{post.desc}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
