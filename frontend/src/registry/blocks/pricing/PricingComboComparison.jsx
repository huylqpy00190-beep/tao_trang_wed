import React, { useState } from 'react';
import { Table2, Users, Gift, Minus, Plus, ArrowRight } from 'lucide-react';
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
  HoverLiftCard,
  ScrollReveal,
  ShineButton,
} from '../../../components/motion/index.js';

const DEFAULT_MATRIX_ROWS = [
  {
    feature: 'Khai vị & Salad tươi theo mùa',
    tier1: '02 Món khai vị tiêu chuẩn',
    tier2: '03 Món khai vị + Sashimi cá hồi',
    tier3: 'Tháp Hải sản Lạnh & Hàu Pháp tươi',
  },
  {
    feature: 'Hải sản & Món chính lửa than',
    tier1: 'Tôm sú biển, Cá chẽm hấp Hồng Kông',
    tier2: 'Tôm càng xanh, Cua thịt Cà Mau, Bò Úc',
    tier3: 'Tôm Hùm Bông, Bào ngư Hàn Quốc, Wagyu MB7',
  },
  {
    feature: 'Lẩu đặc sản & Tráng miệng',
    tier1: 'Lẩu hải sản chua cay & Trái cây mùa',
    tier2: 'Lẩu cá mú nấu ngót & Panna Cotta',
    tier3: 'Lẩu Tôm Hùm nấm quý & Bánh Mousse Vàng',
  },
  {
    feature: 'Không gian & Trang trí bàn tiệc',
    tier1: 'Sảnh chính hoặc Sân vườn thoáng mát',
    tier2: 'Ưu tiên Phòng riêng + Hoa tươi bàn tiệc',
    tier3: 'Phòng VIP Khép kín + Backdrop & Rượu vang',
  },
  {
    feature: 'Đồ uống đi kèm trong gói',
    tier1: 'Trà thảo mộc & Nước suối miễn phí',
    tier2: 'Tặng 01 tháp bia thủ công / 10 khách',
    tier3: 'Tặng 02 chai Rượu Vang Sommelier / 10 khách',
  },
];

const NEW_MATRIX_ROW = {
  feature: 'Hạng mục quyền lợi mới',
  tier1: 'Quyền lợi Gói Sum Vầy',
  tier2: 'Quyền lợi Gói Thương Gia',
  tier3: 'Quyền lợi Gói Hoàng Gia',
};

export const PricingComboComparisonConfig = {
  type: 'PricingComboComparison',
  category: '06_pricing',
  variantCode: '05 · Tính Chi Phí & Ma Trận',
  iconName: 'Table2',
  label: '05 · Công Cụ Ước Tính Ngân Sách Tiệc & Ma Trận So Sánh Gói',
  isContainer: false,
  defaultProps: {
    sectionId: 'pricing',
    eyebrow: 'DỰ TOÁN TIỆC ĐOÀN & GIA ĐÌNH',
    heading: 'Tính nhanh ngân sách bàn tiệc & đối chiếu quyền lợi từng gói',
    subtitle:
      'Chọn số lượng khách dự kiến và hạng thực đơn để xem ngay tổng chi phí trọn gói không phát sinh.',
    tier1Name: 'Gói Sum Vầy',
    tier1PricePerGuest: 450000,
    tier2Name: 'Gói Thương Gia',
    tier2PricePerGuest: 690000,
    tier3Name: 'Gói Hoàng Gia',
    tier3PricePerGuest: 1150000,
    bonusThresholdNote:
      'Đoàn từ 10 khách trở lên: Miễn phí trang trí bàn tiệc sinh nhật / kỷ niệm & giảm 10% thức uống.',
    rows: DEFAULT_MATRIX_ROWS,
    ctaLabel: 'Nhận báo giá & giữ phòng tiệc',
    ctaHref: '#booking',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    accentColor: '#d97706',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề công cụ tính giá', type: 'text' },
    { key: 'subtitle', label: 'Mô tả dẫn nhập', type: 'textarea' },
    { key: 'tier1Name', label: 'Tên Gói 1 (Tiêu chuẩn)', type: 'text' },
    {
      key: 'tier1PricePerGuest',
      label: 'Đơn giá Gói 1 / khách (VNĐ)',
      type: 'slider',
      min: 200000,
      max: 2500000,
      step: 10000,
    },
    { key: 'tier2Name', label: 'Tên Gói 2 (Đề xuất)', type: 'text' },
    {
      key: 'tier2PricePerGuest',
      label: 'Đơn giá Gói 2 / khách (VNĐ)',
      type: 'slider',
      min: 200000,
      max: 3000000,
      step: 10000,
    },
    { key: 'tier3Name', label: 'Tên Gói 3 (VIP)', type: 'text' },
    {
      key: 'tier3PricePerGuest',
      label: 'Đơn giá Gói 3 / khách (VNĐ)',
      type: 'slider',
      min: 300000,
      max: 5000000,
      step: 10000,
    },
    { key: 'bonusThresholdNote', label: 'Ưu đãi tự động cho đoàn đông', type: 'textarea' },
    {
      key: 'rows',
      label: 'Các dòng so sánh trong bảng Ma trận',
      type: 'cardList',
      itemLabel: 'Dòng so sánh',
      addLabel: 'Thêm dòng hạng mục',
      titleKey: 'feature',
      subtitleKey: 'tier2',
      defaultItems: DEFAULT_MATRIX_ROWS,
      defaultItem: NEW_MATRIX_ROW,
      fields: [
        { key: 'feature', label: 'Tên hạng mục so sánh', type: 'text' },
        { key: 'tier1', label: 'Chi tiết ở Gói 1', type: 'text' },
        { key: 'tier2', label: 'Chi tiết ở Gói 2', type: 'text' },
        { key: 'tier3', label: 'Chi tiết ở Gói 3', type: 'text' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Nhận báo giá', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Nhận báo giá', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền bảng ma trận', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền bảng ma trận', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu tổng tiền ước tính', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

function formatVnd(amount) {
  const num = Number(amount) || 0;
  return `${num.toLocaleString('vi-VN')}đ`;
}

export default function PricingComboComparison(props) {
  const {
    eyebrow = '',
    heading = '',
    subtitle = '',
    tier1Name = 'Gói Sum Vầy',
    tier1PricePerGuest = 450000,
    tier2Name = 'Gói Thương Gia',
    tier2PricePerGuest = 690000,
    tier3Name = 'Gói Hoàng Gia',
    tier3PricePerGuest = 1150000,
    bonusThresholdNote = '',
    ctaLabel = 'Nhận báo giá & giữ phòng tiệc',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'pricing');

  const { items: rows, addCard, removeCard } = useCanvasCardList({
    propKey: 'rows',
    resolvedProps: props,
    defaultItems: DEFAULT_MATRIX_ROWS,
    newItemTemplate: NEW_MATRIX_ROW,
  });

  const [guestCount, setGuestCount] = useState(12);
  const [selectedTier, setSelectedTier] = useState(1); // mặc định Gói 2 (index 1)

  const tiers = [
    { name: tier1Name, price: Number(tier1PricePerGuest) || 450000 },
    { name: tier2Name, price: Number(tier2PricePerGuest) || 690000 },
    { name: tier3Name, price: Number(tier3PricePerGuest) || 1150000 },
  ];

  const activeTier = tiers[selectedTier] || tiers[1];
  const estimatedTotal = guestCount * activeTier.price;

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
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.04}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
              >
                <Table2 className="h-3.5 w-3.5" />
                {eyebrow}
              </span>
            </ScrollReveal>
          )}
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.12}
            className="font-serif text-balance text-2xl font-bold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </ScrollReveal>
          {subtitle && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.2}
              className="text-sm sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subtitle}
            </ScrollReveal>
          )}
        </div>

        {/* Hộp Công Cụ Ước Tính Ngân Sách Bàn Tiệc Tương Tác */}
        <ScrollReveal
          direction="up"
          delay={0.14}
          className="grid grid-cols-1 items-center gap-6 rounded-3xl border p-6 shadow-lg lg:grid-cols-12"
          style={{
            backgroundColor: theme.cardBgColor,
            borderColor: theme.cardBorderColor,
          }}
        >
          {/* Bộ chọn số lượng khách */}
          <div className="space-y-2.5 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.cardTextColor }}>
              <Users className="h-4 w-4" style={{ color: theme.accentColor }} />
              <span>Số lượng khách tham dự</span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setGuestCount((c) => Math.max(4, c - 2))}
                className="flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer"
                style={{ borderColor: theme.cardBorderColor, color: theme.cardTitleColor }}
              >
                <Minus className="h-4 w-4" />
              </button>
              <div
                className="flex-1 rounded-xl border py-2 text-center text-lg font-black"
                style={{ borderColor: theme.cardBorderColor, color: theme.cardTitleColor }}
              >
                {guestCount} khách
              </div>
              <button
                type="button"
                onClick={() => setGuestCount((c) => Math.min(120, c + 2))}
                className="flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer"
                style={{ borderColor: theme.cardBorderColor, color: theme.cardTitleColor }}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[6, 10, 20, 30, 50].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setGuestCount(preset)}
                  className="rounded-lg border px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                  style={{
                    borderColor: guestCount === preset ? theme.accentColor : theme.cardBorderColor,
                    backgroundColor: guestCount === preset ? theme.badgeBgColor : 'transparent',
                    color: guestCount === preset ? theme.badgeTextColor : theme.cardTextColor,
                  }}
                >
                  {preset} khách
                </button>
              ))}
            </div>
          </div>

          {/* Bộ chọn Gói Tiệc */}
          <div className="space-y-2.5 lg:col-span-4">
            <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.cardTextColor }}>
              Chọn hạng thực đơn tiệc
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {tiers.map((t, tIdx) => {
                const active = selectedTier === tIdx;
                return (
                  <button
                    key={tIdx}
                    type="button"
                    onClick={() => setSelectedTier(tIdx)}
                    className="flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all sm:flex-col sm:items-start sm:gap-1 lg:flex-row lg:items-center cursor-pointer"
                    style={{
                      borderColor: active ? theme.accentColor : theme.cardBorderColor,
                      backgroundColor: active ? theme.badgeBgColor : 'transparent',
                      color: active ? theme.badgeTextColor : theme.cardTitleColor,
                    }}
                  >
                    <span>{t.name}</span>
                    <span className="whitespace-nowrap opacity-90">{formatVnd(t.price)}/khách</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kết quả ước tính tổng ngân sách */}
          <HoverLiftCard
            lift={5}
            className="agy-featured-shimmer rounded-2xl border p-5 lg:col-span-4"
            style={{
              borderColor: theme.accentColor,
              backgroundColor: theme.isDarkCardBg ? 'rgba(255,255,255,0.04)' : '#fffbeb',
              '--featured-glow': theme.accentColor,
            }}
          >
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.cardTextColor }}>
              Dự toán trọn gói ({guestCount} khách · {activeTier.name})
            </div>
            <div className="agy-tabular-nums mt-1 font-serif text-3xl font-black" style={{ color: theme.priceColor }}>
              {formatVnd(estimatedTotal)}
            </div>
            {bonusThresholdNote && guestCount >= 10 && (
              <div className="mt-2 flex items-start gap-1.5 text-xs font-semibold" style={{ color: theme.cardTitleColor }}>
                <Gift className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                <span>{bonusThresholdNote}</span>
              </div>
            )}
            {ctaLabel && (
              <ShineButton
                href={ctaHref}
                onClick={handleAnchorClick}
                periodic
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm sm:text-sm no-underline"
                style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </ShineButton>
            )}
          </HoverLiftCard>
        </ScrollReveal>

        {/* Mobile (< md): Tab chọn gói + danh sách 1 cột — không cần cuộn ngang, không lặp lại 3 gói ở mỗi dòng */}
        <div
          className="overflow-hidden rounded-3xl border shadow-md md:hidden"
          style={{
            backgroundColor: theme.cardBgColor,
            borderColor: theme.cardBorderColor,
          }}
        >
          <div
            role="tablist"
            aria-label="Chọn gói để xem quyền lợi"
            className="grid grid-cols-3 gap-1.5 border-b p-2"
            style={{
              borderColor: theme.cardBorderColor,
              backgroundColor: theme.isDarkCardBg ? 'rgba(255,255,255,0.03)' : '#f8fafc',
            }}
          >
            {tiers.map((t, tIdx) => {
              const isPicked = selectedTier === tIdx;
              return (
                <button
                  key={tIdx}
                  type="button"
                  role="tab"
                  aria-selected={isPicked}
                  onClick={() => setSelectedTier(tIdx)}
                  className="flex min-w-0 flex-col items-center justify-center rounded-xl border px-1.5 py-2 text-center transition-all cursor-pointer"
                  style={{
                    borderColor: isPicked ? theme.accentColor : 'transparent',
                    backgroundColor: isPicked ? theme.badgeBgColor : 'transparent',
                    color: isPicked ? theme.badgeTextColor : theme.cardTitleColor,
                  }}
                >
                  <span className="text-[11px] font-extrabold leading-tight [text-wrap:balance]">{t.name}</span>
                  <span className="mt-0.5 text-[10px] font-semibold opacity-80">{formatVnd(t.price)}</span>
                </button>
              );
            })}
          </div>

          <ul className="divide-y" style={{ borderColor: theme.cardBorderColor }}>
            {rows.map((row, idx) => {
              const tierValues = [row.tier1, row.tier2, row.tier3];
              return (
                <li
                  key={idx}
                  className="relative px-4 py-3.5"
                  style={{ borderColor: theme.cardBorderColor }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá dòng ${row.feature || idx + 1}`}
                    onClick={() => removeCard(idx)}
                  />
                  <div
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: theme.cardTextColor }}
                  >
                    {row.feature}
                  </div>
                  <div
                    className="mt-1 text-sm font-semibold leading-snug"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {tierValues[selectedTier] || '—'}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bảng Ma Trận Đối Chiếu Quyền Lợi 3 Gói Tiệc (Tablet md+ & Desktop) */}
        <ScrollReveal
          direction="up"
          delay={0.2}
          className="hidden overflow-x-auto rounded-3xl border shadow-md md:block"
          style={{
            backgroundColor: theme.cardBgColor,
            borderColor: theme.cardBorderColor,
          }}
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr
                className="border-b"
                style={{
                  borderColor: theme.cardBorderColor,
                  backgroundColor: theme.isDarkCardBg ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                }}
              >
                <th className="p-4 font-extrabold" style={{ color: theme.cardTitleColor }}>
                  Hạng mục thực đơn & Tiện ích
                </th>
                {tiers.map((t, tIdx) => (
                  <th
                    key={tIdx}
                    onClick={() => setSelectedTier(tIdx)}
                    className="p-4 font-extrabold cursor-pointer"
                    style={{
                      color: selectedTier === tIdx ? theme.priceColor : theme.cardTitleColor,
                    }}
                  >
                    <div>{t.name}</div>
                    <div className="text-xs font-semibold opacity-80">
                      {formatVnd(t.price)} / khách
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="relative border-b transition-colors duration-200 hover:bg-black/[0.02] last:border-b-0"
                  style={{ borderColor: theme.cardBorderColor }}
                >
                  <td className="relative p-4 font-bold" style={{ color: theme.cardTitleColor }}>
                    <CanvasCardDeleteButton
                      title={`Xoá dòng ${row.feature || idx + 1}`}
                      onClick={() => removeCard(idx)}
                    />
                    {row.feature}
                  </td>
                  <td className="p-4" style={{ color: theme.cardTextColor }}>
                    {row.tier1}
                  </td>
                  <td
                    className="p-4 font-semibold"
                    style={{
                      color: theme.cardTitleColor,
                      backgroundColor: theme.isDarkCardBg
                        ? 'rgba(255,255,255,0.03)'
                        : 'rgba(217, 119, 6, 0.05)',
                    }}
                  >
                    {row.tier2}
                  </td>
                  <td className="p-4" style={{ color: theme.cardTextColor }}>
                    {row.tier3}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollReveal>

        <CanvasAddCardBar
          label="Thêm dòng hạng mục vào bảng so sánh"
          isEmpty={rows.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
