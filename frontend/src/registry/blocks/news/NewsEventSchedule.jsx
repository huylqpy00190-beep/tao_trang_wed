import React from 'react';
import { Clock, Ticket, ArrowUpRight } from 'lucide-react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';


function isDarkHex(hex = '') {
  const clean = String(hex).replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

const DEFAULT_EVENTS = [
  {
    day: '20',
    month: 'TH12',
    time: '19:30 – 22:00',
    tag: 'Live Acoustic',
    title: 'Đêm Nhạc Jazz & Violin Dưới Ánh Nến',
    desc: 'Tặng kèm 01 ly vang đỏ tuyển chọn cho bàn đặt trước từ 02 khách trở lên.',
  },
  {
    day: '24',
    month: 'TH12',
    time: '18:00 – 23:00',
    tag: 'Gala Dinner',
    title: 'Dạ Tiệc Giáng Sinh Ấm Áp & Thực Đơn Âu Đặc Biệt',
    desc: 'Set Menu lễ hội 6 món thượng hạng kèm tráng miệng thủ công và quà tặng tại bàn.',
  },
  {
    day: '31',
    month: 'TH12',
    time: '20:00 – 00:30',
    tag: 'Countdown Party',
    title: 'Tiệc Đếm Ngược Chào Năm Mới & Champagne Toast',
    desc: 'Không gian sang trọng, hòa tấu nhạc sống và nghi thức nâng ly đón khoảnh khắc giao thừa.',
  },
];

const NEW_EVENT_CARD = {
  day: '15',
  month: 'TH01',
  time: '19:00 – 22:00',
  tag: 'Wine Night',
  title: 'Đêm Thưởng Thức Rượu Vang & Phô Mai Thủ Công',
  desc: 'Giao lưu cùng Sommelier và trải nghiệm 5 dòng vang tuyển chọn.',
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

export const NewsEventScheduleConfig = {
  type: 'NewsEventSchedule',
  category: '10_news',
  variantCode: '03 · Lịch sự kiện',
  iconName: 'CalendarDays',
  label: '03 · Lịch Sự Kiện & Đêm Nhạc Sắp Diễn Ra',
  isContainer: false,
  defaultProps: {
    sectionId: 'news',
    eyebrow: 'LỊCH SỰ KIỆN & ĐÊM NHẠC',
    heading: 'Chuỗi Đêm Tiệc Chủ Đề Tại {{business.name}}',
    subheading:
      'Đặt bàn trước qua hotline {{business.phone}} để giữ vị trí đẹp nhất thưởng thức âm nhạc và ẩm thực.',
    events: DEFAULT_EVENTS,
    ctaLabel: 'Giữ Chỗ Ngay',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn phụ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Lịch sự kiện', type: 'text' },
    { key: 'subheading', label: 'Mô tả ngắn', type: 'textarea' },
    {
      key: 'events',
      label: 'Danh sách Thẻ sự kiện',
      type: 'cardList',
      itemLabel: 'Sự kiện',
      addLabel: 'Thêm thẻ',
      titleKey: 'title',
      subtitleKey: 'time',
      defaultItems: DEFAULT_EVENTS,
      defaultItem: NEW_EVENT_CARD,
      resolveInitial: resolveLegacyEvents,
      fields: [
        { key: 'day', label: 'Ngày (VD: 20)', type: 'text' },
        { key: 'month', label: 'Tháng (VD: TH12)', type: 'text' },
        { key: 'time', label: 'Khung giờ (VD: 19:30 – 22:00)', type: 'text' },
        { key: 'tag', label: 'Nhãn chủ đề (VD: Live Acoustic)', type: 'text' },
        { key: 'title', label: 'Tên sự kiện', type: 'text' },
        { key: 'desc', label: 'Chi tiết chương trình & ưu đãi', type: 'textarea' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt chỗ', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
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

export default function NewsEventSchedule(props) {
  let {
    eyebrow = 'LỊCH SỰ KIỆN & ĐÊM NHẠC',
    heading = '',
    subheading = '',
    ctaLabel = 'Giữ Chỗ Ngay',
    accentColor,
    backgroundColor,
    sectionId,
    primaryColor,
    bgColor,
    textColor,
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
    { accentColor: '#f59e0b', backgroundColor: '#0f172a', darkCardBgColor: '#1e293b' }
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


  const darkBg = isDarkHex(backgroundColor);
  const effectiveTextColor = __theme.textColor;

  const { items: events, addCard, removeCard } = useCanvasCardList({
    propKey: 'events',
    resolvedProps: props,
    legacyBuilder: resolveLegacyEvents,
    defaultItems: DEFAULT_EVENTS,
    newItemTemplate: NEW_EVENT_CARD,
  });

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center sm:mb-10">
          {eyebrow && (
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              {eyebrow}
            </span>
          )}
          <h2
            className="mt-2 text-balance text-2xl font-extrabold sm:text-4xl"
            style={{ color: titleColor }}
          >
            {String(heading || '').trim()}
          </h2>
          {subheading && (
            <p
              className="mx-auto mt-3 max-w-2xl text-pretty text-xs opacity-80 sm:text-sm"
              style={{ color: subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </div>

        {events.length > 0 && (
          <div className="space-y-4">
            {events.map((ev, idx) => (
              <div
                key={idx}
                className="relative flex flex-col gap-5 rounded-3xl border p-5 shadow-sm transition-all sm:flex-row sm:items-center sm:p-6" style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}
              >
                <CanvasCardDeleteButton
                  title={`Xoá sự kiện "${ev.title || idx + 1}"`}
                  onClick={() => removeCard(idx)}
                />

                {/* Hộp Ngày & Tháng */}
                <div
                  className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl text-white shadow-md"
                  style={{ backgroundColor: accentColor }}
                >
                  <span className="text-2xl font-black leading-none">{ev.day}</span>
                  <span className="mt-1 text-[11px] font-bold uppercase tracking-wider opacity-95">
                    {ev.month}
                  </span>
                </div>

                {/* Nội dung Sự kiện */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    {ev.tag && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold"
                        style={{
                          backgroundColor: `${accentColor}22`,
                          color: accentColor,
                        }}
                      >
                        <Ticket className="h-3 w-3" />
                        {ev.tag}
                      </span>
                    )}
                    {ev.time && (
                      <span
                        className="inline-flex items-center gap-1 font-medium opacity-75"
                        style={{ color: cardTextColor }}
                      >
                        <Clock className="h-3.5 w-3.5" style={{ color: accentColor }} />
                        {ev.time}
                      </span>
                    )}
                  </div>

                  <h3
                    className="mt-2 text-lg font-extrabold leading-snug"
                    style={{ color: cardTitleColor }}
                  >
                    {ev.title}
                  </h3>

                  {ev.desc && (
                    <p
                      className="mt-1 text-pretty text-xs leading-relaxed opacity-75 sm:text-sm"
                      style={{ color: cardTextColor }}
                    >
                      {ev.desc}
                    </p>
                  )}
                </div>

                {/* Nút Đặt chỗ sự kiện */}
                {ctaLabel && (
                  <div className="shrink-0">
                    <a
                      href="#booking"
                      style={{
                        borderColor: accentColor,
                        color: cardTitleColor,
                        backgroundColor: darkBg ? `${accentColor}26` : 'transparent',
                      }}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2.5 text-xs font-bold transition-opacity hover:opacity-85 no-underline"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          dark={darkBg}
          label="Thêm thẻ sự kiện"
          isEmpty={events.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
