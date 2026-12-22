import React from 'react';
import {
  ArrowRight,
  Calendar,
  Sparkles,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
  handleAnchorClick,
} from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  ImageMaskReveal,
  HoverLiftCard,
  ShineButton,
} from '../../../components/motion/index.js';

const DEFAULT_SIDE_POSTS = [
  {
    tag: 'Thực Đơn Mới',
    date: '18 Tháng 12 · Phục vụ cả tuần',
    title: 'Ra Mắt Bộ Sưu Tập Món Nướng Thảo Mộc Mùa Lễ Hội',
    desc: 'Thưởng thức hương vị ấm áp từ sườn cừu Úc nướng hương thảo, tôm hùm đút lò và sốt vang đỏ nấu chậm 24 giờ.',
    thumb:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
  },
  {
    tag: 'Ưu Đãi Đặt Trước',
    date: '22 Tháng 12 · Thứ 2 – Thứ 5',
    title: 'Tặng Rượu Vang Khai Vị Cho Bàn Đặt Trước Từ 4 Khách',
    desc: 'Áp dụng cho khung giờ bữa tối từ Thứ Hai đến Thứ Năm hàng tuần khi đặt bàn trực tuyến hoặc gọi {{business.phone}}.',
    thumb:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=400&q=80',
  },
  {
    tag: 'Góc Bếp Trưởng',
    date: '28 Tháng 12 · Tủ ủ Dry-Aged',
    title: 'Nghệ Thuật Ủ Khô 28 Ngày Tạo Nên Miếng Steak Mềm Mọng',
    desc: 'Khám phá quy trình kiểm soát nhiệt độ 2°C và đá muối Himalaya tại tủ ủ thịt trưng bày ngay sảnh chính.',
    thumb:
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=400&q=80',
  },
];

const NEW_SIDE_POST = {
  tag: 'Tin Mới',
  date: 'Cập nhật trong tuần',
  title: 'Ưu Đãi Đặt Bàn Sớm Dành Cho Nhóm Gia Đình & Đối Tác',
  desc: 'Liên hệ lễ tân để nhận thực đơn thiết kế riêng và trang trí bàn tiệc miễn phí.',
  thumb:
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80',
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

function normalizeSidePostItem(item = {}, idx = 0) {
  const fallback = DEFAULT_SIDE_POSTS[idx % DEFAULT_SIDE_POSTS.length] || DEFAULT_SIDE_POSTS[0];
  return {
    ...item,
    tag: item.tag || fallback.tag,
    date: item.date || fallback.date,
    title: item.title || fallback.title,
    desc: item.desc || fallback.desc,
    thumb: item.thumb || item.image || fallback.thumb,
  };
}

export const NewsFeaturedSplitConfig = {
  type: 'NewsFeaturedSplit',
  category: '10_news',
  variantCode: '02 · Tiêu điểm',
  iconName: 'BookOpen',
  label: '02 · Tin Tiêu Điểm Sự Kiện Lớn & Danh Sách Bản Tin Phụ',
  isContainer: false,
  defaultProps: {
    sectionId: 'news',
    eyebrow: 'TẠP CHÍ & BẢN TIN ẨM THỰC',
    heading: 'Tiêu Điểm Sự Kiện & Tin Mới Tại {{business.name}}',
    subheading:
      'Theo dõi những đêm tiệc rượu vang theo chủ đề, món mới từ Bếp trưởng và chương trình ưu đãi mới nhất trong tháng.',
    featuredBadge: 'Sự Kiện Đặc Biệt · Cuối Tuần Này',
    featuredDate: 'Thứ Bảy · 19:30 – 22:30',
    featuredVenue: 'Hầm Vang & Sảnh Fine Dining',
    featuredQuota: 'Giới hạn 18 bàn · Còn nhận đặt chỗ',
    featuredTitle: 'Đêm Tiệc Rượu Vang Bordeaux & Thực Đơn 5 Món Tinh Hoa',
    featuredExcerpt:
      'Trải nghiệm hành trình hương vị Pháp cùng chuyên gia Sommelier khách mời và thực đơn kết hợp rượu vang được thiết kế riêng bởi Bếp trưởng {{business.name}}.',
    featuredHighlights:
      'Thưởng thức 05 dòng vang Grand Cru tuyển chọn | Sommelier thuyết minh hương vị trực tiếp tại bàn | Tặng thực đơn in tên riêng & quà lưu niệm',
    featuredImage:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
    ctaLabel: 'Đặt Chỗ Tham Dự',
    ctaHref: '#booking',
    sidePosts: DEFAULT_SIDE_POSTS,
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn phụ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'subheading', label: 'Mô tả dẫn nhập', type: 'textarea' },
    { key: 'featuredBadge', label: 'Nhãn bài tiêu điểm', type: 'text' },
    { key: 'featuredDate', label: 'Thời gian sự kiện tiêu điểm', type: 'text' },
    { key: 'featuredVenue', label: 'Không gian tổ chức tiêu điểm', type: 'text' },
    { key: 'featuredQuota', label: 'Số lượng bàn / Tình trạng chỗ', type: 'text' },
    { key: 'featuredTitle', label: 'Tiêu đề bài tiêu điểm', type: 'textarea' },
    { key: 'featuredExcerpt', label: 'Mô tả bài tiêu điểm', type: 'textarea' },
    {
      key: 'featuredHighlights',
      label: 'Các quyền lợi nổi bật của bài tiêu điểm (ngăn cách bằng dấu |)',
      type: 'textarea',
    },
    { key: 'featuredImage', label: 'Ảnh bài tiêu điểm', type: 'image' },
    { key: 'ctaLabel', label: 'Nhãn nút hành động', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút hành động', type: 'text' },
    {
      key: 'sidePosts',
      label: 'Danh sách Thẻ tin bên phải',
      type: 'cardList',
      itemLabel: 'Tin phụ',
      addLabel: 'Thêm thẻ tin',
      titleKey: 'title',
      subtitleKey: 'date',
      imageKey: 'thumb',
      defaultItems: DEFAULT_SIDE_POSTS,
      defaultItem: NEW_SIDE_POST,
      resolveInitial: resolveLegacySidePosts,
      normalizeItem: normalizeSidePostItem,
      fields: [
        { key: 'tag', label: 'Nhãn chuyên mục', type: 'text' },
        { key: 'date', label: 'Thời gian / Khung áp dụng', type: 'text' },
        { key: 'title', label: 'Tiêu đề bản tin', type: 'text' },
        { key: 'desc', label: 'Tóm tắt nội dung', type: 'textarea' },
        { key: 'thumb', label: 'Ảnh minh họa nhỏ', type: 'image' },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function NewsFeaturedSplit(props) {
  const {
    eyebrow = 'TẠP CHÍ & BẢN TIN ẨM THỰC',
    heading = '',
    subheading = 'Theo dõi những đêm tiệc rượu vang theo chủ đề, món mới từ Bếp trưởng và chương trình ưu đãi mới nhất trong tháng.',
    featuredBadge = 'Sự Kiện Đặc Biệt · Cuối Tuần Này',
    featuredDate = 'Thứ Bảy · 19:30 – 22:30',
    featuredVenue = 'Hầm Vang & Sảnh Fine Dining',
    featuredQuota = 'Giới hạn 18 bàn · Còn nhận đặt chỗ',
    featuredTitle = '',
    featuredExcerpt = '',
    featuredHighlights = 'Thưởng thức 05 dòng vang Grand Cru tuyển chọn | Sommelier thuyết minh hương vị trực tiếp tại bàn | Tặng thực đơn in tên riêng & quà lưu niệm',
    featuredImage = 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
    ctaLabel = 'Đặt Chỗ Tham Dự',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'news');

  const { items: sidePosts, addCard, removeCard } = useCanvasCardList({
    propKey: 'sidePosts',
    resolvedProps: props,
    legacyBuilder: resolveLegacySidePosts,
    defaultItems: DEFAULT_SIDE_POSTS,
    newItemTemplate: NEW_SIDE_POST,
    normalizeItem: normalizeSidePostItem,
  });

  const highlightBullets = String(featuredHighlights || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <section
      id={resolvedSectionId}
      className="w-full px-4 py-14 sm:px-6 sm:py-20"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Header */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <BookOpen className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          <h2
            className="text-balance text-2xl font-extrabold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </h2>
          {subheading && (
            <p className="mx-auto max-w-2xl text-pretty text-xs sm:text-sm" style={{ color: theme.subtitleColor }}>
              {subheading}
            </p>
          )}
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Cột trái (7 cột): Bài viết & Sự kiện tiêu điểm lớn kèm đầy đủ thông số */}
          <ScrollReveal direction="left" className="lg:col-span-7">
            <HoverLiftCard
              as="article"
              className="group flex h-full flex-col overflow-hidden rounded-3xl border shadow-sm"
              style={{ backgroundColor: theme.cardBgColor, borderColor: theme.cardBorderColor }}
            >
              <div className="relative h-64 w-full overflow-hidden bg-slate-900 sm:h-80">
                {featuredImage && (
                  <ImageMaskReveal
                    src={featuredImage}
                    alt={featuredTitle}
                    direction="up"
                    hoverZoom
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                {featuredBadge && (
                  <span
                    className="agy-badge-float absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-md"
                    style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {featuredBadge}
                  </span>
                )}

                {/* Thanh thông số thời gian, địa điểm & suất còn lại trên ảnh */}
                <div className="agy-caption-slide absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-white">
                  {featuredDate && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-black/60 px-2.5 py-1 backdrop-blur-sm">
                      <Clock className="h-3.5 w-3.5 text-amber-300" />
                      {featuredDate}
                    </span>
                  )}
                  {featuredVenue && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-black/60 px-2.5 py-1 backdrop-blur-sm">
                      <MapPin className="h-3.5 w-3.5 text-amber-300" />
                      {featuredVenue}
                    </span>
                  )}
                  {featuredQuota && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/90 px-2.5 py-1 font-extrabold text-slate-950">
                      <Users className="h-3.5 w-3.5" />
                      {featuredQuota}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div className="space-y-4">
                  <h3
                    className="text-balance text-xl font-extrabold leading-snug sm:text-2xl"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {featuredTitle}
                  </h3>

                  {featuredExcerpt && (
                    <p
                      className="text-pretty text-xs leading-relaxed sm:text-sm"
                      style={{ color: theme.cardTextColor }}
                    >
                      {featuredExcerpt}
                    </p>
                  )}

                  {/* Các điểm nhấn trải nghiệm trong đêm sự kiện tiêu điểm */}
                  {highlightBullets.length > 0 && (
                    <div
                      className="space-y-2 rounded-2xl border p-4 text-xs"
                      style={{
                        borderColor: theme.cardBorderColor,
                        backgroundColor: theme.isDarkBg
                          ? 'rgba(255,255,255,0.03)'
                          : 'rgba(15,23,42,0.02)',
                      }}
                    >
                      {highlightBullets.map((bullet, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: theme.accentColor }}
                          />
                          <span className="font-medium" style={{ color: theme.cardTitleColor }}>
                            {bullet}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {ctaLabel && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: theme.cardBorderColor }}>
                    <ShineButton
                      href={ctaHref}
                      onClick={handleAnchorClick}
                      style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold shadow-md sm:text-sm no-underline"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="agy-arrow-slide h-4 w-4" />
                    </ShineButton>
                    <span className="text-[11px] font-semibold" style={{ color: theme.cardTextColor }}>
                      Xác nhận bàn ngay qua Lễ tân · Miễn phí giữ chỗ
                    </span>
                  </div>
                )}
              </div>
            </HoverLiftCard>
          </ScrollReveal>

          {/* Cột phải (5 cột): Danh sách tin tức & ưu đãi kèm ảnh thumbnail */}
          <StaggerContainer stagger={0.1} className="flex flex-col justify-between gap-4 lg:col-span-5">
            {sidePosts.map((post, idx) => (
              <StaggerItem key={idx} className="flex flex-1">
                <HoverLiftCard
                  as="article"
                  liftY={4}
                  className="group relative flex flex-1 items-start gap-4 rounded-2xl border p-4 shadow-sm sm:p-5"
                  style={{ backgroundColor: theme.cardBgColor, borderColor: theme.cardBorderColor }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá "${post.title || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />

                  {post.thumb && (
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
                      <img
                        src={post.thumb}
                        alt={post.title}
                        className="agy-dish-img h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      {post.tag && (
                        <span
                          className="agy-badge-float rounded-full px-2.5 py-0.5 font-extrabold"
                          style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                        >
                          {post.tag}
                        </span>
                      )}
                      {post.date && (
                        <span
                          className="agy-badge-float inline-flex items-center gap-1 font-bold"
                          style={{ color: theme.accentColor }}
                        >
                          <Calendar className="h-3 w-3 shrink-0" />
                          <span>{post.date}</span>
                        </span>
                      )}
                    </div>

                    <h4
                      className="pr-5 text-sm font-extrabold leading-snug sm:text-base"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {post.title}
                    </h4>

                    {post.desc && (
                      <p
                        className="line-clamp-2 text-pretty text-xs leading-relaxed"
                        style={{ color: theme.cardTextColor }}
                      >
                        {post.desc}
                      </p>
                    )}

                    <a
                      href={ctaHref}
                      onClick={handleAnchorClick}
                      className="inline-flex items-center gap-1 pt-0.5 text-xs font-bold transition-opacity hover:opacity-90 no-underline"
                      style={{ color: theme.accentColor }}
                    >
                      <span>Đặt bàn áp dụng</span>
                      <ArrowRight className="agy-arrow-slide h-3 w-3" />
                    </a>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}

            <CanvasAddCardBar
              label="Thêm thẻ tin bên phải"
              isEmpty={sidePosts.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
