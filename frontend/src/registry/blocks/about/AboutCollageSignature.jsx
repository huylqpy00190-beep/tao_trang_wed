import React, { useState } from 'react';
import { Building2, Users, Sparkles, Music, ArrowRight } from 'lucide-react';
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
  AnimatedCounter,
  HoverLiftCard,
  ImageMaskReveal,
  ScrollReveal,
  ShineButton,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';

const DEFAULT_ZONES = [
  {
    name: 'Sảnh Chính Đương Đại',
    capacity: '60 – 90 khách',
    ambience: 'Trần cao thoáng đãng · Ánh sáng vàng ấm',
    bestFor: 'Gia đình, hẹn hò & nhóm bạn',
    amenities: 'Gần quầy bể hải sản sống & quầy bar trung tâm',
    desc: 'Không gian mở lấy cảm hứng từ kiến trúc gỗ tự nhiên kết hợp vách kính lớn đón trọn ánh sáng và cây xanh.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80',
  },
  {
    name: 'Vườn Nhiệt Đới Sân Thượng',
    capacity: '40 – 70 khách',
    ambience: 'Gió trời tự nhiên · Đèn dây lãng mạn',
    bestFor: 'Tiệc sinh nhật tối, chill cuối tuần & kỷ niệm',
    amenities: 'Sân khấu Acoustic nhỏ & máy làm mát ngoài trời',
    desc: 'Tách biệt khỏi ồn ào phố thị với tán cây xanh mát và làn gió dễ chịu, lý tưởng cho những buổi tối thư thái.',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1100&q=80',
  },
  {
    name: 'Hệ Thống 06 Phòng VIP Khép Kín',
    capacity: '06 – 30 khách / phòng',
    ambience: 'Cách âm tuyệt đối · Sang trọng riêng tư',
    bestFor: 'Tiếp đãi đối tác, ký kết & tiệc gia đình thân mật',
    amenities: 'Màn hình trình chiếu, âm thanh riêng & Quản gia phục vụ',
    desc: 'Thiết kế bàn tròn xoay hoặc bàn dài hoàng gia với lối đi kín đáo, đảm bảo sự riêng tư trọn vẹn cho thượng khách.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=80',
  },
  {
    name: 'Quầy Chef’s Counter & Wine Bar',
    capacity: '14 ghế ngồi trực diện bếp',
    ambience: 'Thưởng thức trực tiếp màn trình diễn lửa bếp',
    bestFor: 'Cặp đôi & tín đồ ẩm thực sành vị',
    amenities: 'Sommelier tư vấn rượu vang theo từng món',
    desc: 'Ngồi đối diện khu bếp mở để chiêm ngưỡng từng thao tác nướng than, áp chảo và trang trí món ăn tinh xảo.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=80',
  },
];

const NEW_ZONE = {
  name: 'Phân khu trải nghiệm mới',
  capacity: '20 – 40 khách',
  ambience: 'Ấm cúng & Tinh tế',
  bestFor: 'Họp mặt gia đình & bạn bè',
  amenities: 'Điều hòa riêng & âm thanh nhẹ nhàng',
  desc: 'Mô tả điểm đặc sắc về thiết kế và trải nghiệm tại phân khu này của nhà hàng.',
  image:
    'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1100&q=80',
};

export const AboutCollageSignatureConfig = {
  type: 'AboutCollageSignature',
  category: '03_about',
  variantCode: '05 · Sơ Đồ Không Gian',
  iconName: 'Building2',
  label: '05 · Giới Thiệu Khám Phá Các Phân Khu Không Gian',
  isContainer: false,
  defaultProps: {
    sectionId: 'about',
    eyebrow: 'KIẾN TRÚC & PHÂN KHU BÀN TIỆC',
    heading: 'Mỗi góc ngồi tại {{business.name}} được đo ni đóng giày cho từng cuộc gặp gỡ',
    intro:
      'Chọn phân khu bên dưới để xem trước sức chứa, phong cách bài trí và tiện ích riêng trước khi đặt bàn.',
    zones: DEFAULT_ZONES,
    ctaLabel: 'Giữ bàn tại phân khu này',
    ctaHref: '#booking',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    accentColor: '#0f766e',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề giới thiệu không gian', type: 'text' },
    { key: 'intro', label: 'Mô tả dẫn nhập', type: 'textarea' },
    {
      key: 'zones',
      label: 'Danh sách Phân khu không gian',
      type: 'cardList',
      itemLabel: 'Phân khu',
      addLabel: 'Thêm phân khu mới',
      titleKey: 'name',
      subtitleKey: 'capacity',
      defaultItems: DEFAULT_ZONES,
      defaultItem: NEW_ZONE,
      fields: [
        { key: 'name', label: 'Tên phân khu / Phòng', type: 'text' },
        { key: 'capacity', label: 'Sức chứa khách', type: 'text' },
        { key: 'ambience', label: 'Phong cách không gian', type: 'text' },
        { key: 'bestFor', label: 'Phù hợp nhất cho dịp', type: 'text' },
        { key: 'amenities', label: 'Tiện ích trang bị riêng', type: 'text' },
        { key: 'desc', label: 'Mô tả chi tiết', type: 'textarea' },
        { key: 'image', label: 'Ảnh chụp phân khu', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt khu vực', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt khu vực', type: 'text' },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền bảng thông số không gian', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền bảng thông số', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function AboutCollageSignature(props) {
  const {
    eyebrow = '',
    heading = '',
    intro = '',
    ctaLabel = 'Giữ bàn tại phân khu này',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#0f766e',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'about');

  const { items: zones, addCard, removeCard } = useCanvasCardList({
    propKey: 'zones',
    resolvedProps: props,
    defaultItems: DEFAULT_ZONES,
    newItemTemplate: NEW_ZONE,
  });

  const [selectedIdx, setSelectedIdx] = useState(0);
  const safeIdx = zones.length > 0 ? Math.min(selectedIdx, zones.length - 1) : 0;
  const activeZone = zones[safeIdx] || DEFAULT_ZONES[0];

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
        {/* Header khối */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            {eyebrow && (
              <ScrollReveal direction="up" delay={0.04}>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                  style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                >
                  <Building2 className="h-3.5 w-3.5" />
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
          </div>
          {intro && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.2}
              className="max-w-md text-sm leading-relaxed"
              style={{ color: theme.subtitleColor }}
            >
              {intro}
            </ScrollReveal>
          )}
        </div>

        {/* Thanh Chọn Phân Khu Không Gian (Zone Switcher Tabs) */}
        <StaggerContainer stagger={0.08} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {zones.map((zone, idx) => {
            const isActive = idx === safeIdx;
            return (
              <StaggerItem key={idx}>
                <HoverLiftCard
                  lift={4}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedIdx(idx);
                  }}
                  className="relative h-full rounded-2xl border p-4 text-left transition-all cursor-pointer"
                  style={{
                    backgroundColor: isActive ? theme.badgeBgColor : theme.cardBgColor,
                    borderColor: isActive ? theme.accentColor : theme.cardBorderColor,
                    color: isActive ? theme.badgeTextColor : theme.cardTitleColor,
                  }}
                >
                  <CanvasCardDeleteButton
                    title={`Xoá phân khu ${zone.name || idx + 1}`}
                    onClick={() => removeCard(idx)}
                  />
                  <div className="font-mono text-[10px] font-black uppercase opacity-75">
                    Khu <AnimatedCounter value={String(idx + 1).padStart(2, '0')} duration={0.8} />
                  </div>
                  <div className="mt-1 break-words text-sm font-extrabold leading-snug">{zone.name}</div>
                  {zone.capacity && (
                    <div className="mt-1 flex items-center gap-1.5 text-xs font-medium opacity-85">
                      <Users className="h-3.5 w-3.5 shrink-0" />
                      <span>{zone.capacity}</span>
                    </div>
                  )}
                </HoverLiftCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <CanvasAddCardBar
          label="Thêm phân khu không gian"
          isEmpty={zones.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />

        {/* Sân khấu Trưng Bày Phân Khu Đang Chọn: Ảnh lớn + Bảng Thông Số Không Gian */}
        {activeZone && (
          <ScrollReveal
            direction="up"
            delay={0.16}
            className="overflow-hidden rounded-3xl border shadow-xl"
            style={{
              backgroundColor: theme.cardBgColor,
              borderColor: theme.cardBorderColor,
            }}
          >
            <div key={safeIdx} className="agy-tab-swap grid grid-cols-1 lg:grid-cols-12">
              {/* Ảnh kiến trúc phân khu */}
              <div className="relative h-64 overflow-hidden sm:h-80 lg:col-span-7 lg:h-auto lg:min-h-[360px]">
                {activeZone.image && (
                  <ImageMaskReveal
                    src={activeZone.image}
                    alt={activeZone.name}
                    direction="up"
                    hoverZoom
                    className="absolute inset-0 h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                )}
                {activeZone.capacity && (
                  <div
                    className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold shadow-lg"
                    style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>Sức chứa: {activeZone.capacity}</span>
                  </div>
                )}
              </div>

            {/* Bảng hồ sơ kỹ thuật & tiện ích của khu vực */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5">
              <div className="space-y-5">
                <div>
                  <div
                    className="text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: theme.priceColor }}
                  >
                    Hồ sơ không gian #{String(safeIdx + 1).padStart(2, '0')}
                  </div>
                  <h3
                    className="mt-1 font-serif text-2xl font-bold sm:text-3xl"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {activeZone.name}
                  </h3>
                  {activeZone.desc && (
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: theme.cardTextColor }}>
                      {activeZone.desc}
                    </p>
                  )}
                </div>

                {/* Lưới thông số kỹ thuật */}
                <div className="space-y-3 border-t pt-4" style={{ borderColor: theme.cardBorderColor }}>
                  {activeZone.ambience && (
                    <div className="flex items-start gap-3 text-xs sm:text-sm">
                      <Sparkles
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.accentColor }}
                      />
                      <div>
                        <span className="font-bold" style={{ color: theme.cardTitleColor }}>
                          Phong cách:{' '}
                        </span>
                        <span style={{ color: theme.cardTextColor }}>{activeZone.ambience}</span>
                      </div>
                    </div>
                  )}
                  {activeZone.bestFor && (
                    <div className="flex items-start gap-3 text-xs sm:text-sm">
                      <Users
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.accentColor }}
                      />
                      <div>
                        <span className="font-bold" style={{ color: theme.cardTitleColor }}>
                          Lý tưởng cho:{' '}
                        </span>
                        <span style={{ color: theme.cardTextColor }}>{activeZone.bestFor}</span>
                      </div>
                    </div>
                  )}
                  {activeZone.amenities && (
                    <div className="flex items-start gap-3 text-xs sm:text-sm">
                      <Music
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: theme.accentColor }}
                      />
                      <div>
                        <span className="font-bold" style={{ color: theme.cardTitleColor }}>
                          Tiện ích riêng:{' '}
                        </span>
                        <span style={{ color: theme.cardTextColor }}>{activeZone.amenities}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {ctaLabel && (
                <div className="mt-7 pt-2">
                  <ShineButton
                    href={ctaHref}
                    onClick={handleAnchorClick}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold shadow-md no-underline"
                    style={{ backgroundColor: theme.buttonBgColor, color: theme.buttonTextColor }}
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </ShineButton>
                </div>
              )}
            </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
