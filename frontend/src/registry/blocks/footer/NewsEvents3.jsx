import React from 'react';
import { Calendar } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';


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
  category: '10_news',
  variantCode: '01 · Lưới 3 Tin',
  iconName: 'Newspaper',
  label: '01 · Tin Tức Ẩm Thực & Sự Kiện Đêm Nhạc',
  isContainer: false,
  defaultProps: {
    sectionId: 'news',
    heading: 'Sự Kiện & Bản Tin Ẩm Thực Tại {{business.name}}',
    posts: DEFAULT_POSTS,
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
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
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
  ],
};

export default function NewsEvents3(props) {
  let {
    heading = '',
    accentColor,
    backgroundColor,
    textColor,
    sectionId,
    primaryColor,
    bgColor,
    titleColor,
    subtitleColor,
    badgeBgColor,
    badgeTextColor,
    cardBgColor,
    cardBorderColor,
    cardTitleColor,
    cardTextColor,
    priceColor,
    featuredCardBgColor,
    featuredCardTitleColor,
    featuredCardTextColor,
    featuredPriceColor,
    buttonBgColor,
    buttonTextColor,
    secondaryButtonBgColor,
    secondaryButtonTextColor,
  } = props;
  const __theme = resolveBlockColors(
    {
      sectionId, primaryColor, accentColor, backgroundColor, bgColor, textColor,
      titleColor, subtitleColor, badgeBgColor, badgeTextColor,
      cardBgColor, cardBorderColor, cardTitleColor, cardTextColor, priceColor,
      featuredCardBgColor, featuredCardTitleColor, featuredCardTextColor, featuredPriceColor,
      buttonBgColor, buttonTextColor, secondaryButtonBgColor, secondaryButtonTextColor,
      ctaColor: typeof ctaColor !== 'undefined' ? ctaColor : undefined,
      goldAccent: typeof goldAccent !== 'undefined' ? goldAccent : undefined,
    },
    { accentColor: '#d97706', backgroundColor: '#f8fafc', textColor: '#0f172a' }
  );
  accentColor = __theme.accentColor;
  primaryColor = __theme.primaryColor;
  backgroundColor = __theme.backgroundColor;
  bgColor = __theme.bgColor;
  textColor = __theme.textColor;
  titleColor = __theme.titleColor;
  subtitleColor = __theme.subtitleColor;
  badgeBgColor = __theme.badgeBgColor;
  badgeTextColor = __theme.badgeTextColor;
  cardBgColor = __theme.cardBgColor;
  cardBorderColor = __theme.cardBorderColor;
  cardTitleColor = __theme.cardTitleColor;
  cardTextColor = __theme.cardTextColor;
  priceColor = __theme.priceColor;
  featuredCardBgColor = __theme.featuredCardBgColor;
  featuredCardTitleColor = __theme.featuredCardTitleColor;
  featuredCardTextColor = __theme.featuredCardTextColor;
  featuredPriceColor = __theme.featuredPriceColor;
  buttonBgColor = __theme.buttonBgColor;
  buttonTextColor = __theme.buttonTextColor;
  secondaryButtonBgColor = __theme.secondaryButtonBgColor;
  secondaryButtonTextColor = __theme.secondaryButtonTextColor;
  if (typeof ctaColor !== 'undefined') ctaColor = __theme.accentColor;
  if (typeof goldAccent !== 'undefined') goldAccent = __theme.accentColor;
  const __sectionId = resolveSectionId(sectionId, 'news');


  const { items: posts, addCard, removeCard } = useCanvasCardList({
    propKey: 'posts',
    resolvedProps: props,
    legacyBuilder: resolveLegacyPosts,
    defaultItems: DEFAULT_POSTS,
    newItemTemplate: NEW_POST_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-7xl">
        <h2
          className="mb-8 text-balance text-center text-2xl font-extrabold sm:mb-10 sm:text-4xl"
          style={{ color: titleColor }}
        >
          {heading}
        </h2>

        {posts.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {posts.map((post, i) => (
              <article
                key={i}
                className="relative overflow-hidden rounded-2xl border shadow-sm transition-shadow hover:shadow-lg"
               style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}>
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
                  <h3 className="mt-2 text-base font-bold leading-snug" style={{ color: cardTitleColor }}>{post.title}</h3>
                  {post.excerpt && (
                    <p className="mt-2 text-pretty text-xs leading-relaxed opacity-75" style={{ color: cardTextColor }}>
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
