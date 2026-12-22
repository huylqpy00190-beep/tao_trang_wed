import React, { useState } from 'react';
import { History, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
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
import {
  AnimatedCounter,
  HoverLiftCard,
  ImageMaskReveal,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';

const DEFAULT_MILESTONES = [
  {
    year: '2012',
    title: 'Khởi nguồn từ căn bếp ven biển 8 bàn gỗ',
    highlight: '08 Bàn đầu tiên · 100% Hải sản lưới ngày',
    desc: 'Bắt đầu từ niềm trăn trở giữ trọn vị ngọt nguyên bản của hải sản vừa cập bến và các loại thảo mộc bản địa tươi mới mỗi sớm mai.',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    year: '2017',
    title: 'Mở rộng Sảnh Kiến Trúc Đông Dương & Hầm Vang',
    highlight: '150+ Nhãn vang Thế giới · 04 Phòng VIP',
    desc: 'Ra mắt không gian giao thoa giữa gỗ tự nhiên ấm áp, gạch bông thủ công và hầm bảo quản rượu vang tiêu chuẩn nhiệt độ 14°C.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    year: '2021',
    title: 'Hệ thống Bể Oxy Tuần Hoàn & Nông Trại Liên Kết',
    highlight: '24 Bể hải sản sống · Rau hữu cơ Đà Lạt',
    desc: 'Chủ động chuỗi cung ứng khép kín từ tàu đánh bắt trong ngày và nông trại rau củ theo mùa, minh bạch nguồn gốc từng nguyên liệu.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
  },
  {
    year: '2025',
    title: 'Điểm hẹn Ẩm Thực Đương Đại được yêu thích',
    highlight: '120.000+ Lượt khách/năm · 4.9/5 Điểm hài lòng',
    desc: 'Trở thành không gian quen thuộc cho những buổi sum họp gia đình, tiệc chiêu đãi đối tác và trải nghiệm ẩm thực tinh tuyển.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
  },
];

const NEW_MILESTONE = {
  year: '2026',
  title: 'Cột mốc phát triển mới',
  highlight: 'Dấu ấn nổi bật giai đoạn mới',
  desc: 'Mô tả dấu ấn đặc biệt trong hành trình phát triển của thương hiệu nhà hàng.',
  image:
    'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80',
};

function normalizeMilestoneItem(item = {}, idx = 0) {
  const fallback = DEFAULT_MILESTONES[idx % DEFAULT_MILESTONES.length] || DEFAULT_MILESTONES[0];
  return {
    ...item,
    year: item.year || fallback.year,
    title: item.title || fallback.title,
    highlight: item.highlight || fallback.highlight,
    desc: item.desc || fallback.desc,
    image: item.image || fallback.image,
  };
}

export const AboutTimelineHeritageConfig = {
  type: 'AboutTimelineHeritage',
  category: '03_about',
  variantCode: '04 · Trục Năm Ngang',
  iconName: 'History',
  label: '04 · Giới Thiệu Trục Thời Gian Ngang Tương Tác',
  isContainer: false,
  defaultProps: {
    sectionId: 'about',
    eyebrow: 'BIÊN NIÊN SỬ THƯƠNG HIỆU',
    heading: 'Hành trình phát triển qua từng cột mốc của {{business.name}}',
    intro:
      'Chạm vào từng mốc năm để khám phá chặng đường trưởng thành từ căn bếp nhỏ đến điểm đến ẩm thực chuẩn mực hôm nay.',
    milestones: DEFAULT_MILESTONES,
    backgroundColor: '#fffbeb',
    textColor: '#292524',
    accentColor: '#b45309',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề hành trình', type: 'text' },
    { key: 'intro', label: 'Đoạn dẫn mở đầu', type: 'textarea' },
    {
      key: 'milestones',
      label: 'Danh sách mốc năm trên trục ngang',
      type: 'cardList',
      itemLabel: 'Cột mốc',
      addLabel: 'Thêm mốc năm',
      titleKey: 'year',
      subtitleKey: 'title',
      imageKey: 'image',
      defaultItems: DEFAULT_MILESTONES,
      defaultItem: NEW_MILESTONE,
      normalizeItem: normalizeMilestoneItem,
      fields: [
        { key: 'year', label: 'Năm / Giai đoạn', type: 'text' },
        { key: 'title', label: 'Tiêu đề cột mốc', type: 'text' },
        { key: 'highlight', label: 'Con số / Dấu ấn tiêu biểu', type: 'text' },
        { key: 'desc', label: 'Câu chuyện giai đoạn này', type: 'textarea' },
        { key: 'image', label: 'Ảnh tư liệu giai đoạn', type: 'image' },
      ],
    },
    { key: 'accentColor', label: 'Màu chủ đạo', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn nhỏ (Badge)', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền khung câu chuyện', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền khung câu chuyện', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Tiêu đề trong khung', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Nội dung trong khung', type: 'color', group: 'card' },
  ],
};

export default function AboutTimelineHeritage(props) {
  const { eyebrow = '', heading = '', intro = '', sectionId } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#b45309',
    backgroundColor: '#fffbeb',
    textColor: '#292524',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'about');

  const { items: milestones, addCard, removeCard } = useCanvasCardList({
    propKey: 'milestones',
    resolvedProps: props,
    defaultItems: DEFAULT_MILESTONES,
    newItemTemplate: NEW_MILESTONE,
    normalizeItem: normalizeMilestoneItem,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIdx = milestones.length > 0 ? Math.min(activeIndex, milestones.length - 1) : 0;
  const activeMilestone = milestones[safeIdx] || DEFAULT_MILESTONES[0];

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
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Tiêu đề trung tâm */}
        <div className="mx-auto max-w-3xl text-center space-y-3">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.05}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
              >
                <History className="h-3.5 w-3.5" />
                {eyebrow}
              </span>
            </ScrollReveal>
          )}
          <ScrollReveal
            as="h2"
            direction="up"
            delay={0.14}
            className="font-serif text-balance text-2xl font-bold sm:text-4xl"
            style={{ color: theme.titleColor }}
          >
            {heading}
          </ScrollReveal>
          {intro && (
            <ScrollReveal
              as="p"
              direction="up"
              delay={0.22}
              className="text-pretty text-sm sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {intro}
            </ScrollReveal>
          )}
        </div>

        {/* Trục thời gian ngang (Horizontal Milestone Stepper) */}
        <div className="relative">
          <div
            className="hidden h-0.5 w-full sm:block"
            style={{
              backgroundColor: theme.isDarkBg ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)',
            }}
          />
          <StaggerContainer
            stagger={0.08}
            className="grid grid-cols-2 gap-3 sm:-mt-5 sm:grid-cols-4 sm:gap-4"
          >
            {milestones.map((item, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <StaggerItem key={idx}>
                  <HoverLiftCard
                    lift={4}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActiveIndex(idx);
                    }}
                    className="relative flex h-full flex-col items-center rounded-2xl border p-3.5 text-center transition-all cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? theme.badgeBgColor : theme.cardBgColor,
                      borderColor: isSelected ? theme.accentColor : theme.cardBorderColor,
                      color: isSelected ? theme.badgeTextColor : theme.cardTitleColor,
                    }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá cột mốc ${item.year || idx + 1}`}
                      onClick={() => removeCard(idx)}
                    />
                    <span
                      className={`mb-1.5 hidden h-3.5 w-3.5 rounded-full ring-4 transition-transform sm:block ${
                        isSelected ? 'scale-125' : ''
                      }`}
                      style={{
                        backgroundColor: isSelected ? theme.badgeTextColor : theme.accentColor,
                        ringColor: theme.backgroundColor,
                      }}
                    />
                    <span className="font-serif text-xl font-black tracking-wide sm:text-2xl">
                      <AnimatedCounter value={item.year} duration={1.1} />
                    </span>
                    <span className="mt-1 text-[11px] font-semibold leading-snug opacity-90">
                      {item.title}
                    </span>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <CanvasAddCardBar
            label="Thêm mốc năm hành trình"
            isEmpty={milestones.length === 0}
            dark={theme.isDarkBg}
            onClick={() => addCard()}
          />
        </div>

        {/* Khung Chi Tiết Cột Mốc Đang Chọn */}
        {activeMilestone && (
          <ScrollReveal
            direction="up"
            delay={0.18}
            className="overflow-hidden rounded-3xl border shadow-xl"
            style={{
              backgroundColor: theme.cardBgColor,
              borderColor: theme.cardBorderColor,
            }}
          >
            <div key={safeIdx} className="agy-tab-swap grid grid-cols-1 lg:grid-cols-12">
              {activeMilestone.image && (
                <div className="relative h-64 overflow-hidden sm:h-80 lg:col-span-6 lg:h-auto lg:min-h-[340px]">
                  <ImageMaskReveal
                    src={activeMilestone.image}
                    alt={activeMilestone.title}
                    direction="left"
                    hoverZoom
                    className="absolute inset-0 h-full w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                  <div
                    className="absolute left-4 top-4 z-10 rounded-xl px-3.5 py-1.5 font-serif text-lg font-black shadow-lg"
                    style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                  >
                    Năm {activeMilestone.year}
                  </div>
                </div>
              )}

              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
                <div className="space-y-4">
                  {activeMilestone.highlight && (
                    <div
                      className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold"
                      style={{
                        borderColor: theme.cardBorderColor,
                        color: theme.priceColor,
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{activeMilestone.highlight}</span>
                    </div>
                  )}

                  <h3
                    className="font-serif text-2xl font-bold leading-snug sm:text-3xl"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {activeMilestone.title}
                  </h3>

                  {activeMilestone.desc && (
                    <p
                      className="text-sm leading-relaxed sm:text-base"
                      style={{ color: theme.cardTextColor }}
                    >
                      {activeMilestone.desc}
                    </p>
                  )}
                </div>

                {milestones.length > 1 && (
                  <div
                    className="mt-8 flex items-center justify-between border-t pt-4"
                    style={{ borderColor: theme.cardBorderColor }}
                  >
                    <span className="font-mono text-xs font-bold" style={{ color: theme.cardTextColor }}>
                      Cột mốc {safeIdx + 1} / {milestones.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((i) => (i - 1 + milestones.length) % milestones.length)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer"
                        style={{
                          borderColor: theme.cardBorderColor,
                          color: theme.cardTitleColor,
                        }}
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>Trước</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex((i) => (i + 1) % milestones.length)}
                        className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-bold cursor-pointer"
                        style={{
                          borderColor: theme.cardBorderColor,
                          color: theme.cardTitleColor,
                        }}
                      >
                        <span>Tiếp</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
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
