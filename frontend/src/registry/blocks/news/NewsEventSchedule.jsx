import React from 'react';
import { Clock, Ticket, ArrowUpRight } from 'lucide-react';

function isDarkHex(hex = '') {
  const clean = String(hex).replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

export const NewsEventScheduleConfig = {
  type: 'NewsEventSchedule',
  category: '09_news',
  variantCode: '03 · Lịch sự kiện',
  iconName: 'CalendarDays',
  label: '03 · Lịch Sự Kiện & Đêm Nhạc Sắp Diễn Ra',
  isContainer: false,
  defaultProps: {
    eyebrow: 'LỊCH SỰ KIỆN & ĐÊM NHẠC',
    heading: ' Chuỗi Đêm Tiệc Chủ Đề Tại {{business.name}}',
    subheading:
      'Đặt bàn trước qua hotline {{business.phone}} để giữ vị trí đẹp nhất thưởng thức âm nhạc và ẩm thực.',
    ev1Day: '20',
    ev1Month: 'TH12',
    ev1Time: '19:30 – 22:00',
    ev1Tag: 'Live Acoustic',
    ev1Title: 'Đêm Nhạc Jazz & Violin Dưới Ánh Nến',
    ev1Desc: 'Tặng kèm 01 ly vang đỏ tuyển chọn cho bàn đặt trước từ 02 khách trở lên.',
    ev2Day: '24',
    ev2Month: 'TH12',
    ev2Time: '18:00 – 23:00',
    ev2Tag: 'Gala Dinner',
    ev2Title: 'Dạ Tiệc Giáng Sinh Ấm Áp & Thực Đơn Âu Đặc Biệt',
    ev2Desc: 'Set Menu lễ hội 6 món thượng hạng kèm tráng miệng thủ công và quà tặng tại bàn.',
    ev3Day: '31',
    ev3Month: 'TH12',
    ev3Time: '20:00 – 00:30',
    ev3Tag: 'Countdown Party',
    ev3Title: 'Tiệc Đếm Ngược Chào Năm Mới & Champagne Toast',
    ev3Desc: 'Không gian sang trọng, hòa tấu nhạc sống và nghi thức nâng ly đón khoảnh khắc giao thừa.',
    ctaLabel: 'Giữ Chỗ Ngay',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'eyebrow', label: 'Nhãn phụ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Lịch sự kiện', type: 'text' },
    { key: 'subheading', label: 'Mô tả ngắn', type: 'textarea' },
    { key: 'ev1Day', label: 'Sự kiện 1 · Ngày (VD: 20)', type: 'text' },
    { key: 'ev1Month', label: 'Sự kiện 1 · Tháng (VD: TH12)', type: 'text' },
    { key: 'ev1Time', label: 'Sự kiện 1 · Khung giờ', type: 'text' },
    { key: 'ev1Tag', label: 'Sự kiện 1 · Nhãn chủ đề', type: 'text' },
    { key: 'ev1Title', label: 'Sự kiện 1 · Tên sự kiện', type: 'text' },
    { key: 'ev1Desc', label: 'Sự kiện 1 · Chi tiết ưu đãi', type: 'textarea' },
    { key: 'ev2Day', label: 'Sự kiện 2 · Ngày (VD: 24)', type: 'text' },
    { key: 'ev2Month', label: 'Sự kiện 2 · Tháng (VD: TH12)', type: 'text' },
    { key: 'ev2Time', label: 'Sự kiện 2 · Khung giờ', type: 'text' },
    { key: 'ev2Tag', label: 'Sự kiện 2 · Nhãn chủ đề', type: 'text' },
    { key: 'ev2Title', label: 'Sự kiện 2 · Tên sự kiện', type: 'text' },
    { key: 'ev2Desc', label: 'Sự kiện 2 · Chi tiết ưu đãi', type: 'textarea' },
    { key: 'ev3Day', label: 'Sự kiện 3 · Ngày (VD: 31)', type: 'text' },
    { key: 'ev3Month', label: 'Sự kiện 3 · Tháng (VD: TH12)', type: 'text' },
    { key: 'ev3Time', label: 'Sự kiện 3 · Khung giờ', type: 'text' },
    { key: 'ev3Tag', label: 'Sự kiện 3 · Nhãn chủ đề', type: 'text' },
    { key: 'ev3Title', label: 'Sự kiện 3 · Tên sự kiện', type: 'text' },
    { key: 'ev3Desc', label: 'Sự kiện 3 · Chi tiết ưu đãi', type: 'textarea' },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt chỗ', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
  ],
};

export default function NewsEventSchedule({
  eyebrow = 'LỊCH SỰ KIỆN & ĐÊM NHẠC',
  heading = '',
  subheading = '',
  ev1Day = '20',
  ev1Month = 'TH12',
  ev1Time = '',
  ev1Tag = '',
  ev1Title = '',
  ev1Desc = '',
  ev2Day = '24',
  ev2Month = 'TH12',
  ev2Time = '',
  ev2Tag = '',
  ev2Title = '',
  ev2Desc = '',
  ev3Day = '31',
  ev3Month = 'TH12',
  ev3Time = '',
  ev3Tag = '',
  ev3Title = '',
  ev3Desc = '',
  ctaLabel = 'Giữ Chỗ Ngay',
  accentColor = '#f59e0b',
  backgroundColor = '#0f172a',
}) {
  const darkBg = isDarkHex(backgroundColor);

  const events = [
    { day: ev1Day, month: ev1Month, time: ev1Time, tag: ev1Tag, title: ev1Title, desc: ev1Desc },
    { day: ev2Day, month: ev2Month, time: ev2Time, tag: ev2Tag, title: ev2Title, desc: ev2Desc },
    { day: ev3Day, month: ev3Month, time: ev3Time, tag: ev3Tag, title: ev3Title, desc: ev3Desc },
  ].filter((ev) => ev.title);

  return (
    <section id="events" className="w-full px-6 py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          {eyebrow && (
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              {eyebrow}
            </span>
          )}
          <h2
            className={`mt-2 text-2xl font-extrabold sm:text-4xl ${
              darkBg ? 'text-white' : 'text-slate-900'
            }`}
          >
            {heading.trim()}
          </h2>
          {subheading && (
            <p
              className={`mx-auto mt-3 max-w-2xl text-xs sm:text-sm ${
                darkBg ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {subheading}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {events.map((ev, idx) => (
            <div
              key={idx}
              className={`flex flex-col gap-5 rounded-3xl border p-5 transition-all sm:flex-row sm:items-center sm:p-6 ${
                darkBg
                  ? 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/[0.08]'
                  : 'border-slate-200 bg-white shadow-sm hover:shadow-md'
              }`}
            >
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
                      className={`inline-flex items-center gap-1 font-medium ${
                        darkBg ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" style={{ color: accentColor }} />
                      {ev.time}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-2 text-lg font-extrabold leading-snug ${
                    darkBg ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {ev.title}
                </h3>

                {ev.desc && (
                  <p
                    className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                      darkBg ? 'text-slate-400' : 'text-slate-600'
                    }`}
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
                      color: darkBg ? '#ffffff' : accentColor,
                      backgroundColor: darkBg ? `${accentColor}26` : 'transparent',
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-opacity hover:opacity-85 no-underline"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
