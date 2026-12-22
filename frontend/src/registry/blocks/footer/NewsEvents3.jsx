import React, { useState } from 'react';
import { Calendar, MapPin, Gift, Newspaper, ChevronDown, ArrowRight } from 'lucide-react';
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
  HoverLiftCard,
  ShineButton,
} from '../../../components/motion/index.js';

const DEFAULT_POSTS = [
  {
    category: 'Đêm Nhạc Live',
    date: 'Thứ Sáu & Thứ Bảy · 19:30 – 22:00',
    venue: 'Sảnh Ánh Nến & Wine Bar',
    title: 'Đêm Nhạc Jazz Acoustic & Rượu Vang Không Giới Hạn',
    excerpt:
      'Thưởng thức giai điệu Saxophone và Piano lãng mạn trực tiếp cùng danh mục vang Pháp tuyển chọn theo ly hoặc chai.',
    perk: 'Ưu đãi: Mua 1 tặng 1 vang Pháp nhập khẩu cho bàn đặt trước 18:00',
    details:
      'Chương trình biểu diễn 2 set nhạc sống (19:30 & 20:45) không phụ thu vé vào cửa. Sommelier tư vấn pairing miễn phí cùng thực đơn đồ nguội Cold Cuts & Hải sản nướng.',
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'Thực Đơn Mùa Mới',
    date: 'Phục vụ hàng ngày · Trưa & Tối',
    venue: 'Toàn bộ hệ thống nhà hàng',
    title: 'Ra Mắt Bộ Sưu Tập Hải Sản Nướng Thảo Mộc Địa Trung Hải',
    excerpt:
      'Sự kết hợp tươi mát từ dầu ô-liu nguyên chất ép lạnh, chanh vàng Sorrento, hương thảo tươi và hải sản đánh bắt trong ngày.',
    perk: 'Đặc quyền: Giảm 15% khi gọi combo từ 3 món thuộc bộ sưu tập mùa mới',
    details:
      'Bao gồm 08 món mới tiêu biểu: Bạch tuộc nướng than sồi sốt Pesto, Cá chẽm biển đút lò muối thảo mộc và Tôm hùm bông nướng bơ chanh tỏi đen.',
    img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'Góc Bếp Trưởng',
    date: 'Chuyên đề Ẩm thực · Cuối tuần',
    venue: 'Quầy Bếp Mở Lửa Than',
    title: 'Bí Quyết Ủ Khô Dry-Aged & Chọn Độ Chín Steak Hoàn Hảo',
    excerpt:
      'Khám phá sự khác biệt tinh tế giữa Rare, Medium Rare và Medium cho từng phần thăn bò Wagyu vân cẩm thạch.',
    perk: 'Trải nghiệm: Bếp trưởng trực tiếp cắt & đốt rượu Flambé tại bàn',
    details:
      'Thịt bò được ủ khô 28–35 ngày trong tủ kiểm soát độ ẩm 80% và muối hồng Himalaya, sau đó nướng trên than trắng Binchotan khóa trọn vị ngọt mọng.',
    img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_POST_CARD = {
  category: 'Sự Kiện Mới',
  date: 'Cuối tuần này · 18:30 – 22:00',
  venue: 'Sảnh Chính & Sân Vườn',
  title: 'Đêm Tiệc Ẩm Thực & Ưu Đãi Đặc Biệt Cuối Tuần',
  excerpt:
    'Trải nghiệm không gian sang trọng và các món ăn theo mùa mới nhất dành riêng cho thực khách đặt bàn trước.',
  perk: 'Tặng Welcome Drink thảo mộc cho mọi khách đặt bàn online',
  details:
    'Liên hệ lễ tân hoặc đặt bàn trực tuyến để giữ vị trí ngồi đẹp nhất và nhận ưu đãi trang trí bàn tiệc miễn phí.',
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

function normalizePostItem(item = {}, idx = 0) {
  const fallback = DEFAULT_POSTS[idx % DEFAULT_POSTS.length] || DEFAULT_POSTS[0];
  return {
    ...item,
    category: item.category || fallback.category,
    date: item.date || fallback.date,
    venue: item.venue || fallback.venue,
    title: item.title || fallback.title,
    excerpt: item.excerpt || fallback.excerpt,
    perk: item.perk || fallback.perk,
    details: item.details || fallback.details,
    img: item.img || item.image || fallback.img,
  };
}

export const NewsEvents3Config = {
  type: 'NewsEvents3',
  category: '10_news',
  variantCode: '01 · Lưới 3 Tin',
  iconName: 'Newspaper',
  label: '01 · Tin Tức Ẩm Thực & Sự Kiện Đêm Nhạc (Kèm Chi Tiết & Ưu Đãi)',
  isContainer: false,
  defaultProps: {
    sectionId: 'news',
    eyebrow: 'BẢN TIN & SỰ KIỆN NHÀ HÀNG',
    heading: 'Sự Kiện & Bản Tin Ẩm Thực Tại {{business.name}}',
    subheading:
      'Cập nhật lịch nhạc sống hàng tuần, bộ sưu tập món mới theo mùa và đặc quyền dành riêng cho thực khách đặt bàn trước.',
    posts: DEFAULT_POSTS,
    ctaLabel: 'Đặt bàn tham dự',
    ctaHref: '#booking',
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Tin tức & Sự kiện', type: 'text' },
    { key: 'subheading', label: 'Mô tả phụ dưới tiêu đề', type: 'textarea' },
    {
      key: 'posts',
      label: 'Danh sách Thẻ tin tức & sự kiện',
      type: 'cardList',
      itemLabel: 'Thẻ tin tức',
      addLabel: 'Thêm thẻ tin mới',
      titleKey: 'title',
      subtitleKey: 'date',
      imageKey: 'img',
      defaultItems: DEFAULT_POSTS,
      defaultItem: NEW_POST_CARD,
      resolveInitial: resolveLegacyPosts,
      normalizeItem: normalizePostItem,
      fields: [
        { key: 'category', label: 'Nhãn chuyên mục (VD: Đêm Nhạc Live)', type: 'text' },
        { key: 'date', label: 'Thời gian diễn ra / Phát hành', type: 'text' },
        { key: 'venue', label: 'Không gian / Địa điểm áp dụng', type: 'text' },
        { key: 'title', label: 'Tiêu đề bài viết / sự kiện', type: 'text' },
        { key: 'excerpt', label: 'Tóm tắt nội dung', type: 'textarea' },
        { key: 'perk', label: 'Điểm nhấn ưu đãi đính kèm', type: 'text' },
        { key: 'details', label: 'Thông tin mở rộng khi bấm Xem chi tiết', type: 'textarea' },
        { key: 'img', label: 'Ảnh đại diện', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn trên thẻ', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu nhấn ưu đãi', type: 'color', group: 'card' },
  ],
};

export default function NewsEvents3(props) {
  const {
    eyebrow = 'BẢN TIN & SỰ KIỆN NHÀ HÀNG',
    heading = '',
    subheading = 'Cập nhật lịch nhạc sống hàng tuần, bộ sưu tập món mới theo mùa và đặc quyền dành riêng cho thực khách đặt bàn trước.',
    ctaLabel = 'Đặt bàn tham dự',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'news');

  const { items: posts, addCard, removeCard } = useCanvasCardList({
    propKey: 'posts',
    resolvedProps: props,
    legacyBuilder: resolveLegacyPosts,
    defaultItems: DEFAULT_POSTS,
    newItemTemplate: NEW_POST_CARD,
    normalizeItem: normalizePostItem,
  });

  const [expandedIdx, setExpandedIdx] = useState(null);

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
        {/* Header đầy đủ Eyebrow, Tiêu đề & Mô tả dẫn nhập */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <Newspaper className="h-3.5 w-3.5" />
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

        {posts.length > 0 && (
          <StaggerContainer stagger={0.1} className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {posts.map((post, i) => {
              const isExpanded = expandedIdx === i;
              return (
                <StaggerItem key={i} className="h-full">
                  <HoverLiftCard
                    as="article"
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border shadow-sm"
                    style={{ backgroundColor: theme.cardBgColor, borderColor: theme.cardBorderColor }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá bài "${post.title || i + 1}"`}
                      onClick={() => removeCard(i)}
                    />

                    {/* Ảnh đại diện kèm nhãn chuyên mục & không gian */}
                    <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                      {post.img && (
                        <img
                          src={post.img}
                          alt={post.title}
                          className="agy-dish-img h-full w-full object-cover"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      {post.category && (
                        <span
                          className="agy-badge-float absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-extrabold shadow-md"
                          style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                        >
                          {post.category}
                        </span>
                      )}
                      {post.venue && (
                        <span className="agy-caption-slide absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-lg bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                          <MapPin className="h-3 w-3 text-amber-300" />
                          <span>{post.venue}</span>
                        </span>
                      )}
                    </div>

                    {/* Nội dung thẻ bài viết & sự kiện */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div className="space-y-2.5">
                        {post.date && (
                          <div
                            className="agy-badge-float inline-flex items-center gap-1.5 text-xs font-bold"
                            style={{ color: theme.accentColor }}
                          >
                            <Calendar className="h-3.5 w-3.5 shrink-0" />
                            <span>{post.date}</span>
                          </div>
                        )}

                        <h3
                          className="text-base font-extrabold leading-snug sm:text-lg"
                          style={{ color: theme.cardTitleColor }}
                        >
                          {post.title}
                        </h3>

                        {post.excerpt && (
                          <p
                            className="text-pretty text-xs leading-relaxed sm:text-sm"
                            style={{ color: theme.cardTextColor }}
                          >
                            {post.excerpt}
                          </p>
                        )}

                        {/* Hộp điểm nhấn quyền lợi / ưu đãi đi kèm */}
                        {post.perk && (
                          <div
                            className="flex items-start gap-2 rounded-xl border p-2.5 text-xs font-semibold"
                            style={{
                              borderColor: theme.cardBorderColor,
                              backgroundColor: theme.isDarkBg
                                ? 'rgba(255,255,255,0.04)'
                                : 'rgba(217,119,6,0.06)',
                              color: theme.priceColor,
                            }}
                          >
                            <Gift className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                            <span>{post.perk}</span>
                          </div>
                        )}

                        {/* Phần mở rộng thông tin chi tiết mượt bằng CSS Grid */}
                        {post.details && (
                          <div className="agy-accordion-grid" data-open={isExpanded ? 'true' : 'false'}>
                            <div className="agy-accordion-inner">
                              <div
                                className="mt-1 rounded-xl border border-dashed p-3 text-xs leading-relaxed"
                                style={{
                                  borderColor: theme.accentColor,
                                  color: theme.cardTextColor,
                                }}
                              >
                                {post.details}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Thanh hành động cuối thẻ */}
                      <div
                        className="mt-5 flex items-center justify-between gap-2 border-t pt-3.5"
                        style={{ borderColor: theme.cardBorderColor }}
                      >
                        {post.details ? (
                          <button
                            type="button"
                            onClick={() => setExpandedIdx(isExpanded ? null : i)}
                            className="inline-flex items-center gap-1 text-xs font-bold transition-opacity hover:opacity-80 cursor-pointer"
                            style={{ color: theme.cardTitleColor }}
                          >
                            <span>{isExpanded ? 'Thu gọn' : 'Xem chi tiết'}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                isExpanded ? 'rotate-180' : 'rotate-0'
                              }`}
                            />
                          </button>
                        ) : (
                          <span />
                        )}

                        {ctaLabel && (
                          <ShineButton
                            href={ctaHref}
                            onClick={handleAnchorClick}
                            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-sm no-underline"
                            style={{
                              backgroundColor: theme.buttonBgColor,
                              color: theme.buttonTextColor,
                            }}
                          >
                            <span>{ctaLabel}</span>
                            <ArrowRight className="agy-arrow-slide h-3.5 w-3.5" />
                          </ShineButton>
                        )}
                      </div>
                    </div>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ tin tức & sự kiện"
          isEmpty={posts.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
