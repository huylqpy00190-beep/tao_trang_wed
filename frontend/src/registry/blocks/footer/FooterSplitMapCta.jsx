import React from 'react';
import {
  QrCode,
  CreditCard,
  ShieldCheck,
  ArrowUp,
  PhoneCall,
  MapPin,
  Clock,
  Mail,
  ArrowUpRight,
} from 'lucide-react';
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

const QUICK_NAV = [
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Thực đơn', href: '#menu' },
  { label: 'Điểm nhấn', href: '#highlights' },
  { label: 'Bảng giá', href: '#pricing' },
  { label: 'Thư viện', href: '#gallery' },
  { label: 'Sự kiện & Ưu đãi', href: '#news' },
  { label: 'Đánh giá', href: '#reviews' },
  { label: 'Đặt bàn', href: '#booking' },
];

const DEFAULT_BRAND_BIO =
  'Trải nghiệm hải sản tươi sống và nghệ thuật nướng than đương đại trong không gian tinh tế, chuẩn mực phục vụ tận tâm.';
const DEFAULT_AMENITIES =
  'Đỗ ô tô miễn phí | Xuất hóa đơn VAT điện tử | Phòng VIP cách âm | Wifi tốc độ cao | Ghế trẻ em';
const DEFAULT_PAYMENTS = 'Visa · Mastercard · JCB · Apple Pay · VietQR Chuyển khoản';
const DEFAULT_QR_SUB =
  'Quét mã xem thực đơn thời giá mới nhất, lưu mã ưu đãi đặt bàn hoặc liên hệ Lễ tân giữ phòng riêng.';

export const FooterSplitMapCtaConfig = {
  type: 'FooterSplitMapCta',
  category: '11_footer',
  variantCode: '05 · Footer QR & Tiện Ích',
  iconName: 'QrCode',
  label: '05 · Footer Thẻ Quét QR E-Menu, Thanh Toán & Tiện Ích Nhà Hàng',
  isContainer: false,
  defaultProps: {
    sectionId: 'footer',
    brandName: '{{business.name}}',
    brandBio: DEFAULT_BRAND_BIO,
    address: '{{business.address}}',
    phone: '{{business.phone}}',
    email: '{{business.email}}',
    openHours: 'Thứ 2 – Chủ Nhật: 10:30 – 22:30 (Nhận đặt tiệc VIP đến 23:00)',
    amenitiesList: DEFAULT_AMENITIES,
    paymentMethods: DEFAULT_PAYMENTS,
    qrCardTitle: 'Quét mã mở E-Menu trên điện thoại',
    qrCardSub: DEFAULT_QR_SUB,
    qrCodeText: 'E-MENU · ZALO OA',
    qrCtaLabel: 'Đặt bàn trực tuyến',
    qrCtaHref: '#booking',
    copyright: '© 2026 {{business.name}}. Mọi quyền được bảo lưu.',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#14b8a6',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'brandName', label: 'Tên thương hiệu', type: 'text' },
    { key: 'brandBio', label: 'Giới thiệu ngắn thương hiệu', type: 'textarea' },
    { key: 'address', label: 'Địa chỉ nhà hàng', type: 'text' },
    { key: 'openHours', label: 'Khung giờ mở cửa', type: 'text' },
    { key: 'phone', label: 'Hotline liên hệ', type: 'text' },
    { key: 'email', label: 'Email chăm sóc khách hàng', type: 'text' },
    {
      key: 'amenitiesList',
      label: 'Danh sách tiện ích tại nhà hàng (ngăn cách bằng dấu |)',
      type: 'textarea',
    },
    { key: 'paymentMethods', label: 'Phương thức thanh toán hỗ trợ', type: 'text' },
    { key: 'qrCardTitle', label: 'Tiêu đề thẻ QR E-Menu', type: 'text' },
    { key: 'qrCardSub', label: 'Mô tả thẻ QR E-Menu', type: 'textarea' },
    { key: 'qrCodeText', label: 'Nhãn dưới khung mã QR', type: 'text' },
    { key: 'qrCtaLabel', label: 'Nhãn nút Đặt bàn trong thẻ QR', type: 'text' },
    { key: 'qrCtaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'copyright', label: 'Dòng bản quyền cuối trang', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền Footer', type: 'color' },
    { key: 'textColor', label: 'Màu chữ Footer', type: 'color' },
    { key: 'cardBgColor', label: 'Nền hộp QR E-Menu', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền hộp QR E-Menu', type: 'color', group: 'card' },
  ],
};

export default function FooterSplitMapCta(props) {
  const {
    brandName = '{{business.name}}',
    brandBio,
    aboutText,
    address = '{{business.address}}',
    phone = '{{business.phone}}',
    email = '',
    openHours,
    weekdayHours,
    weekendHours,
    amenitiesList,
    paymentMethods,
    qrCardTitle,
    cardTitle,
    qrCardSub,
    qrCodeText = 'E-MENU · ZALO OA',
    qrCtaLabel,
    cardCtaLabel,
    qrCtaHref = '#booking',
    copyright = '© 2026 {{business.name}}',
    sectionId,
  } = props;

  // Chuẩn hóa đầy đủ cho cả dữ liệu mới lẫn dữ liệu trang đã lưu trước đó trong MySQL
  const effectiveBio =
    (aboutText && (!brandBio || brandBio === DEFAULT_BRAND_BIO) ? aboutText : brandBio) ||
    aboutText ||
    DEFAULT_BRAND_BIO;
  const effectiveAmenitiesStr = amenitiesList || DEFAULT_AMENITIES;
  const effectivePayments = paymentMethods || DEFAULT_PAYMENTS;
  const legacyHours = [weekdayHours, weekendHours].filter(Boolean).join(' · ');
  const effectiveHours =
    (legacyHours &&
    (!openHours || openHours === FooterSplitMapCtaConfig.defaultProps.openHours)
      ? legacyHours
      : openHours) ||
    legacyHours ||
    'Mở cửa mỗi ngày: 10:30 – 22:30';
  const effectiveQrTitle =
    (cardTitle &&
    (!qrCardTitle || qrCardTitle === FooterSplitMapCtaConfig.defaultProps.qrCardTitle)
      ? cardTitle
      : qrCardTitle) ||
    cardTitle ||
    'Quét mã mở E-Menu trên điện thoại';
  const effectiveQrSub = qrCardSub || DEFAULT_QR_SUB;
  const effectiveQrCta =
    (cardCtaLabel &&
    (!qrCtaLabel || qrCtaLabel === FooterSplitMapCtaConfig.defaultProps.qrCtaLabel)
      ? cardCtaLabel
      : qrCtaLabel) ||
    cardCtaLabel ||
    'Đặt bàn trực tuyến';

  const theme = resolveBlockColors(props, {
    accentColor: '#14b8a6',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'footer');

  const amenities = String(effectiveAmenitiesStr)
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  const borderTone = theme.isDarkBg ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.1)';
  const showEmail = Boolean(email && !String(email).includes('{{'));

  const scrollToTop = (e) => {
    const scroller = e?.currentTarget?.closest?.('[data-canvas-scroll]');
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id={resolvedSectionId}
      className="w-full border-t px-4 pt-14 pb-8 sm:px-6"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        borderColor: borderTone,
        '--footer-accent': theme.accentColor,
      }}
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <StaggerContainer
          stagger={0.09}
          threshold={0.04}
          rootMargin="0px"
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Cột 1 (5 cột): Thương hiệu + Mô tả + Huy hiệu Tiện ích & Thanh toán */}
          <StaggerItem className="space-y-4 lg:col-span-5">
            <div
              className="font-serif text-2xl font-black tracking-tight"
              style={{ color: theme.titleColor }}
            >
              {brandName}
            </div>
            {effectiveBio && (
              <p
                className="max-w-md text-xs leading-relaxed sm:text-sm"
                style={{ color: theme.subtitleColor }}
              >
                {effectiveBio}
              </p>
            )}

            {/* Các viên thuốc Tiện ích phục vụ */}
            {amenities.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {amenities.map((am, idx) => (
                  <span
                    key={idx}
                    className="agy-social-lift inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold"
                    style={{
                      borderColor: borderTone,
                      backgroundColor: theme.isDarkBg
                        ? 'rgba(255,255,255,0.04)'
                        : 'rgba(15,23,42,0.03)',
                      color: theme.titleColor,
                    }}
                  >
                    <ShieldCheck className="h-3 w-3 shrink-0" style={{ color: theme.accentColor }} />
                    {am}
                  </span>
                ))}
              </div>
            )}

            {effectivePayments && (
              <div
                className="flex items-center gap-2 pt-1 text-xs"
                style={{ color: theme.subtitleColor }}
              >
                <CreditCard className="h-4 w-4 shrink-0" style={{ color: theme.accentColor }} />
                <span>Thanh toán: {effectivePayments}</span>
              </div>
            )}
          </StaggerItem>

          {/* Cột 2 (3 cột): Điều hướng nhanh, Giờ mở cửa & Liên hệ */}
          <StaggerItem className="space-y-4 lg:col-span-3">
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: theme.accentColor }}
            >
              Mục lục trang
            </div>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleAnchorClick}
                  className="agy-footer-link text-xs font-semibold opacity-80 no-underline"
                  style={{ color: theme.textColor }}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="space-y-2 border-t pt-3.5 text-xs" style={{ borderColor: borderTone }}>
              {address && (
                <div className="flex items-start gap-2" style={{ color: theme.subtitleColor }}>
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                  <span>{address}</span>
                </div>
              )}
              {effectiveHours && (
                <div className="flex items-start gap-2" style={{ color: theme.subtitleColor }}>
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                  <span>{effectiveHours}</span>
                </div>
              )}
              {phone && (
                <div className="flex items-center gap-2 font-bold" style={{ color: theme.titleColor }}>
                  <PhoneCall className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                  <span>{phone}</span>
                </div>
              )}
              {showEmail && (
                <div className="flex items-center gap-2" style={{ color: theme.subtitleColor }}>
                  <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                  <span className="min-w-0 break-all">{email}</span>
                </div>
              )}
            </div>
          </StaggerItem>

          {/* Cột 3 (4 cột): Thẻ QR E-Menu Điện Tử & Đặt Bàn Trực Tuyến */}
          <StaggerItem className="lg:col-span-4">
            <HoverLiftCard
              lift={4}
              className="group flex flex-col justify-between gap-4 rounded-3xl border p-5 shadow-lg"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              <div className="flex items-center gap-4">
                {/* Khung biểu tượng Mã QR sắc nét */}
                <div
                  className="agy-icon-micro flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 p-2 text-center shadow-sm"
                  style={{
                    borderColor: theme.accentColor,
                    backgroundColor: '#ffffff',
                    color: '#0f172a',
                  }}
                >
                  <QrCode className="h-12 w-12" />
                  {qrCodeText && (
                    <span className="mt-1 text-[8px] font-black uppercase tracking-wider">
                      {qrCodeText}
                    </span>
                  )}
                </div>

                <div className="min-w-0 space-y-1.5">
                  <div
                    className="text-sm font-extrabold leading-snug"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {effectiveQrTitle}
                  </div>
                  {effectiveQrSub && (
                    <p className="text-xs leading-relaxed" style={{ color: theme.cardTextColor }}>
                      {effectiveQrSub}
                    </p>
                  )}
                </div>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3.5"
                style={{ borderColor: borderTone }}
              >
                <a
                  href="#menu"
                  onClick={handleAnchorClick}
                  className="agy-footer-link text-xs font-bold no-underline"
                  style={{ color: theme.accentColor }}
                >
                  Xem thực đơn thời giá →
                </a>

                {effectiveQrCta && (
                  <ShineButton
                    href={qrCtaHref}
                    onClick={handleAnchorClick}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-sm no-underline"
                    style={{
                      backgroundColor: theme.buttonBgColor,
                      color: theme.buttonTextColor,
                    }}
                  >
                    <span>{effectiveQrCta}</span>
                    <ArrowUpRight className="agy-arrow-slide h-3.5 w-3.5" />
                  </ShineButton>
                )}
              </div>
            </HoverLiftCard>
          </StaggerItem>
        </StaggerContainer>

        {/* Thanh đáy bản quyền + Nút Cuộn Lên Đầu Trang */}
        <ScrollReveal
          direction="up"
          threshold={0.01}
          rootMargin="0px"
          className="flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row"
          style={{ borderColor: borderTone }}
        >
          <p className="text-xs" style={{ color: theme.subtitleColor }}>
            {copyright}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="agy-social-lift inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold cursor-pointer"
            style={{
              borderColor: borderTone,
              color: theme.titleColor,
            }}
          >
            <span>Về đầu trang</span>
            <ArrowUp className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
          </button>
        </ScrollReveal>
      </div>
    </footer>
  );
}
