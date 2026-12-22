import React from 'react';
import {
  Clock,
  Ticket,
  ArrowRight,
  MapPin,
  Mic2,
  Users,
  CalendarDays,
  Gift,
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
  HoverLiftCard,
  ShineButton,
} from '../../../components/motion/index.js';

const DEFAULT_EVENTS = [
  {
    day: '20',
    month: 'TH12',
    weekday: 'THỨ SÁU',
    time: '19:30 – 22:00',
    tag: 'Live Acoustic & Jazz',
    venue: 'Sảnh Ánh Nến & Sân Vườn',
    host: 'Ban nhạc Saxophone & Violin khách mời',
    seatStatus: 'Còn 06 bàn đẹp',
    title: 'Đêm Nhạc Jazz & Violin Dưới Ánh Nến',
    desc: 'Hòa mình vào giai điệu lãng mạn trực tiếp cùng thực đơn nướng than Binchotan và rượu vang Pháp.',
    perk: 'Miễn phụ thu âm nhạc · Tặng 01 ly vang đỏ cho bàn đặt trước từ 02 khách',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=500&q=80',
  },
  {
    day: '24',
    month: 'TH12',
    weekday: 'THỨ BA',
    time: '18:00 – 23:00',
    tag: 'Festive Gala Dinner',
    venue: 'Toàn bộ Sảnh Chính & Phòng VIP',
    host: 'Bếp trưởng Điều hành & Sommelier',
    seatStatus: 'Sắp kín chỗ',
    title: 'Dạ Tiệc Giáng Sinh Ấm Áp & Thực Đơn Âu 6 Món Đặc Biệt',
    desc: 'Set Menu lễ hội thượng hạng kết hợp Tôm hùm bông, Bò Wagyu và tráng miệng khúc cây thủ công.',
    perk: 'Tặng thiệp chúc mừng in tên riêng, ảnh chụp lấy liền & quà Giáng sinh tại bàn',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=80',
  },
  {
    day: '31',
    month: 'TH12',
    weekday: 'GIAO THỪA',
    time: '20:00 – 00:30',
    tag: 'Countdown Party',
    venue: 'Rooftop Sân Thượng & Wine Bar',
    host: 'Live Band & DJ Lounge',
    seatStatus: 'Đang mở đặt sớm',
    title: 'Tiệc Đếm Ngược Chào Năm Mới & Nghi Thức Champagne Toast',
    desc: 'Không gian thoáng đãng ngắm pháo hoa, tiệc Canapé hải sản tươi sống và hòa tấu nhạc sống sôi động.',
    perk: 'Tặng mỗi thực khách 01 ly Champagne Pháp nâng ly thời khắc 00:00',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=500&q=80',
  },
];

const NEW_EVENT_CARD = {
  day: '15',
  month: 'TH01',
  weekday: 'THỨ BẢY',
  time: '19:00 – 22:00',
  tag: 'Wine Night',
  venue: 'Hầm Rượu Vang & Sảnh Chính',
  host: 'Chuyên gia Rượu vang Sommelier',
  seatStatus: 'Đang nhận đặt bàn',
  title: 'Đêm Thưởng Thức Rượu Vang & Phô Mai Thủ Công',
  desc: 'Giao lưu cùng Sommelier và trải nghiệm 5 dòng vang tuyển chọn kết hợp món nướng.',
  perk: 'Ưu đãi 15% khi đăng ký giữ chỗ sớm qua Website',
  image:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80',
};

function resolveLegacyEvents(p = {}) {
  if (p.ev1Title !== undefined || p.ev2Title !== undefined || p.ev3Title !== undefined) {
    return [
      {
        day: p.ev1Day ?? DEFAULT_EVENTS[0].day,
        month: p.ev1Month ?? DEFAULT_EVENTS[0].month,
        time: p.ev1Time ?? DEFAULT_EVENTS[0].time,
        tag: p.ev1Tag ?? DEFAULT_EVENTS[0].tag,
        title: p.ev1Title ?? DEFAULT_EVENTS[0].title,
        desc: p.ev1Desc ?? DEFAULT_EVENTS[0].desc,
      },
      {
        day: p.ev2Day ?? DEFAULT_EVENTS[1].day,
        month: p.ev2Month ?? DEFAULT_EVENTS[1].month,
        time: p.ev2Time ?? DEFAULT_EVENTS[1].time,
        tag: p.ev2Tag ?? DEFAULT_EVENTS[1].tag,
        title: p.ev2Title ?? DEFAULT_EVENTS[1].title,
        desc: p.ev2Desc ?? DEFAULT_EVENTS[1].desc,
      },
      {
        day: p.ev3Day ?? DEFAULT_EVENTS[2].day,
        month: p.ev3Month ?? DEFAULT_EVENTS[2].month,
        time: p.ev3Time ?? DEFAULT_EVENTS[2].time,
        tag: p.ev3Tag ?? DEFAULT_EVENTS[2].tag,
        title: p.ev3Title ?? DEFAULT_EVENTS[2].title,
        desc: p.ev3Desc ?? DEFAULT_EVENTS[2].desc,
      },
    ].filter((ev) => ev.title);
  }
  return null;
}

function normalizeEventItem(item = {}, idx = 0) {
  const fallback = DEFAULT_EVENTS[idx % DEFAULT_EVENTS.length] || DEFAULT_EVENTS[0];
  return {
    ...item,
    day: item.day || fallback.day,
    month: item.month || fallback.month,
    weekday: item.weekday || fallback.weekday,
    time: item.time || fallback.time,
    tag: item.tag || fallback.tag,
    venue: item.venue || fallback.venue,
    host: item.host || fallback.host,
    seatStatus: item.seatStatus || fallback.seatStatus,
    title: item.title || fallback.title,
    desc: item.desc || fallback.desc,
    perk: item.perk || fallback.perk,
    image: item.image || fallback.image,
  };
}

export const NewsEventScheduleConfig = {
  type: 'NewsEventSchedule',
  category: '10_news',
  variantCode: '03 · Lịch sự kiện',
  iconName: 'CalendarDays',
  label: '03 · Lịch Sự Kiện, Đêm Nhạc & Tình Trạng Bàn Trống',
  isContainer: false,
  defaultProps: {
    sectionId: 'news',
    eyebrow: 'LỊCH SỰ KIỆN & ĐÊM NHẠC SẮP TỚI',
    heading: 'Chuỗi Đêm Tiệc Chủ Đề Tại {{business.name}}',
    subheading:
      'Đặt bàn trước qua website hoặc hotline {{business.phone}} để giữ vị trí đẹp nhất thưởng thức âm nhạc và ẩm thực.',
    events: DEFAULT_EVENTS,
    ctaLabel: 'Giữ Chỗ Ngay',
    ctaHref: '#booking',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn phụ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Lịch sự kiện', type: 'text' },
    { key: 'subheading', label: 'Mô tả ngắn', type: 'textarea' },
    {
      key: 'events',
      label: 'Danh sách Thẻ lịch sự kiện',
      type: 'cardList',
      itemLabel: 'Sự kiện',
      addLabel: 'Thêm sự kiện mới',
      titleKey: 'title',
      subtitleKey: 'time',
      imageKey: 'image',
      defaultItems: DEFAULT_EVENTS,
      defaultItem: NEW_EVENT_CARD,
      resolveInitial: resolveLegacyEvents,
      normalizeItem: normalizeEventItem,
      fields: [
        { key: 'day', label: 'Ngày (VD: 20)', type: 'text' },
        { key: 'month', label: 'Tháng (VD: TH12)', type: 'text' },
        { key: 'weekday', label: 'Thứ / Dịp (VD: THỨ SÁU)', type: 'text' },
        { key: 'time', label: 'Khung giờ (VD: 19:30 – 22:00)', type: 'text' },
        { key: 'tag', label: 'Nhãn chủ đề (VD: Live Acoustic)', type: 'text' },
        { key: 'venue', label: 'Không gian / Sảnh diễn ra', type: 'text' },
        { key: 'host', label: 'Nghệ sĩ biểu diễn / Khách mời', type: 'text' },
        { key: 'seatStatus', label: 'Tình trạng bàn (VD: Còn 06 bàn đẹp)', type: 'text' },
        { key: 'title', label: 'Tên sự kiện', type: 'text' },
        { key: 'desc', label: 'Chi tiết chương trình', type: 'textarea' },
        { key: 'perk', label: 'Quà tặng / Quyền lợi khách đặt trước', type: 'text' },
        { key: 'image', label: 'Ảnh không gian sự kiện', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt chỗ', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt chỗ', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong thẻ', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Mô tả trong thẻ', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút Đặt chỗ', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút Đặt chỗ', type: 'color', group: 'featuredButton' },
  ],
};

export default function NewsEventSchedule(props) {
  const {
    eyebrow = 'LỊCH SỰ KIỆN & ĐÊM NHẠC SẮP TỚI',
    heading = '',
    subheading = '',
    ctaLabel = 'Giữ Chỗ Ngay',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#ffffff',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'news');

  const { items: events, addCard, removeCard } = useCanvasCardList({
    propKey: 'events',
    resolvedProps: props,
    legacyBuilder: resolveLegacyEvents,
    defaultItems: DEFAULT_EVENTS,
    newItemTemplate: NEW_EVENT_CARD,
    normalizeItem: normalizeEventItem,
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
      <div className="mx-auto max-w-6xl space-y-9">
        {/* Header */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          <h2
            className="text-balance text-2xl font-extrabold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {String(heading || '').trim()}
          </h2>
          {subheading && (
            <p
              className="mx-auto max-w-2xl text-pretty text-xs sm:text-sm"
              style={{ color: theme.subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </ScrollReveal>

        {events.length > 0 && (
          <StaggerContainer stagger={0.11} className="space-y-4">
            {events.map((ev, idx) => (
              <StaggerItem key={idx}>
                <HoverLiftCard
                  as="article"
                  liftY={4}
                  className="group relative flex flex-col gap-5 rounded-3xl border p-5 shadow-md lg:flex-row lg:items-center lg:p-6"
                  style={{ backgroundColor: theme.cardBgColor, borderColor: theme.cardBorderColor }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá sự kiện "${ev.title || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />

                  {/* Cụm Lịch Ngày/Tháng + Ảnh Thumbnail Sự kiện */}
                  <div className="flex shrink-0 items-center gap-3.5 sm:gap-4">
                    <div
                      className="agy-badge-float flex h-24 w-20 shrink-0 flex-col items-center justify-center rounded-2xl px-2.5 text-center shadow-md"
                      style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                    >
                      {ev.weekday && (
                        <span className="text-[9px] font-extrabold uppercase tracking-widest opacity-90">
                          {ev.weekday}
                        </span>
                      )}
                      <span className="my-0.5 font-serif text-3xl font-black leading-none">
                        {ev.day}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider opacity-95">
                        {ev.month}
                      </span>
                    </div>

                    {ev.image && (
                      <div
                        className="h-24 min-w-0 flex-1 overflow-hidden rounded-2xl border sm:w-36 sm:flex-none"
                        style={{ borderColor: theme.cardBorderColor }}
                      >
                        <img
                          src={ev.image}
                          alt={ev.title}
                          className="agy-dish-img h-full w-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  {/* Nội dung chi tiết Sự kiện */}
                  <div className="min-w-0 flex-1 space-y-2">
                    {/* Hàng Metadata: Chủ đề · Khung giờ · Không gian · Nghệ sĩ */}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {ev.tag && (
                        <span
                          className="agy-badge-float inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold"
                          style={{
                            backgroundColor: `${theme.accentColor}22`,
                            color: theme.accentColor,
                          }}
                        >
                          <Ticket className="h-3 w-3" />
                          {ev.tag}
                        </span>
                      )}
                      {ev.time && (
                        <span
                          className="inline-flex items-center gap-1 font-semibold"
                          style={{ color: theme.cardTitleColor }}
                        >
                          <Clock className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                          {ev.time}
                        </span>
                      )}
                      {ev.venue && (
                        <span
                          className="inline-flex items-center gap-1 font-medium"
                          style={{ color: theme.cardTextColor }}
                        >
                          <MapPin className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                          {ev.venue}
                        </span>
                      )}
                      {ev.host && (
                        <span
                          className="inline-flex items-center gap-1 font-medium"
                          style={{ color: theme.cardTextColor }}
                        >
                          <Mic2 className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                          {ev.host}
                        </span>
                      )}
                    </div>

                    <h3
                      className="text-lg font-extrabold leading-snug sm:text-xl"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {ev.title}
                    </h3>

                    {ev.desc && (
                      <p
                        className="text-pretty text-xs leading-relaxed sm:text-sm"
                        style={{ color: theme.cardTextColor }}
                      >
                        {ev.desc}
                      </p>
                    )}

                    {ev.perk && (
                      <div
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold"
                        style={{
                          borderColor: theme.cardBorderColor,
                          color: theme.priceColor,
                        }}
                      >
                        <Gift className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                        <span>{ev.perk}</span>
                      </div>
                    )}
                  </div>

                  {/* Cột Trạng thái chỗ trống & Nút Giữ Chỗ */}
                  <div className="flex shrink-0 flex-row flex-wrap items-center justify-between gap-2.5 border-t pt-3 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0" style={{ borderColor: theme.cardBorderColor }}>
                    {ev.seatStatus && (
                      <span
                        className="agy-badge-float inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold"
                        style={{
                          borderColor: theme.accentColor,
                          color: theme.priceColor,
                        }}
                      >
                        <Users className="h-3 w-3" />
                        {ev.seatStatus}
                      </span>
                    )}

                    {ctaLabel && (
                      <ShineButton
                        href={ctaHref}
                        onClick={handleAnchorClick}
                        style={{
                          backgroundColor: theme.buttonBgColor,
                          color: theme.buttonTextColor,
                        }}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold shadow-md no-underline"
                      >
                        <span>{ctaLabel}</span>
                        <ArrowRight className="agy-arrow-slide h-3.5 w-3.5" />
                      </ShineButton>
                    )}
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <CanvasAddCardBar
          dark={theme.isDarkBg}
          label="Thêm thẻ lịch sự kiện"
          isEmpty={events.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
