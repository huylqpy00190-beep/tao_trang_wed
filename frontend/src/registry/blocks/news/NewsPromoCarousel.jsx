import React, { useState } from 'react';
import { Ticket, Copy, Check, Clock, Users, MapPin, Gift, ArrowRight } from 'lucide-react';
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

const DEFAULT_VOUCHERS = [
  {
    discountBig: 'GIẢM 15%',
    stubSub: 'TỔNG HÓA ĐƠN',
    title: 'Ưu đãi Đặt bàn Trưa Thứ 2 – Thứ 6 cho nhóm từ 4 khách',
    condition:
      'Áp dụng khung giờ 11:00 – 14:00 · Không giới hạn món hải sản bơi sống tại bể & tặng kèm tráng miệng theo mùa.',
    expiry: '11:00 – 14:00 (Thứ 2 – Thứ 6) · Còn 18 vé tuần này',
    audience: 'Nhóm từ 4 khách',
    locationTag: 'Toàn hệ thống chi nhánh',
    code: 'TRUABIEN15',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80',
  },
  {
    discountBig: 'TẶNG VANG',
    stubSub: 'TRỊ GIÁ 890K',
    title: 'Tiệc Sinh Nhật & Kỷ Niệm — Tặng Vang Chile hoặc Hoa Tươi Bàn Tiệc',
    condition:
      'Tặng 01 chai Vang Trắng/Đỏ nhập khẩu hoặc gói setup nến, hoa tươi & bánh kem thủ công khi đặt bàn trước 24 giờ.',
    expiry: 'Áp dụng cả tuần · Đặt trước tối thiểu 24h',
    audience: 'Tiệc Sinh nhật & Kỷ niệm',
    locationTag: 'Sảnh chính · Sân vườn · Phòng VIP',
    code: 'SINHNHATVIP',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
  },
  {
    discountBig: '0Đ PHÒNG',
    stubSub: 'MIỄN PHỤ THU VIP',
    title: 'Đặc Quyền Tiệc Doanh Nghiệp — Miễn 100% Phí Phòng VIP Khép Kín',
    condition:
      'Miễn phí 3 giờ sử dụng phòng riêng cách âm, màn chiếu LED, âm thanh hội nghị và hỗ trợ xuất hóa đơn VAT điện tử.',
    expiry: 'Giới hạn 10 đoàn/tuần · Giữ phòng sớm',
    audience: 'Đoàn từ 08 – 30 khách',
    locationTag: 'Hệ thống 06 Phòng VIP riêng',
    code: 'PHONGVIP0D',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
  },
  {
    discountBig: 'MUA 1 TẶNG 1',
    stubSub: 'SUNSET & JAZZ',
    title: 'Đêm Nhạc Acoustic & Sunset Cocktail Thứ Tư — Thứ Sáu Hàng Tuần',
    condition:
      'Mua 1 tặng 1 toàn bộ danh mục Signature Cocktail, Mocktail thảo mộc & Vang ly khi thưởng thức nhạc sống buổi tối.',
    expiry: '17:30 – 20:30 (Thứ 4 & Thứ 6 hàng tuần)',
    audience: 'Cặp đôi & Nhóm bạn',
    locationTag: 'Khu Sân vườn & Wine Bar',
    code: 'SUNSETVIP',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80',
  },
];

const NEW_VOUCHER = {
  discountBig: 'GIẢM 20%',
  stubSub: 'ƯU ĐÃI ĐẶT BÀN',
  title: 'Tên chương trình khuyến mãi & sự kiện đặc biệt',
  condition: 'Điều kiện áp dụng và quà tặng đi kèm dành cho thực khách đặt bàn trước qua website.',
  expiry: 'Áp dụng trong tháng này · Số lượng giới hạn',
  audience: 'Mọi khung giờ đặt trước',
  locationTag: 'Áp dụng tại nhà hàng',
  code: 'UUDAI20',
  image:
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
};

/**
 * Chuẩn hóa đầy đủ dữ liệu Vé Voucher cho cả schema hiện tại và schema cũ đã lưu trong MySQL
 * (discountBadge -> discountBig, desc -> condition, validUntil -> expiry, promoCode -> code)
 */
function normalizeVoucherItem(item = {}, idx = 0) {
  const fallback = DEFAULT_VOUCHERS[idx % DEFAULT_VOUCHERS.length] || DEFAULT_VOUCHERS[0];
  return {
    ...item,
    discountBig: item.discountBig || item.discountBadge || fallback.discountBig,
    stubSub: item.stubSub || 'ƯU ĐÃI ĐẶT BÀN',
    title: item.title || fallback.title,
    condition: item.condition || item.desc || fallback.condition,
    expiry: item.expiry || item.validUntil || fallback.expiry,
    audience: item.audience || fallback.audience,
    locationTag: item.locationTag || fallback.locationTag,
    code: item.code || item.promoCode || fallback.code,
    image: item.image || fallback.image,
  };
}

export const NewsPromoCarouselConfig = {
  type: 'NewsPromoCarousel',
  category: '10_news',
  variantCode: '05 · Vé Voucher Răng Cưa',
  iconName: 'Ticket',
  label: '05 · Bộ Vé Voucher Ưu Đãi Răng Cưa & Sao Chép Mã Giảm Giá',
  isContainer: false,
  defaultProps: {
    sectionId: 'news',
    eyebrow: 'ƯU ĐÃI & SỰ KIỆN ĐẶC BIỆT',
    heading: 'Quà Tặng & Voucher Độc Quyền Dành Riêng Cho Thực Khách {{business.name}}',
    subtitle:
      'Sao chép mã ưu đãi bên dưới và đọc cho Lễ tân hoặc điền vào ghi chú đặt bàn trực tuyến để được áp dụng ngay.',
    highlightNote: 'Áp dụng đồng thời tích điểm thành viên · Hỗ trợ giữ ưu đãi trước tới 14 ngày',
    promos: DEFAULT_VOUCHERS,
    ctaLabel: 'Áp dụng & Đặt bàn ngay',
    ctaHref: '#booking',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề khu vực Voucher & Sự kiện', type: 'text' },
    { key: 'subtitle', label: 'Hướng dẫn sử dụng mã', type: 'textarea' },
    { key: 'highlightNote', label: 'Ghi chú quyền lợi chung', type: 'text' },
    {
      key: 'promos',
      label: 'Danh sách Vé Voucher & Sự kiện ưu đãi',
      type: 'cardList',
      itemLabel: 'Vé Voucher',
      addLabel: 'Thêm vé Voucher mới',
      titleKey: 'title',
      subtitleKey: 'code',
      imageKey: 'image',
      defaultItems: DEFAULT_VOUCHERS,
      defaultItem: NEW_VOUCHER,
      normalizeItem: normalizeVoucherItem,
      fields: [
        { key: 'discountBig', label: 'Mức ưu đãi lớn ở cuống vé (VD: GIẢM 20%)', type: 'text' },
        { key: 'stubSub', label: 'Dòng phụ dưới cuống vé', type: 'text' },
        { key: 'title', label: 'Tên chương trình ưu đãi / sự kiện', type: 'text' },
        { key: 'condition', label: 'Chi tiết quà tặng & điều kiện áp dụng', type: 'textarea' },
        { key: 'expiry', label: 'Khung giờ / Thời hạn / Số vé còn lại', type: 'text' },
        { key: 'audience', label: 'Đối tượng / Quy mô bàn áp dụng', type: 'text' },
        { key: 'locationTag', label: 'Không gian / Cơ sở áp dụng', type: 'text' },
        { key: 'code', label: 'Mã Coupon sao chép', type: 'text' },
        { key: 'image', label: 'Ảnh minh họa sự kiện / ưu đãi', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn dùng mã', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'accentColor', label: 'Màu cuống vé & điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền thân vé Voucher', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thân vé Voucher', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function NewsPromoCarousel(props) {
  const {
    eyebrow = 'ƯU ĐÃI & SỰ KIỆN ĐẶC BIỆT',
    heading = '',
    subtitle,
    subheading,
    highlightNote = 'Áp dụng đồng thời tích điểm thành viên · Hỗ trợ giữ ưu đãi trước tới 14 ngày',
    ctaLabel = 'Áp dụng & Đặt bàn',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const effectiveSubtitle =
    subtitle ||
    subheading ||
    'Sao chép mã ưu đãi bên dưới và gửi kèm khi đặt bàn để Lễ tân chuẩn bị bàn tiệc và quà tặng chu đáo nhất.';

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'news');

  const { items: promos, addCard, removeCard } = useCanvasCardList({
    propKey: 'promos',
    resolvedProps: props,
    defaultItems: DEFAULT_VOUCHERS,
    newItemTemplate: NEW_VOUCHER,
    normalizeItem: normalizeVoucherItem,
  });

  const [copiedIdx, setCopiedIdx] = useState(null);

  const handleCopyCode = (code, idx) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard && code) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedIdx(idx);
    setTimeout(() => {
      setCopiedIdx((curr) => (curr === idx ? null : curr));
    }, 2400);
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
      <div className="mx-auto max-w-7xl space-y-9">
        {/* Header đầy đủ thông tin dẫn nhập & quyền lợi */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <ScrollReveal direction="up" className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {eyebrow && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                  style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                >
                  <Ticket className="h-3.5 w-3.5" />
                  {eyebrow}
                </span>
              )}
              {highlightNote && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold"
                  style={{
                    borderColor: theme.cardBorderColor,
                    color: theme.subtitleColor,
                  }}
                >
                  <Gift className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                  {highlightNote}
                </span>
              )}
            </div>

            <h2
              className="font-serif text-balance text-2xl font-bold sm:text-4xl"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
            {effectiveSubtitle && (
              <p className="max-w-2xl text-xs leading-relaxed sm:text-sm" style={{ color: theme.subtitleColor }}>
                {effectiveSubtitle}
              </p>
            )}
          </ScrollReveal>

          {ctaLabel && (
            <ScrollReveal direction="right">
              <ShineButton
                href={ctaHref}
                onClick={handleAnchorClick}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl px-5 py-3 text-xs font-bold shadow-lg sm:text-sm lg:self-auto no-underline"
                style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="agy-arrow-slide h-4 w-4" />
              </ShineButton>
            </ScrollReveal>
          )}
        </div>

        {/* Lưới 2 Cột Vé Voucher Răng Cưa Ngang Đầy Đủ Thông Tin (Perforated Event & Promo Tickets) */}
        <StaggerContainer stagger={0.1} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {promos.map((ticket, idx) => {
            const isCopied = copiedIdx === idx;
            return (
              <StaggerItem key={idx} className="h-full">
                <HoverLiftCard
                  as="article"
                  liftY={4}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border shadow-lg sm:flex-row"
                  style={{
                    backgroundColor: theme.cardBgColor,
                    borderColor: theme.cardBorderColor,
                  }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá vé "${ticket.code || idx + 1}"`}
                    onClick={() => removeCard(idx)}
                  />

                  {/* Cuống vé bên trái (Perforated Discount Stub + Ảnh nền mờ tinh tế) */}
                  <div
                    className="relative flex shrink-0 flex-col items-center justify-between overflow-hidden px-4 py-5 text-center sm:w-44"
                    style={{
                      backgroundColor: theme.badgeBgColor,
                      color: theme.badgeTextColor,
                    }}
                  >
                    {ticket.image && (
                      <img
                        src={ticket.image}
                        alt={ticket.title}
                        className="agy-dish-img pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
                      />
                    )}

                    <span className="agy-badge-float relative z-10 inline-flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest">
                      <Ticket className="h-3 w-3" />
                      VOUCHER #{String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="relative z-10 my-3 space-y-1.5">
                      <div className="font-serif text-balance text-xl font-black leading-[1.24] tracking-tight sm:text-2xl">
                        {ticket.discountBig}
                      </div>
                      {ticket.stubSub && (
                        <div className="text-[10px] font-extrabold uppercase tracking-widest opacity-95">
                          {ticket.stubSub}
                        </div>
                      )}
                    </div>

                    {ticket.audience && (
                      <span className="relative z-10 inline-flex items-center gap-1 rounded-md bg-black/20 px-2 py-1 text-[10px] font-bold">
                        <Users className="h-3 w-3 shrink-0" />
                        <span className="leading-snug">{ticket.audience}</span>
                      </span>
                    )}

                    {/* Khấc khuyết tròn răng cưa trên & dưới đường xé vé */}
                    <span
                      className="pointer-events-none absolute -right-2.5 -top-2.5 z-20 hidden h-5 w-5 rounded-full sm:block"
                      style={{ backgroundColor: theme.backgroundColor }}
                    />
                    <span
                      className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-20 hidden h-5 w-5 rounded-full sm:block"
                      style={{ backgroundColor: theme.backgroundColor }}
                    />
                  </div>

                  {/* Thân vé bên phải ngăn cách bởi đường đứt nét xé vé */}
                  <div
                    className="flex flex-1 flex-col justify-between border-t border-dashed p-5 sm:border-l-2 sm:border-t-0"
                    style={{ borderColor: theme.cardBorderColor }}
                  >
                    <div className="space-y-2.5">
                      {/* Hàng Metadata: Thời hạn & Địa điểm áp dụng */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold">
                        {ticket.expiry && (
                          <span
                            className="agy-badge-float inline-flex items-center gap-1"
                            style={{ color: theme.priceColor }}
                          >
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            <span>{ticket.expiry}</span>
                          </span>
                        )}
                        {ticket.locationTag && (
                          <span
                            className="inline-flex items-center gap-1 font-semibold opacity-80"
                            style={{ color: theme.cardTextColor }}
                          >
                            <MapPin className="h-3 w-3 shrink-0" style={{ color: theme.accentColor }} />
                            <span>{ticket.locationTag}</span>
                          </span>
                        )}
                      </div>

                      {/* Tiêu đề kèm ảnh thumbnail tròn sắc nét */}
                      <div className="flex items-start gap-3">
                        {ticket.image && (
                          <div
                            className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border"
                            style={{ borderColor: theme.cardBorderColor }}
                          >
                            <img
                              src={ticket.image}
                              alt={ticket.title}
                              className="agy-dish-img h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <h3
                          className="text-sm font-extrabold leading-snug sm:text-base"
                          style={{ color: theme.cardTitleColor }}
                        >
                          {ticket.title}
                        </h3>
                      </div>

                      {ticket.condition && (
                        <p
                          className="text-pretty text-xs leading-relaxed"
                          style={{ color: theme.cardTextColor }}
                        >
                          {ticket.condition}
                        </p>
                      )}
                    </div>

                    {/* Thanh Mã Coupon & Nút Sao Chép 1 Chạm + Đặt Ngay */}
                    <div
                      className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5"
                      style={{ borderColor: theme.cardBorderColor }}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider opacity-75"
                          style={{ color: theme.cardTextColor }}
                        >
                          Mã vé:
                        </span>
                        <span
                          className="rounded-lg border border-dashed px-2.5 py-1 font-mono text-xs font-black tracking-wider"
                          style={{
                            borderColor: theme.accentColor,
                            color: theme.priceColor,
                          }}
                        >
                          {ticket.code}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <ShineButton
                          as="button"
                          type="button"
                          onClick={() => handleCopyCode(ticket.code, idx)}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold shadow-sm cursor-pointer"
                          style={{
                            backgroundColor: isCopied ? '#16a34a' : theme.buttonBgColor,
                            color: isCopied ? '#ffffff' : theme.buttonTextColor,
                          }}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Đã lưu mã</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Sao chép mã</span>
                            </>
                          )}
                        </ShineButton>

                        <a
                          href={ctaHref}
                          onClick={handleAnchorClick}
                          className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-opacity hover:opacity-90 no-underline"
                          style={{
                            borderColor: theme.cardBorderColor,
                            color: theme.cardTitleColor,
                          }}
                        >
                          <span>Đặt bàn</span>
                          <ArrowRight className="agy-arrow-slide h-3 w-3" style={{ color: theme.accentColor }} />
                        </a>
                      </div>
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <CanvasAddCardBar
          label="Thêm vé Voucher răng cưa mới"
          isEmpty={promos.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
