import React, { useState } from 'react';
import { CalendarCheck2, CheckCircle2 } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';


export const BookingTableFormConfig = {
  type: 'BookingTableForm',
  category: '09_booking',
  variantCode: '01 · Form Đặt bàn',
  iconName: 'CalendarDays',
  label: '01 · Biểu Mẫu Đặt Bàn Trực Tuyến',
  isContainer: false,
  defaultProps: {
    sectionId: 'booking',
    heading: 'Đặt Bàn Giữ Chỗ Tại {{business.name}}',
    subheading: 'Điền thông tin bên dưới để lễ tân giữ vị trí bàn đẹp nhất cho bạn hoặc gọi trực tiếp {{business.phone}}.',
    submitLabel: 'Xác Nhận Đặt Bàn Ngay',
    accentColor: '#d97706',
    backgroundColor: '#fffbeb',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề Form đặt bàn', type: 'text' },
    { key: 'subheading', label: 'Hướng dẫn đặt bàn', type: 'textarea' },
    { key: 'submitLabel', label: 'Nhãn nút Gửi yêu cầu', type: 'text' },
    { key: 'accentColor', label: 'Màu nút Đặt bàn', type: 'color' },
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
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function BookingTableForm({
    heading = '',
    subheading = '',
    submitLabel = 'Xác Nhận Đặt Bàn Ngay',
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
  }) {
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
    { accentColor: '#d97706', backgroundColor: '#fffbeb', textColor: '#0f172a' }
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
  const __sectionId = resolveSectionId(sectionId, 'booking');

  const [submitted, setSubmitted] = useState(false);

  return (
    <section id={__sectionId} className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-3xl rounded-3xl border p-5 shadow-xl sm:p-10" style={{ backgroundColor: cardBgColor, borderColor: cardBorderColor }}>
        <div className="mb-6 text-center sm:mb-8">
          <div
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-white"
            style={{ backgroundColor: accentColor }}
          >
            <CalendarCheck2 className="h-6 w-6" />
          </div>
          <h2 className="text-balance text-2xl font-extrabold sm:text-3xl" style={{ color: cardTitleColor }}>{heading}</h2>
          {subheading && <p className="mt-2 text-pretty text-xs opacity-75 sm:text-sm" style={{ color: cardTextColor }}>{subheading}</p>}
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h3 className="mt-2 text-base font-bold text-emerald-900">Đã ghi nhận yêu cầu đặt bàn!</h3>
            <p className="mt-1 text-xs text-emerald-700">
              Lễ tân sẽ liên hệ xác nhận với quý khách trong vòng 5 phút.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              Đặt thêm bàn khác
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <input
              type="text"
              required
              placeholder="Họ và tên quý khách *"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="tel"
              required
              placeholder="Số điện thoại liên hệ *"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <input
              type="date"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <select className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:outline-none">
              <option>18:30 — Bữa tối sớm</option>
              <option>19:30 — Khung giờ chính</option>
              <option>20:30 — Bữa tối muộn</option>
              <option>12:00 — Bữa trưa</option>
            </select>
            <select className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:outline-none">
              <option>02 Khách (Bàn đôi)</option>
              <option>04 Khách (Gia đình)</option>
              <option>06 – 10 Khách (Nhóm bạn)</option>
              <option>Phòng VIP Riêng (10+ Khách)</option>
            </select>
            <input
              type="text"
              placeholder="Ghi chú (Sinh nhật, ghế trẻ em, ăn chay...)"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
            />

            <button
              type="submit"
              style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
              className="mt-2 rounded-xl py-3.5 text-sm font-bold shadow-lg transition-opacity hover:opacity-95 sm:col-span-2 cursor-pointer"
            >
              {submitLabel}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
