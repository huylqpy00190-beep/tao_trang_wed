import React, { useState, useRef, useEffect } from 'react';
import { Clock, Users, Sparkles, CheckCircle2, Ticket, PhoneCall, Loader2 } from 'lucide-react';
import {
  resolveBlockColors,
  resolveSectionId,
  SECTION_SCROLL_MARGIN_TOP,
} from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  HoverLiftCard,
  ShineButton,
  withAlpha,
} from '../../../components/motion/index.js';

const LUNCH_SLOTS = ['11:00', '11:45', '12:30', '13:15'];
const DINNER_SLOTS = ['17:30', '18:15', '19:00 ★', '19:45', '20:30'];
const OCCASIONS = ['Sum họp gia đình', 'Hẹn hò lãng mạn', 'Sinh nhật / Kỷ niệm', 'Tiếp đãi đối tác'];

export const BookingConciergeSplitConfig = {
  type: 'BookingConciergeSplit',
  category: '09_booking',
  variantCode: '04 · Chọn Ca Giờ & Chỗ Ngồi',
  iconName: 'Clock',
  label: '04 · Đặt Bàn Tương Tác Chọn Khung Giờ, Dịp Tiệc & Khu Ngồi',
  isContainer: false,
  defaultProps: {
    sectionId: 'booking',
    eyebrow: 'CHỌN KHUNG GIỜ ĐÓN TIẾP TRỰC QUAN',
    heading: 'Giữ khung giờ đẹp & vị trí ngồi ưng ý tại {{business.name}}',
    subtitle:
      'Chạm chọn nhanh số khách, ca giờ còn trống và dịp gặp gỡ để Lễ tân chuẩn bị bàn chu đáo trước khi bạn đến.',
    seatingZones: 'Sảnh Chính Ấm Cúng | Vườn Sân Thượng Thoáng Mát | Phòng VIP Khép Kín | Quầy Chef Bar',
    conciergePerk: 'Giữ bàn miễn phí 15 phút · Tặng trà thảo mộc chào mừng & setup hoa tươi cho tiệc kỷ niệm',
    hotline: '{{business.phone}}',
    submitLabel: 'Xác nhận giữ khung giờ này',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề khối chọn ca giờ', type: 'text' },
    { key: 'subtitle', label: 'Mô tả hướng dẫn', type: 'textarea' },
    {
      key: 'seatingZones',
      label: 'Các khu vực chỗ ngồi (ngăn cách bằng dấu |)',
      type: 'textarea',
    },
    { key: 'conciergePerk', label: 'Đặc quyền khi đặt khung giờ trước', type: 'text' },
    { key: 'hotline', label: 'Hotline Lễ tân hỗ trợ nhanh', type: 'text' },
    { key: 'submitLabel', label: 'Nhãn nút Xác nhận giữ chỗ', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền bảng chọn ca giờ', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền bảng chọn ca giờ', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút xác nhận', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút xác nhận', type: 'color', group: 'featuredButton' },
  ],
};

export default function BookingConciergeSplit(props) {
  const {
    eyebrow = '',
    heading = '',
    subtitle,
    subheading,
    seatingZones = 'Sảnh Chính Ấm Cúng | Vườn Sân Thượng Thoáng Mát | Phòng VIP Khép Kín | Quầy Chef Bar',
    conciergePerk,
    perk1,
    perk2,
    hotline = '{{business.phone}}',
    submitLabel = 'Xác nhận giữ khung giờ này',
    sectionId,
  } = props;

  const effectiveSubtitle =
    subtitle ||
    subheading ||
    'Chạm chọn nhanh số khách, ca giờ còn trống và dịp gặp gỡ để Lễ tân chuẩn bị bàn chu đáo trước khi bạn đến.';
  const effectiveConciergePerk =
    conciergePerk ||
    [perk1, perk2].filter(Boolean).join(' · ') ||
    'Giữ bàn miễn phí 15 phút · Tặng trà thảo mộc chào mừng & setup hoa tươi cho tiệc kỷ niệm';

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'booking');

  const zones = String(seatingZones || '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  const [guests, setGuests] = useState(4);
  const [selectedSlot, setSelectedSlot] = useState('19:00 ★');
  const [selectedZone, setSelectedZone] = useState(zones[0] || 'Sảnh Chính');
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    };
  }, []);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    submitTimerRef.current = setTimeout(() => {
      setSubmitting(false);
      setConfirmed(true);
    }, 480);
  };

  const inputGlowVars = {
    '--input-accent': theme.accentColor,
    '--input-glow': withAlpha(theme.accentColor, 0.24),
  };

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
      <div className="mx-auto max-w-7xl space-y-8" style={inputGlowVars}>
        {/* Header */}
        <ScrollReveal direction="up" className="max-w-3xl space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <Clock className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          <h2
            className="font-serif text-balance text-2xl font-bold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </h2>
          {effectiveSubtitle && (
            <p className="text-sm sm:text-base" style={{ color: theme.subtitleColor }}>
              {effectiveSubtitle}
            </p>
          )}
        </ScrollReveal>

        {/* Giao diện Chọn Ca Giờ Trực Quan (8 cột) + Vé Tóm Tắt Đặt Chỗ (4 cột) */}
        <form onSubmit={handleConfirm} className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          <ScrollReveal
            direction="left"
            className="space-y-6 rounded-3xl border p-6 shadow-xl sm:p-8 lg:col-span-8"
            style={{
              backgroundColor: theme.cardBgColor,
              borderColor: theme.cardBorderColor,
            }}
          >
            {/* Bước 1: Số lượng khách & Dịp tiệc */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.cardTitleColor }}>
                  <Users className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                  <span>01 · Số lượng khách</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[2, 4, 6, 8, 12, 20].map((num) => {
                    const active = guests === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuests(num)}
                        className="rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer"
                        style={{
                          borderColor: active ? theme.accentColor : theme.cardBorderColor,
                          backgroundColor: active ? theme.badgeBgColor : 'transparent',
                          color: active ? theme.badgeTextColor : theme.cardTitleColor,
                        }}
                      >
                        {num === 20 ? '20+ khách' : `${num} khách`}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.cardTitleColor }}>
                  <Sparkles className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                  <span>02 · Dịp gặp gỡ</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((occ) => {
                    const active = occasion === occ;
                    return (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setOccasion(occ)}
                        className="rounded-xl border px-3 py-2 text-xs font-bold transition-all cursor-pointer"
                        style={{
                          borderColor: active ? theme.accentColor : theme.cardBorderColor,
                          backgroundColor: active ? theme.badgeBgColor : 'transparent',
                          color: active ? theme.badgeTextColor : theme.cardTextColor,
                        }}
                      >
                        {occ}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bước 2: Chọn Ca Giờ Còn Bàn */}
            <div className="space-y-3 border-t pt-5" style={{ borderColor: theme.cardBorderColor }}>
              <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.cardTitleColor }}>
                03 · Chọn khung giờ đón khách (Ca Trưa & Ca Tối)
              </div>
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-16 text-[11px] font-bold" style={{ color: theme.cardTextColor }}>
                    Ca Trưa:
                  </span>
                  {LUNCH_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className="rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition-all cursor-pointer"
                        style={{
                          borderColor: active ? theme.accentColor : theme.cardBorderColor,
                          backgroundColor: active ? theme.buttonBgColor : 'transparent',
                          color: active ? theme.buttonTextColor : theme.cardTitleColor,
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-16 text-[11px] font-bold" style={{ color: theme.cardTextColor }}>
                    Ca Tối:
                  </span>
                  {DINNER_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className="rounded-xl border px-3.5 py-2 font-mono text-xs font-bold transition-all cursor-pointer"
                        style={{
                          borderColor: active ? theme.accentColor : theme.cardBorderColor,
                          backgroundColor: active ? theme.buttonBgColor : 'transparent',
                          color: active ? theme.buttonTextColor : theme.cardTitleColor,
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bước 3: Chọn khu vực ngồi */}
            {zones.length > 0 && (
              <div className="space-y-2.5 border-t pt-5" style={{ borderColor: theme.cardBorderColor }}>
                <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.cardTitleColor }}>
                  04 · Vị trí bàn ưu tiên
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {zones.map((z) => {
                    const active = selectedZone === z;
                    return (
                      <button
                        key={z}
                        type="button"
                        onClick={() => setSelectedZone(z)}
                        className="flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs font-bold transition-all cursor-pointer"
                        style={{
                          borderColor: active ? theme.accentColor : theme.cardBorderColor,
                          backgroundColor: active ? theme.badgeBgColor : 'transparent',
                          color: active ? theme.badgeTextColor : theme.cardTitleColor,
                        }}
                      >
                        <span>{z}</span>
                        {active && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Thông tin liên hệ nhanh */}
            <div className="grid grid-cols-1 gap-3 border-t pt-5 sm:grid-cols-2" style={{ borderColor: theme.cardBorderColor }}>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Quý danh người đặt bàn *"
                className="agy-input-glow w-full rounded-xl border bg-transparent px-4 py-3 text-xs font-semibold sm:text-sm"
                style={{ borderColor: theme.cardBorderColor, color: theme.cardTitleColor }}
              />
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Số điện thoại nhận mã bàn *"
                className="agy-input-glow w-full rounded-xl border bg-transparent px-4 py-3 text-xs font-semibold sm:text-sm"
                style={{ borderColor: theme.cardBorderColor, color: theme.cardTitleColor }}
              />
            </div>
          </ScrollReveal>

          {/* Cột phải: Thẻ Vé Tóm Tắt Giữ Chỗ Trực Tiếp (Live Boarding Pass Ticket) */}
          <ScrollReveal direction="right" className="lg:col-span-4">
            <HoverLiftCard
              liftY={4}
              className="agy-featured-shimmer rounded-3xl border-2 p-6 shadow-2xl sm:p-7"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.accentColor,
                '--featured-glow': theme.accentColor,
              }}
            >
              <div className="flex items-center justify-between border-b border-dashed pb-4" style={{ borderColor: theme.cardBorderColor }}>
                <div className="flex items-center gap-2">
                  <Ticket className="agy-icon-micro h-5 w-5" style={{ color: theme.accentColor }} />
                  <span className="text-xs font-extrabold uppercase tracking-widest" style={{ color: theme.priceColor }}>
                    Phiếu giữ bàn nhanh
                  </span>
                </div>
                <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold" style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}>
                  Còn chỗ
                </span>
              </div>

              <div className="space-y-3.5 py-5 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span style={{ color: theme.cardTextColor }}>Khung giờ chọn:</span>
                  <span className="font-mono font-black" style={{ color: theme.priceColor }}>
                    {selectedSlot}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: theme.cardTextColor }}>Số lượng khách:</span>
                  <span className="font-bold" style={{ color: theme.cardTitleColor }}>
                    {guests === 20 ? '20+ khách' : `${guests} khách`}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span style={{ color: theme.cardTextColor }}>Khu vực ngồi:</span>
                  <span className="text-right font-bold" style={{ color: theme.cardTitleColor }}>
                    {selectedZone}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span style={{ color: theme.cardTextColor }}>Dịp gặp gỡ:</span>
                  <span className="text-right font-semibold" style={{ color: theme.cardTitleColor }}>
                    {occasion}
                  </span>
                </div>
              </div>

              {effectiveConciergePerk && (
                <div
                  className="mb-5 rounded-2xl border p-3.5 text-xs leading-relaxed"
                  style={{
                    borderColor: theme.cardBorderColor,
                    color: theme.cardTextColor,
                  }}
                >
                  ★ {effectiveConciergePerk}
                </div>
              )}

              {confirmed ? (
                <div
                  className="agy-tab-swap space-y-2.5 rounded-2xl p-4 text-center text-xs font-bold sm:text-sm"
                  style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Đã giữ khung giờ {selectedSlot}!</span>
                  </div>
                  <div className="text-[11px] font-medium opacity-90">
                    Lễ tân sẽ liên hệ {customerName || `${guests} khách`} để xác nhận ngay.
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="mt-1 inline-block rounded-lg border border-current/30 px-3 py-1 text-[11px] font-bold opacity-90 hover:opacity-100 cursor-pointer"
                  >
                    Đổi khung giờ khác
                  </button>
                </div>
              ) : (
                <ShineButton
                  as="button"
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold shadow-lg disabled:opacity-80 cursor-pointer"
                  style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Đang khóa khung giờ...</span>
                    </>
                  ) : (
                    <span>{submitLabel}</span>
                  )}
                </ShineButton>
              )}

              {hotline && (
                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs" style={{ color: theme.cardTextColor }}>
                  <PhoneCall className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                  <span>Đoàn lớn gọi nhanh:</span>
                  <strong style={{ color: theme.cardTitleColor }}>{hotline}</strong>
                </div>
              )}
            </HoverLiftCard>
          </ScrollReveal>
        </form>
      </div>
    </section>
  );
}
