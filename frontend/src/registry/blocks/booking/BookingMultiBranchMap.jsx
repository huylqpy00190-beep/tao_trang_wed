import React, { useState } from 'react';
import { GitBranch, MapPin, Phone, Car, Clock, Users, Sparkles, ExternalLink, PhoneCall } from 'lucide-react';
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
import MapEmbed from '../../../shared/MapEmbed.jsx';
import {
  ScrollReveal,
  ImageMaskReveal,
  ShineButton,
} from '../../../components/motion/index.js';

const DEFAULT_BRANCHES = [
  {
    name: 'Cơ sở 01 · Trung Tâm Quận 1',
    badge: 'Flagship & Hầm Vang',
    capacity: 'Sức chứa 180 khách · 06 Phòng VIP riêng',
    specialty: 'Bể hải sản sống trung tâm & Quầy nướng Binchotan',
    address: '{{business.address}}',
    phone: '{{business.phone}}',
    hours: '10:30 – 22:30 (Mở cửa cả tuần)',
    parking: 'Bãi đỗ ô tô miễn phí 25 xe · Có Valet Parking',
    facadeImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Ho%20Chi%20Minh%20City&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  {
    name: 'Cơ sở 02 · Sân Vườn Thảo Điền',
    badge: 'Vườn Ven Sông & Rooftop',
    capacity: 'Sức chứa 220 khách · Sân vườn thoáng mát',
    specialty: 'Sân khấu Acoustic tối Thứ 6 – CN & Tiệc sinh nhật ngoài trời',
    address: '28 Xuân Thủy, Thảo Điền, TP. Thủ Đức',
    phone: '{{business.phone}}',
    hours: '11:00 – 23:00 (Acoustic tối Thứ 6 – CN)',
    parking: 'Bãi ô tô rộng trước sảnh · Bến du thuyền kế cận',
    facadeImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Thao%20Dien%20Ho%20Chi%20Minh&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  {
    name: 'Cơ sở 03 · Khu Đô Thị Phú Mỹ Hưng',
    badge: 'Sảnh Tiệc Gia Đình & VIP',
    capacity: 'Sức chứa 160 khách · Có góc vui chơi trẻ em',
    specialty: 'Phòng tiệc bàn tròn xoay 12–30 khách & Menu Gia đình',
    address: '105 Tôn Dật Tiên, Hồ Bán Nguyệt, Quận 7',
    phone: '{{business.phone}}',
    hours: '10:00 – 22:30 (Có khu vui chơi trẻ em)',
    parking: 'Hầm đỗ ô tô trực tiếp · Thang máy riêng lên phòng VIP',
    facadeImage:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Crescent%20Mall%20District%207&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
];

const NEW_BRANCH = {
  name: 'Cơ sở mới',
  badge: 'Không gian mới',
  capacity: 'Sức chứa 120 khách · Có phòng VIP',
  specialty: 'Thực đơn hải sản tươi sống & không gian ấm cúng',
  address: 'Địa chỉ chi nhánh mới',
  phone: '{{business.phone}}',
  hours: '10:30 – 22:30',
  parking: 'Có chỗ đỗ ô tô & xe máy miễn phí',
  facadeImage:
    'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=900&q=80',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Ho%20Chi%20Minh%20City&t=&z=14&ie=UTF8&iwloc=&output=embed',
};

function normalizeBranchItem(item = {}, idx = 0) {
  const fallback = DEFAULT_BRANCHES[idx % DEFAULT_BRANCHES.length] || DEFAULT_BRANCHES[0];
  return {
    ...item,
    name: item.name || fallback.name,
    badge: item.badge || fallback.badge,
    capacity: item.capacity || fallback.capacity,
    specialty: item.specialty || fallback.specialty,
    address: item.address || fallback.address,
    phone: item.phone || fallback.phone,
    hours: item.hours || fallback.hours,
    parking: item.parking || fallback.parking,
    facadeImage: item.facadeImage || item.image || fallback.facadeImage,
    mapEmbedUrl: item.mapEmbedUrl || fallback.mapEmbedUrl,
  };
}

export const BookingMultiBranchMapConfig = {
  type: 'BookingMultiBranchMap',
  category: '09_booking',
  variantCode: '05 · Tab Chi Nhánh & Mặt Tiền',
  iconName: 'GitBranch',
  label: '05 · Hệ Thống Chi Nhánh Kèm Ảnh Mặt Tiền, Bãi Đỗ Xe & Bản Đồ',
  isContainer: false,
  defaultProps: {
    sectionId: 'booking',
    eyebrow: 'HỆ THỐNG CƠ SỞ & HƯỚNG DẪN ĐỖ XE',
    heading: 'Chọn cơ sở {{business.name}} thuận tiện nhất cho hành trình của bạn',
    subtitle:
      'Chọn chi nhánh bên dưới để xem hình ảnh mặt tiền nhận diện, sức chứa phòng VIP, chỗ đỗ ô tô và bản đồ chỉ đường trực tiếp.',
    branches: DEFAULT_BRANCHES,
    directionsLabel: 'Mở chỉ đường Google Maps',
    callCtaLabel: 'Gọi lễ tân giữ bàn',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    accentColor: '#0f766e',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề hệ thống chi nhánh', type: 'text' },
    { key: 'subtitle', label: 'Mô tả hướng dẫn dưới tiêu đề', type: 'textarea' },
    {
      key: 'branches',
      label: 'Danh sách Cơ sở / Chi nhánh',
      type: 'cardList',
      itemLabel: 'Chi nhánh',
      addLabel: 'Thêm chi nhánh mới',
      titleKey: 'name',
      subtitleKey: 'address',
      imageKey: 'facadeImage',
      defaultItems: DEFAULT_BRANCHES,
      defaultItem: NEW_BRANCH,
      normalizeItem: normalizeBranchItem,
      fields: [
        { key: 'name', label: 'Tên chi nhánh', type: 'text' },
        { key: 'badge', label: 'Nhãn nhận diện trên ảnh', type: 'text' },
        { key: 'capacity', label: 'Sức chứa & Số phòng VIP', type: 'text' },
        { key: 'specialty', label: 'Điểm nhấn không gian tại cơ sở', type: 'text' },
        { key: 'address', label: 'Địa chỉ chi tiết', type: 'text' },
        { key: 'phone', label: 'Hotline chi nhánh', type: 'text' },
        { key: 'hours', label: 'Khung giờ hoạt động', type: 'text' },
        { key: 'parking', label: 'Thông tin đỗ xe ô tô / tiện ích', type: 'text' },
        { key: 'facadeImage', label: 'Ảnh mặt tiền / sảnh chi nhánh', type: 'image' },
        { key: 'mapEmbedUrl', label: 'Link nhúng Google Maps Embed', type: 'text' },
      ],
    },
    { key: 'directionsLabel', label: 'Nhãn nút Mở chỉ đường', type: 'text' },
    { key: 'callCtaLabel', label: 'Nhãn nút Gọi giữ bàn', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền hồ sơ chi nhánh', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền hồ sơ chi nhánh', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút chỉ đường', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút chỉ đường', type: 'color', group: 'featuredButton' },
  ],
};

export default function BookingMultiBranchMap(props) {
  const {
    eyebrow = 'HỆ THỐNG CƠ SỞ & HƯỚNG DẪN ĐỖ XE',
    heading = '',
    subtitle,
    subheading,
    directionsLabel = 'Mở chỉ đường Google Maps',
    callCtaLabel = 'Gọi lễ tân giữ bàn',
    sectionId,
  } = props;

  const effectiveSubtitle =
    subtitle ||
    subheading ||
    'Chọn chi nhánh bên dưới để xem hình ảnh mặt tiền nhận diện, sức chứa phòng VIP, chỗ đỗ ô tô và bản đồ chỉ đường trực tiếp.';

  const theme = resolveBlockColors(props, {
    accentColor: '#0f766e',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'booking');

  const { items: branches, addCard, removeCard } = useCanvasCardList({
    propKey: 'branches',
    resolvedProps: props,
    defaultItems: DEFAULT_BRANCHES,
    newItemTemplate: NEW_BRANCH,
    normalizeItem: normalizeBranchItem,
  });

  const [activeTab, setActiveTab] = useState(0);
  const safeIdx = branches.length > 0 ? Math.min(activeTab, branches.length - 1) : 0;
  const branch = branches[safeIdx] || normalizeBranchItem(DEFAULT_BRANCHES[0], 0);

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    branch?.address || ''
  )}`;
  const cleanTel = String(branch?.phone || '').replace(/[^0-9+]/g, '');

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
        {/* Header căn giữa */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <GitBranch className="h-3.5 w-3.5" />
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
            <p className="mx-auto max-w-2xl text-pretty text-xs sm:text-sm" style={{ color: theme.subtitleColor }}>
              {effectiveSubtitle}
            </p>
          )}
        </ScrollReveal>

        {/* Thanh Tab Ngang Chuyển Đổi Chi Nhánh */}
        <ScrollReveal direction="up" delay={0.08} className="flex flex-wrap items-center justify-center gap-3">
          {branches.map((b, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <div
                key={idx}
                role="button"
                tabIndex={0}
                onClick={() => setActiveTab(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveTab(idx);
                }}
                className="relative flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-extrabold transition-all hover:-translate-y-0.5 sm:text-sm cursor-pointer"
                style={{
                  backgroundColor: isSelected ? theme.buttonBgColor : theme.cardBgColor,
                  borderColor: isSelected ? theme.accentColor : theme.cardBorderColor,
                  color: isSelected ? theme.buttonTextColor : theme.cardTitleColor,
                  boxShadow: isSelected ? `0 8px 20px -8px ${theme.accentColor}` : 'none',
                }}
              >
                <CanvasCardDeleteButton
                  title={`Xoá ${b.name || idx + 1}`}
                  onClick={() => removeCard(idx)}
                />
                <span>{b.name}</span>
              </div>
            );
          })}
        </ScrollReveal>

        <CanvasAddCardBar
          label="Thêm cơ sở / chi nhánh mới"
          isEmpty={branches.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />

        {/* Thẻ Hồ Sơ Cơ Sở 3 Phần: Ảnh mặt tiền (4 cột) + Tiện ích đỗ xe & Địa chỉ (4 cột) + Bản đồ (4 cột) */}
        {branch && (
          <div
            className="grid grid-cols-1 overflow-hidden rounded-3xl border shadow-xl lg:grid-cols-12"
            style={{
              backgroundColor: theme.cardBgColor,
              borderColor: theme.cardBorderColor,
            }}
          >
            {/* Phần 1: Ảnh mặt tiền nhận diện cơ sở + Chú thích sức chứa */}
            <ScrollReveal
              direction="left"
              className="group relative h-64 overflow-hidden bg-slate-800 sm:h-80 lg:col-span-4 lg:h-auto lg:min-h-[340px]"
            >
              <ImageMaskReveal
                key={safeIdx}
                src={branch.facadeImage}
                alt={branch.name}
                direction="left"
                hoverZoom
                className="absolute inset-0 h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              {branch.badge && (
                <span
                  className="agy-badge-float absolute left-4 top-4 rounded-full px-3.5 py-1 text-[11px] font-extrabold shadow-md"
                  style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                >
                  {branch.badge}
                </span>
              )}
              <div className="agy-caption-slide absolute inset-x-4 bottom-4 space-y-1 text-white">
                {branch.capacity && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-black/55 px-2.5 py-1 text-[11px] font-bold backdrop-blur-sm">
                    <Users className="h-3.5 w-3.5 text-amber-300" />
                    <span>{branch.capacity}</span>
                  </div>
                )}
                {branch.specialty && (
                  <p className="text-xs font-medium leading-relaxed text-slate-200">
                    {branch.specialty}
                  </p>
                )}
              </div>
            </ScrollReveal>

            {/* Phần 2: Thông tin mặt tiền, bãi đỗ ô tô & liên hệ */}
            <div key={safeIdx} className="agy-tab-swap flex flex-col justify-between p-6 sm:p-7 lg:col-span-4">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider"
                    style={{ color: theme.accentColor }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Cơ sở #{safeIdx + 1} đang mở cửa
                  </span>
                  <h3
                    className="font-serif text-xl font-bold sm:text-2xl"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {branch.name}
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm" style={{ color: theme.cardTextColor }}>
                  {branch.address && (
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accentColor }} />
                      <span className="font-semibold" style={{ color: theme.cardTitleColor }}>
                        {branch.address}
                      </span>
                    </div>
                  )}
                  {branch.hours && (
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accentColor }} />
                      <span>{branch.hours}</span>
                    </div>
                  )}
                  {branch.parking && (
                    <div className="flex items-start gap-2.5">
                      <Car className="mt-0.5 h-4 w-4 shrink-0" style={{ color: theme.accentColor }} />
                      <span className="font-semibold" style={{ color: theme.priceColor }}>
                        {branch.parking}
                      </span>
                    </div>
                  )}
                  {branch.phone && (
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0" style={{ color: theme.accentColor }} />
                      <span className="font-bold" style={{ color: theme.cardTitleColor }}>
                        Hotline lễ tân: {branch.phone}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <ShineButton
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold shadow-sm no-underline"
                  style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                >
                  <span>{directionsLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </ShineButton>

                {callCtaLabel && (
                  <a
                    href={cleanTel ? `tel:${cleanTel}` : '#booking'}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all hover:-translate-y-0.5 hover:opacity-90 no-underline"
                    style={{
                      borderColor: theme.accentColor,
                      color: theme.cardTitleColor,
                    }}
                  >
                    <PhoneCall className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                    <span>{callCtaLabel}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Phần 3: Bản đồ định vị chi nhánh */}
            <ScrollReveal
              direction="right"
              className="relative h-72 w-full overflow-hidden bg-slate-200 sm:h-80 lg:col-span-4 lg:h-auto lg:min-h-[340px]"
            >
              <MapEmbed
                src={branch.mapEmbedUrl}
                title={`Bản đồ ${branch.name}`}
                accentColor={theme.accentColor}
              />
            </ScrollReveal>
          </div>
        )}
      </div>
    </section>
  );
}
