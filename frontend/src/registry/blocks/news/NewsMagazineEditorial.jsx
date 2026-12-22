import React, { useState } from 'react';
import {
  Quote,
  Award,
  Calendar,
  Sparkles,
  Utensils,
  Clock,
  Gift,
  ArrowRight,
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

const DEFAULT_PRESS_MENTIONS = [
  {
    outlet: 'MICHELIN GUIDE',
    issueDate: 'Ấn phẩm Mùa Thu – Đông · 2026',
    verdictBadge: 'Michelin Selected · Hải sản & Lửa than',
    headline: 'Nghệ thuật nâng tầm hải sản bản địa trên bếp lửa than Binchotan 750°C',
    pullQuote:
      '“Sự tinh khiết của hải sản lưới ngày kết hợp cùng kỹ thuật nướng than Binchotan chuẩn xác khiến mỗi món ăn tại đây đều mang dấu ấn khó quên.”',
    criticNote:
      'Hội đồng thẩm định đặc biệt ấn tượng với món Tôm hùm bông nướng bơ nhím biển, quy trình duyệt nguyên liệu sống tại bàn và danh mục 120 nhãn vang trắng phối hợp hài hòa.',
    dishHighlight: 'Tôm hùm bông sốt Uni & Cá tuyết đen nướng Miso',
    eventSchedule: 'Phục vụ thực đơn Tasting & Hải sản sống mỗi tối 17:30 – 22:30',
    guestPrivilege: 'Tặng Amuse-Bouche của Bếp trưởng khi đặt bàn trước qua Website',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=80',
  },
  {
    outlet: 'TATLER DINING',
    issueDate: 'Top 20 Best Tables · 2026',
    verdictBadge: 'Không gian Tiếp khách & Sự kiện Sang trọng nhất',
    headline: 'Ốc đảo kiến trúc ấm cúng cho những buổi tiệc kỷ niệm & ký kết thượng lưu',
    pullQuote:
      '“Một không gian giao thoa tinh tế giữa gỗ ấm, ánh nến và hầm rượu vang 14°C — nơi những phòng tiệc VIP khép kín chiều lòng những vị khách khắt khe nhất.”',
    criticNote:
      'Phong cách phục vụ chuẩn Fine Dining đúng nhịp độ, kết hợp âm nhạc Jazz Acoustic trực tiếp tối Thứ Sáu và Thứ Bảy giúp thực khách tận hưởng trọn vẹn câu chuyện bên bàn tiệc.',
    dishHighlight: 'Thăn nội Wagyu MB7 đốt rượu Cognac tại bàn',
    eventSchedule: 'Live Jazz & Violin: 19:30 – 22:00 Thứ Sáu & Thứ Bảy hàng tuần',
    guestPrivilege: 'Miễn phí trang trí hoa tươi & thiệp in tên riêng cho tiệc kỷ niệm',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80',
  },
  {
    outlet: 'VIETCETERA FLAVORS',
    issueDate: 'Chuyên đề Bếp Mở Đương Đại · 2026',
    verdictBadge: 'Điểm hẹn Ẩm thực Bản địa Đổi mới',
    headline: 'Từ chuyến ghe cá lúc 05:30 sáng đến bàn tiệc Chef’s Counter rực lửa',
    pullQuote:
      '“Không cần những kỹ xảo phô trương, căn bếp chinh phục người trẻ sành vị bằng sự minh bạch nguồn gốc nguyên liệu từ ghe biển đến bàn ăn.”',
    criticNote:
      'Quầy Chef’s Counter 14 ghế ngồi trực diện gian bếp mở là vị trí đáng đặt trước nhất để chiêm ngưỡng màn trình diễn chế biến nóng và trò chuyện cùng Bếp trưởng.',
    dishHighlight: 'Quầy Chef’s Counter 5 chương & Cocktail thảo mộc bản địa',
    eventSchedule: 'Chef’s Table Đặc Biệt: Giới hạn 14 ghế mỗi tối',
    guestPrivilege: 'Ưu tiên chọn ghế trực diện bếp mở khi giữ chỗ trước 24 giờ',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80',
  },
  {
    outlet: 'VNEXPRESS ẨM THỰC',
    issueDate: 'Cẩm nang Tiệc Gia Đình & Lễ Hội · 2026',
    verdictBadge: 'Top Nhà hàng Hải sản & Gia đình Uy tín',
    headline: 'Chuẩn mực cân điện tử minh bạch tại bàn và thực đơn chiều lòng ba thế hệ',
    pullQuote:
      '“Quy trình cân điện tử trừ rổ tại bàn và cam kết bảo chứng độ tươi 100% mang lại sự an tâm tuyệt đối cho các bữa tiệc đại gia đình.”',
    criticNote:
      'Thực đơn được thiết kế cân bằng từ các món súp bào ngư, cá mú hấp thanh vị cho người lớn tuổi đến tôm hùm đút lò phô mai hấp dẫn trẻ nhỏ.',
    dishHighlight: 'Combo Đại Tiệc Hải Sản Gia Đình & Lẩu cá mú nấu ngót',
    eventSchedule: 'Ưu đãi Gia đình Cuối tuần: Trưa & Tối Thứ Bảy – Chủ Nhật',
    guestPrivilege: 'Tặng 01 tháp nước ép trái cây tươi cho bàn gia đình từ 6 khách',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1100&q=80',
  },
];

const NEW_MENTION = {
  outlet: 'TẠP CHÍ ẨM THỰC',
  issueDate: 'Số đặc biệt · 2026',
  verdictBadge: 'Chuyên đề & Sự kiện nổi bật',
  headline: 'Tiêu đề bài viết chuyên đề hoặc sự kiện ẩm thực đặc sắc tại nhà hàng',
  pullQuote: '“Trích dẫn lời nhận xét ấn tượng của chuyên gia ẩm thực hoặc điểm nhấn sự kiện.”',
  criticNote: 'Nội dung chi tiết giới thiệu món ăn, không gian tổ chức và trải nghiệm dành cho thực khách.',
  dishHighlight: 'Món đặc sản & Rượu vang gợi ý trong chuyên đề',
  eventSchedule: 'Thời gian phục vụ: 11:00 – 22:30 hàng ngày',
  guestPrivilege: 'Đặc quyền tặng kèm khi đặt bàn trước qua Website',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1100&q=80',
};

/**
 * Hỗ trợ tương thích ngược nếu trang cũ trong MySQL lưu `articles` + `leadTitle`
 */
function resolveLegacyArticles(props = {}) {
  if (Array.isArray(props.articles) && props.articles.length > 0) {
    const converted = [];
    if (props.leadTitle) {
      converted.push({
        outlet: props.leadBadge || 'TIÊU ĐIỂM MÙA LỄ HỘI',
        issueDate: props.leadDate || 'Ấn phẩm Đặc biệt · 2026',
        verdictBadge: props.leadBadge || 'Sự kiện & Thực đơn mới',
        headline: props.leadTitle,
        pullQuote: `“${props.leadExcerpt || props.leadTitle}”`,
        criticNote:
          'Trải nghiệm thực đơn theo mùa được thiết kế công phu bởi đội ngũ Bếp trưởng và Sommelier.',
        image: props.leadImage,
      });
    }
    for (const art of props.articles) {
      converted.push({
        outlet: art.category || 'CHUYÊN ĐỀ BẾP',
        issueDate: art.date || '2026',
        verdictBadge: art.category || 'Bản tin ẩm thực',
        headline: art.title,
        pullQuote: `“${art.excerpt || art.title}”`,
        criticNote: art.excerpt,
        image: art.image,
      });
    }
    return converted.slice(0, 5);
  }
  return null;
}

function normalizeMentionItem(item = {}, idx = 0) {
  const fallback =
    DEFAULT_PRESS_MENTIONS[idx % DEFAULT_PRESS_MENTIONS.length] || DEFAULT_PRESS_MENTIONS[0];
  return {
    ...item,
    outlet: item.outlet || item.category || fallback.outlet,
    issueDate: item.issueDate || item.date || fallback.issueDate,
    verdictBadge: item.verdictBadge || item.category || fallback.verdictBadge,
    headline: item.headline || item.title || fallback.headline,
    pullQuote: item.pullQuote || (item.excerpt ? `“${item.excerpt}”` : fallback.pullQuote),
    criticNote: item.criticNote || item.excerpt || fallback.criticNote,
    dishHighlight: item.dishHighlight || fallback.dishHighlight,
    eventSchedule: item.eventSchedule || fallback.eventSchedule,
    guestPrivilege: item.guestPrivilege || fallback.guestPrivilege,
    image: item.image || fallback.image,
  };
}

export const NewsMagazineEditorialConfig = {
  type: 'NewsMagazineEditorial',
  category: '10_news',
  variantCode: '04 · Tạp Chí & Báo Chí',
  iconName: 'Quote',
  label: '04 · Chuyên Đề Tạp Chí, Báo Chí Ẩm Thực & Sự Kiện Theo Mùa',
  isContainer: false,
  defaultProps: {
    sectionId: 'news',
    eyebrow: 'GÓC BÁO CHÍ & CHUYÊN ĐỀ SỰ KIỆN',
    heading: 'Truyền thông ẩm thực & Chuyên đề mùa mới tại {{business.name}}',
    subtitle:
      'Chạm vào từng ấn phẩm để đọc bài bình luận chuyên sâu, lịch sự kiện theo chủ đề và đặc quyền dành riêng cho thực khách đặt bàn trước.',
    mentions: DEFAULT_PRESS_MENTIONS,
    ctaLabel: 'Đặt bàn trải nghiệm ngay',
    ctaHref: '#booking',
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
    accentColor: '#b45309',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề chuyên đề báo chí & sự kiện', type: 'text' },
    { key: 'subtitle', label: 'Mô tả dẫn nhập dưới tiêu đề', type: 'textarea' },
    {
      key: 'mentions',
      label: 'Danh sách Bài chuyên đề Báo chí / Tạp chí',
      type: 'cardList',
      itemLabel: 'Bài chuyên đề',
      addLabel: 'Thêm chuyên đề / trích dẫn',
      titleKey: 'outlet',
      subtitleKey: 'headline',
      imageKey: 'image',
      defaultItems: DEFAULT_PRESS_MENTIONS,
      defaultItem: NEW_MENTION,
      resolveInitial: resolveLegacyArticles,
      normalizeItem: normalizeMentionItem,
      fields: [
        { key: 'outlet', label: 'Tên Tờ báo / Chuyên mục (Masthead)', type: 'text' },
        { key: 'issueDate', label: 'Số phát hành / Thời gian', type: 'text' },
        { key: 'verdictBadge', label: 'Danh hiệu / Nhãn chủ đề', type: 'text' },
        { key: 'headline', label: 'Tiêu đề bài viết chuyên đề', type: 'text' },
        { key: 'pullQuote', label: 'Câu trích dẫn nổi bật (Pull-Quote)', type: 'textarea' },
        { key: 'criticNote', label: 'Nội dung bình luận chi tiết', type: 'textarea' },
        { key: 'dishHighlight', label: 'Món ăn / Trải nghiệm tiêu điểm', type: 'text' },
        { key: 'eventSchedule', label: 'Khung giờ / Lịch sự kiện liên quan', type: 'text' },
        { key: 'guestPrivilege', label: 'Đặc quyền thực khách đặt bàn trước', type: 'text' },
        { key: 'image', label: 'Ảnh tư liệu bài viết', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn trong bài', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền trang tạp chí', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền trang tạp chí', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function NewsMagazineEditorial(props) {
  const {
    eyebrow = 'GÓC BÁO CHÍ & CHUYÊN ĐỀ SỰ KIỆN',
    heading = '',
    subtitle = 'Chạm vào từng ấn phẩm để đọc bài bình luận chuyên sâu, lịch sự kiện theo chủ đề và đặc quyền dành riêng cho thực khách đặt bàn trước.',
    ctaLabel,
    leadCta,
    ctaHref = '#booking',
    sectionId,
  } = props;

  const effectiveCtaLabel = ctaLabel || leadCta || 'Đặt bàn trải nghiệm ngay';

  const theme = resolveBlockColors(props, {
    accentColor: '#b45309',
    backgroundColor: '#fffbeb',
    textColor: '#1c1917',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'news');

  const { items: mentions, addCard, removeCard } = useCanvasCardList({
    propKey: 'mentions',
    resolvedProps: props,
    legacyBuilder: resolveLegacyArticles,
    defaultItems: DEFAULT_PRESS_MENTIONS,
    newItemTemplate: NEW_MENTION,
    normalizeItem: normalizeMentionItem,
  });

  const [selectedIdx, setSelectedIdx] = useState(0);
  const safeIdx = mentions.length > 0 ? Math.min(selectedIdx, mentions.length - 1) : 0;
  const activePress = mentions[safeIdx] || normalizeMentionItem(DEFAULT_PRESS_MENTIONS[0], 0);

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
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header căn giữa */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <Award className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          <h2
            className="font-serif text-balance text-2xl font-bold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </h2>
          {subtitle && (
            <p className="mx-auto max-w-2xl text-pretty text-xs sm:text-sm" style={{ color: theme.subtitleColor }}>
              {subtitle}
            </p>
          )}
        </ScrollReveal>

        {/* Thanh Logo Masthead các Tờ Báo / Ấn Phẩm Chuyên Đề */}
        <StaggerContainer stagger={0.08} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {mentions.map((item, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <StaggerItem key={idx} className="h-full">
                <HoverLiftCard
                  liftY={3}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedIdx(idx);
                  }}
                  className="group relative flex h-full flex-col items-center justify-center rounded-2xl border px-4 py-3 text-center transition-all cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? theme.badgeBgColor : theme.cardBgColor,
                    borderColor: isSelected ? theme.accentColor : theme.cardBorderColor,
                    color: isSelected ? theme.badgeTextColor : theme.cardTitleColor,
                  }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá chuyên đề ${item.outlet || idx + 1}`}
                    onClick={() => removeCard(idx)}
                  />
                  <span className="agy-badge-float font-serif text-xs font-black tracking-[0.16em] uppercase sm:text-sm">
                    {item.outlet}
                  </span>
                  {item.issueDate && (
                    <span className="mt-1 text-[10px] font-medium leading-snug opacity-80">
                      {item.issueDate}
                    </span>
                  )}
                </HoverLiftCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <CanvasAddCardBar
          label="Thêm bài chuyên đề / trích dẫn báo chí"
          isEmpty={mentions.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />

        {/* Trang Tạp Chí Đôi (Editorial Spread): Nội dung chuyên sâu 7 cột + Ảnh tư liệu 5 cột */}
        {activePress && (
          <ScrollReveal
            direction="up"
            className="group grid grid-cols-1 overflow-hidden rounded-3xl border shadow-xl lg:grid-cols-12"
            style={{
              backgroundColor: theme.cardBgColor,
              borderColor: theme.cardBorderColor,
            }}
          >
            <div key={safeIdx} className="agy-tab-swap flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
              <div className="space-y-4">
                {/* Hàng Nhãn bình chọn & Ngày phát hành */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {activePress.verdictBadge && (
                    <span
                      className="agy-badge-float inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                      style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {activePress.verdictBadge}
                    </span>
                  )}
                  {activePress.issueDate && (
                    <span
                      className="agy-badge-float inline-flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: theme.cardTextColor }}
                    >
                      <Calendar className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                      {activePress.issueDate}
                    </span>
                  )}
                </div>

                {/* Tiêu đề bài báo / sự kiện */}
                {activePress.headline && (
                  <h3
                    className="font-serif text-xl font-extrabold leading-snug sm:text-2xl"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {activePress.headline}
                  </h3>
                )}

                {/* Trích dẫn Pull-Quote */}
                <div
                  className="rounded-2xl border-l-4 p-4"
                  style={{
                    borderColor: theme.accentColor,
                    backgroundColor: theme.isDarkBg
                      ? 'rgba(255,255,255,0.04)'
                      : 'rgba(180,83,9,0.06)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <Quote className="mt-0.5 h-5 w-5 shrink-0 opacity-60" style={{ color: theme.accentColor }} />
                    <blockquote
                      className="font-serif text-sm font-bold italic leading-relaxed sm:text-base"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {activePress.pullQuote}
                    </blockquote>
                  </div>
                </div>

                {activePress.criticNote && (
                  <p className="text-xs leading-relaxed sm:text-sm" style={{ color: theme.cardTextColor }}>
                    {activePress.criticNote}
                  </p>
                )}

                {/* Hộp 3 Thông tin Điểm nhấn Thực tế (Món tiêu biểu · Khung giờ sự kiện · Đặc quyền khách đặt trước) */}
                <div
                  className="grid grid-cols-1 gap-2.5 rounded-2xl border p-4 text-xs"
                  style={{ borderColor: theme.cardBorderColor }}
                >
                  {activePress.dishHighlight && (
                    <div className="flex items-start gap-2.5">
                      <Utensils className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                      <div>
                        <strong style={{ color: theme.cardTitleColor }}>Món & Trải nghiệm tiêu điểm: </strong>
                        <span style={{ color: theme.cardTextColor }}>{activePress.dishHighlight}</span>
                      </div>
                    </div>
                  )}
                  {activePress.eventSchedule && (
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                      <div>
                        <strong style={{ color: theme.cardTitleColor }}>Khung giờ & Lịch phục vụ: </strong>
                        <span style={{ color: theme.cardTextColor }}>{activePress.eventSchedule}</span>
                      </div>
                    </div>
                  )}
                  {activePress.guestPrivilege && (
                    <div className="flex items-start gap-2.5">
                      <Gift className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                      <div>
                        <strong style={{ color: theme.priceColor }}>Đặc quyền đặt trước: </strong>
                        <span style={{ color: theme.cardTitleColor }}>{activePress.guestPrivilege}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Chữ ký Ấn phẩm & Nút Đặt bàn */}
              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: theme.cardBorderColor }}
              >
                <span
                  className="font-serif text-xs font-black uppercase tracking-[0.2em] sm:text-sm"
                  style={{ color: theme.priceColor }}
                >
                  — {activePress.outlet}
                </span>

                {effectiveCtaLabel && (
                  <ShineButton
                    href={ctaHref}
                    onClick={handleAnchorClick}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm no-underline"
                    style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                  >
                    <span>{effectiveCtaLabel}</span>
                    <ArrowRight className="agy-arrow-slide h-3.5 w-3.5" />
                  </ShineButton>
                )}
              </div>
            </div>

            {/* Cột phải (5 cột): Ảnh tư liệu sắc nét kèm chú thích */}
            <div className="relative h-64 overflow-hidden bg-stone-900 sm:h-80 lg:col-span-5 lg:h-auto lg:min-h-[360px]">
              <ImageMaskReveal
                key={safeIdx}
                src={activePress.image}
                alt={activePress.headline || activePress.outlet}
                direction="right"
                hoverZoom
                className="absolute inset-0 h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="agy-caption-slide absolute inset-x-5 bottom-5 space-y-1 text-white">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
                  {activePress.outlet} · {safeIdx + 1}/{mentions.length}
                </span>
                <p className="line-clamp-2 font-serif text-sm font-bold leading-snug">
                  {activePress.dishHighlight || activePress.verdictBadge}
                </p>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
