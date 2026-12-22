import React from 'react';
import { Star, ShieldCheck, Quote } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
} from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
  HoverLiftCard,
} from '../../../components/motion/index.js';

const DEFAULT_REVIEWS = [
  {
    author: 'Chị Minh Thư · Quận 1',
    platform: 'Google Maps · 5.0★',
    dishOrdered: 'Set Omakase & Vang đỏ Pháp',
    comment:
      'Không gian tinh tế, nhạc jazz vừa đủ để trò chuyện. Thăn bò Wagyu nướng thơm lừng, nhân viên chu đáo nhớ cả sở thích không ăn hành của gia đình mình.',
  },
  {
    author: 'Anh Hoàng Bách · Doanh nhân',
    platform: 'TripAdvisor · 5.0★',
    dishOrdered: 'Phòng VIP Tiếp Đối Tác',
    comment:
      'Phòng riêng cách âm tuyệt vời, phục vụ chuyên nghiệp đúng chuẩn Fine Dining. Đối tác nước ngoài của tôi khen ngợi hết lời món cá tuyết sốt Miso.',
  },
  {
    author: 'Gia đình Chị Lan Anh',
    platform: 'Facebook Review · 5.0★',
    dishOrdered: 'Combo Sum Họp 6 Người',
    comment:
      'Nhà hàng tặng bánh sinh nhật và trang trí hoa tươi miễn phí rất đẹp. Đồ ăn lên nóng hổi, giá Combo cực kỳ hợp lý so với chất lượng.',
  },
];

const NEW_REVIEW = {
  author: 'Thực khách thân thiết',
  platform: 'Google Maps · 5.0★',
  dishOrdered: 'Món đặc sản Bếp trưởng',
  comment: 'Trải nghiệm ẩm thực tuyệt vời, chắc chắn sẽ quay lại cùng bạn bè và gia đình!',
};

const RATING_BARS = [
  { stars: '5 sao', percent: 92 },
  { stars: '4 sao', percent: 6 },
  { stars: '3 sao', percent: 2 },
];

export const TrustReviewSummaryConfig = {
  type: 'TrustReviewSummary',
  category: '08_trust',
  variantCode: '04 · Bảng Điểm 4.9★',
  iconName: 'Star',
  label: '04 · Bảng Điểm Đánh Giá 4.9★ & Review Thực Tế',
  isContainer: false,
  defaultProps: {
    sectionId: 'reviews',
    eyebrow: 'ĐÁNH GIÁ XÁC THỰC TỪ THỰC KHÁCH',
    heading: 'Được Yêu Mến Bởi Hơn 3.200+ Thực Khách Tại {{business.name}}',
    overallScore: '4.9',
    totalReviewsText: 'Dựa trên 3.240+ đánh giá xác thực trên Google Maps & TripAdvisor',
    highlightBadge: '98% Thực khách sẵn sàng giới thiệu cho bạn bè',
    reviews: DEFAULT_REVIEWS,
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    accentColor: '#d97706',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Đánh giá', type: 'text' },
    { key: 'overallScore', label: 'Điểm trung bình lớn (VD: 4.9)', type: 'text' },
    { key: 'totalReviewsText', label: 'Thống kê số lượng đánh giá', type: 'text' },
    { key: 'highlightBadge', label: 'Nhãn cam kết hài lòng', type: 'text' },
    {
      key: 'reviews',
      label: 'Danh sách thẻ Review thực khách',
      type: 'cardList',
      itemLabel: 'Đánh giá',
      addLabel: 'Thêm đánh giá',
      titleKey: 'author',
      subtitleKey: 'platform',
      defaultItems: DEFAULT_REVIEWS,
      defaultItem: NEW_REVIEW,
      fields: [
        { key: 'author', label: 'Tên thực khách', type: 'text' },
        { key: 'platform', label: 'Nguồn đánh giá (Google / TripAdvisor)', type: 'text' },
        { key: 'dishOrdered', label: 'Món / Trải nghiệm đã dùng', type: 'text' },
        { key: 'comment', label: 'Nội dung cảm nhận', type: 'textarea' },
      ],
    },
    { key: 'accentColor', label: 'Màu sao & thanh điểm', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền thẻ đánh giá', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ đánh giá', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tên khách trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Nội dung trong thẻ', type: 'color', group: 'card' },
    { key: 'featuredCardBgColor', label: 'Nền bảng tổng hợp điểm', type: 'color', group: 'featuredButton' },
  ],
};

export default function TrustReviewSummary(props) {
  const {
    eyebrow = '',
    heading = '',
    overallScore = '4.9',
    totalReviewsText = '',
    highlightBadge = '',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d97706',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    featuredCardBgColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'reviews');

  const { items: reviews, addCard, removeCard } = useCanvasCardList({
    propKey: 'reviews',
    resolvedProps: props,
    defaultItems: DEFAULT_REVIEWS,
    newItemTemplate: NEW_REVIEW,
  });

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
      <div className="mx-auto max-w-7xl">
        <ScrollReveal direction="up" className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          <h2 className="mt-4 text-balance text-2xl font-black sm:text-4xl" style={{ color: theme.titleColor }}>
            {heading}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Bảng Tổng hợp Điểm Rating (4 cột) */}
          <ScrollReveal direction="left" className="lg:col-span-4">
            <HoverLiftCard
              className="agy-featured-shimmer flex h-full flex-col justify-between rounded-3xl p-7 shadow-xl"
              style={{
                backgroundColor: theme.featuredCardBgColor,
                color: theme.featuredCardTitleColor,
                '--featured-glow': theme.featuredPriceColor,
              }}
            >
              <div>
                <div className="flex items-end gap-3">
                  <span className="text-5xl font-black leading-none" style={{ color: theme.featuredPriceColor }}>
                    <AnimatedCounter value={overallScore} />
                  </span>
                  <span className="pb-1 text-sm font-semibold opacity-80">/ 5.0</span>
                </div>

                <div className="mt-3 flex items-center gap-1" style={{ color: theme.featuredPriceColor }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="agy-star-seq h-4 w-4 fill-current"
                      style={{ '--star-delay': `${0.12 + i * 0.08}s` }}
                    />
                  ))}
                </div>

                {totalReviewsText && (
                  <p className="mt-3 text-xs leading-relaxed" style={{ color: theme.featuredCardTextColor }}>
                    {totalReviewsText}
                  </p>
                )}

                {/* Thanh phân bổ sao */}
                <div className="mt-6 space-y-2.5">
                  {RATING_BARS.map((bar) => (
                    <div key={bar.stars} className="flex items-center gap-3 text-xs">
                      <span className="w-12 shrink-0 font-semibold">{bar.stars}</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${bar.percent}%`,
                            backgroundColor: theme.featuredPriceColor,
                          }}
                        />
                      </div>
                      <span className="w-9 text-right font-mono text-[11px] opacity-80">
                        {bar.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {highlightBadge && (
                <div
                  className="mt-7 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold"
                  style={{ color: theme.featuredPriceColor }}
                >
                  ✓ {highlightBadge}
                </div>
              )}
            </HoverLiftCard>
          </ScrollReveal>

          {/* Danh sách Thẻ Review xác thực (8 cột) */}
          <div className="lg:col-span-8">
            {reviews.length > 0 && (
              <StaggerContainer stagger={0.1} className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {reviews.map((rev, idx) => (
                  <StaggerItem
                    key={idx}
                    className={`h-full ${idx === 0 && reviews.length % 2 === 1 ? 'md:col-span-2' : ''}`}
                  >
                    <HoverLiftCard
                      className="group relative flex h-full flex-col justify-between rounded-3xl border p-6 shadow-sm"
                      style={{ backgroundColor: theme.cardBgColor, borderColor: theme.cardBorderColor }}
                    >
                      <CanvasCardDeleteButton
                        title={`Xoá đánh giá của "${rev.author || idx + 1}"`}
                        onClick={() => removeCard(idx)}
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                            >
                              {rev.platform}
                            </span>
                            <span className="inline-flex items-center gap-0.5" style={{ color: theme.accentColor }}>
                              {[0, 1, 2, 3, 4].map((s) => (
                                <Star
                                  key={s}
                                  className="agy-star-seq h-3 w-3 fill-current"
                                  style={{ '--star-delay': `${idx * 0.08 + s * 0.05}s` }}
                                />
                              ))}
                            </span>
                          </div>
                          <Quote className="agy-icon-micro h-4 w-4 opacity-30" style={{ color: theme.accentColor }} />
                        </div>

                        <p className="mt-4 text-sm leading-relaxed" style={{ color: theme.cardTextColor }}>
                          &ldquo;{rev.comment}&rdquo;
                        </p>
                      </div>

                      <div className="mt-5 border-t pt-3.5" style={{ borderColor: theme.cardBorderColor }}>
                        <div className="text-sm font-extrabold" style={{ color: theme.cardTitleColor }}>
                          {rev.author}
                        </div>
                        {rev.dishOrdered && (
                          <div className="mt-0.5 text-xs font-semibold" style={{ color: theme.priceColor }}>
                            Đã trải nghiệm: {rev.dishOrdered}
                          </div>
                        )}
                      </div>
                    </HoverLiftCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            <CanvasAddCardBar
              label="Thêm đánh giá thực khách"
              isEmpty={reviews.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
