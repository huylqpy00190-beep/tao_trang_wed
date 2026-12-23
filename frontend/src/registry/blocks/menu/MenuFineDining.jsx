import React, { useState } from 'react';
import { Wine, Sparkles, Eye, ChevronDown, ArrowRight } from 'lucide-react';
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
  ShineButton,
  StaggerContainer,
  StaggerItem,
  useBuilderMotionMode,
  withAlpha,
} from '../../../components/motion/index.js';
import './menusMotion.css';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

const DEFAULT_COURSES = [
  {
    courseCode: 'Course I · Amuse-Bouche',
    name: 'Hàu Pháp Gillardeau & Bọt Champagne Táo Xanh',
    price: '420.000đ',
    pairing: 'Dom Pérignon Vintage Brut · 8°C',
    desc: 'Hàu tươi ướp lạnh trên đá tuyết, điểm trứng cá tầm Caviar Oscietra và giấm hành tím Pháp.',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    courseCode: 'Course II · Entrée Chaude',
    name: 'Gan Ngỗng Pháp Áp Chảo & Sung Tươi Rượu Port',
    price: '560.000đ',
    pairing: 'Château d’Yquem Sauternes · 10°C',
    desc: 'Gan ngỗng vùng Périgord áp chảo vàng giòn bên ngoài, mềm tan bên trong cùng bánh Brioche bơ nâu.',
    image:
      'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=80',
  },
  {
    courseCode: 'Course III · Poisson de Mer',
    name: 'Cá Tuyết Đen Bắc Cực & Sốt Bơ Nhụy Hoa Nghệ Tây',
    price: '790.000đ',
    pairing: 'Puligny-Montrachet Premier Cru · 11°C',
    desc: 'Phi lê cá tuyết nấu chậm ở 54°C giữ trọn độ mọng, dùng kèm măng tây trắng và sốt Saffron.',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    courseCode: 'Course IV · Pièce de Résistance',
    name: 'Thăn Nội Bò Wagyu A5 & Nấm Truffle Đen Périgord',
    price: '1.480.000đ',
    pairing: 'Château Margaux Grand Cru Classé · 16°C',
    desc: 'Thăn nội Wagyu nướng chuẩn Medium Rare trên gỗ sồi, rưới nước cốt xương bò hầm 48 giờ.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80',
  },
  {
    courseCode: 'Course V · Grand Dessert',
    name: 'Quả Cầu Vàng Sô-cô-la Valrhona 72% & Grand Marnier',
    price: '320.000đ',
    pairing: 'Taylor’s 20 Year Old Tawny Port · 14°C',
    desc: 'Sô-cô-la nóng rót trực tiếp tại bàn làm tan chảy lớp vỏ cacao mỏng lộ nhân kem hạt phỉ.',
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_COURSE_ITEM = {
  courseCode: 'Course VI · Sélection du Chef',
  name: 'Tuyệt Phẩm Mới Theo Mùa',
  price: '680.000đ',
  pairing: 'Bourgogne Pinot Noir · 15°C',
  desc: 'Sáng tạo mới từ Bếp trưởng sử dụng nguyên liệu thượng hạng nhập khẩu trong tuần.',
  image:
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
};

function normalizeCourseItem(item = {}, idx = 0) {
  const fb = DEFAULT_COURSES[idx % DEFAULT_COURSES.length];
  return {
    ...item,
    courseCode: item.courseCode || item.tag || `Course 0${idx + 1}`,
    name: item.name || fb.name,
    price: item.price || item.unit || fb.price,
    pairing: item.pairing || item.origin || fb.pairing,
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuFineDiningConfig = {
  type: 'MenuFineDining',
  category: '04_menu',
  variantCode: '01 · Fine Dining',
  iconName: 'Crown',
  label: '01 · Fine Dining Tasting Manuscript (Dotted List & Hover Reveal)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'MENU DÉGUSTATION · GIAO HƯỞNG ẨM THỰC',
    heading: 'Hành Trình 5 Chương Vị Giác & Rượu Vang Thượng Hạng',
    subheading:
      'Rê chuột lên từng chương món để hiện kính lúp ảnh nghệ thuật hoặc chạm để mở rộng hồ sơ món & gợi ý rượu vang.',
    courses: DEFAULT_COURSES,
    sommelierNote: 'Thực đơn Tasting trọn gói 5 món: 3.150.000đ / Khách · Wine Pairing: +1.250.000đ',
    ctaLabel: 'Đặt bàn thưởng thức Tasting',
    ctaHref: '#booking',
    backgroundColor: '#0c0a09',
    textColor: '#f5f5f4',
    accentColor: '#d4af37',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả dẫn nhập', type: 'textarea' },
    {
      key: 'courses',
      label: 'Danh sách các chương món (Tasting Courses)',
      type: 'cardList',
      itemLabel: 'Chương món',
      addLabel: 'Thêm chương món',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_COURSES,
      defaultItem: NEW_COURSE_ITEM,
      normalizeItem: normalizeCourseItem,
      fields: [
        { key: 'courseCode', label: 'Thứ tự / Tên chương (VD: Course I)', type: 'text' },
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'price', label: 'Giá gọi lẻ / Định lượng', type: 'text' },
        { key: 'pairing', label: 'Gợi ý Rượu vang (Wine Pairing)', type: 'text' },
        { key: 'desc', label: 'Mô tả thành phần & kỹ thuật', type: 'textarea' },
        { key: 'image', label: 'Ảnh nghệ thuật món ăn (Hiện khi Hover/Chạm)', type: 'image' },
      ],
    },
    { key: 'sommelierNote', label: 'Ghi chú gói Tasting & Sommelier', type: 'text' },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu vàng ánh kim điểm nhấn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền tờ thực đơn Michelin', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền vàng mảnh tờ thực đơn', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món ăn', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món ăn', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuFineDining(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    sommelierNote = '',
    ctaLabel = 'Đặt bàn thưởng thức Tasting',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d4af37',
    backgroundColor: '#0c0a09',
    textColor: '#f5f5f4',
    darkCardBgColor: '#151210',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items: courses, addCard, removeCard } = useCanvasCardList({
    propKey: 'courses',
    resolvedProps: props,
    defaultItems: DEFAULT_COURSES,
    newItemTemplate: NEW_COURSE_ITEM,
    normalizeItem: normalizeCourseItem,
  });

  // hoveredIdx hiển thị kính lúp ảnh nổi bên lề Desktop; expandedIdx mở ngăn ảnh chi tiết khi bấm
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [expandedIdx, setExpandedIdx] = useState(0);

  const brassHairline = withAlpha(theme.accentColor, 0.34);

  return (
    <section
      id={resolvedSectionId}
      className="relative w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      {/* Hào quang ánh nến trung tâm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 z-0 h-96 w-[620px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${withAlpha(theme.accentColor, 0.14)} 0%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Tờ Ấn Phẩm Thực Đơn Căn Tâm Viền Đôi (Centered Couture Manuscript Sheet) */}
        <div
          className="relative border p-2.5 shadow-2xl sm:p-4"
          style={{
            backgroundColor: props.cardBgColor || theme.cardBgColor,
            borderColor: brassHairline,
          }}
        >
          <div
            className="border px-5 py-10 sm:px-12 sm:py-14"
            style={{ borderColor: withAlpha(theme.accentColor, 0.2) }}
          >
            {/* Quốc huy & Tiêu đề Ấn phẩm căn giữa */}
            <ScrollReveal direction="up" className="mx-auto max-w-2xl text-center">
              {eyebrow && (
                <div className="inline-flex items-center justify-center gap-3">
                  <span className="h-[1px] w-7 sm:w-10" style={{ backgroundColor: theme.accentColor }} />
                  <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                  <span
                    className="text-[10.5px] font-semibold uppercase tracking-[0.28em]"
                    style={{ color: theme.accentColor }}
                  >
                    {eyebrow}
                  </span>
                  <span className="h-[1px] w-7 sm:w-10" style={{ backgroundColor: theme.accentColor }} />
                </div>
              )}

              {heading && (
                <h2
                  className="mt-4 font-serif text-3xl font-normal leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]"
                  style={{ color: theme.titleColor }}
                >
                  {heading}
                </h2>
              )}

              {subheading && (
                <p
                  className="mx-auto mt-3 max-w-xl text-xs leading-relaxed opacity-80 text-pretty sm:text-sm"
                  style={{ color: theme.subtitleColor }}
                >
                  {subheading}
                </p>
              )}

              {/* Hoa văn kim cương chia chương */}
              <div className="mt-7 flex items-center justify-center gap-3 opacity-60">
                <span className="h-[1px] w-16" style={{ backgroundColor: theme.accentColor }} />
                <span
                  className="h-2 w-2 rotate-45 border"
                  style={{ borderColor: theme.accentColor }}
                />
                <span className="h-[1px] w-16" style={{ backgroundColor: theme.accentColor }} />
              </div>
            </ScrollReveal>

            {/* Danh sách thực đơn 1 cột nối chấm mảnh + Hover Floating Portrait Reveal + Click Drawer */}
            <StaggerContainer stagger={0.075} className="mt-10 divide-y" style={{ borderColor: withAlpha(theme.accentColor, 0.15) }}>
              {courses.map((course, idx) => {
                const isExpanded = expandedIdx === idx;
                const isHovered = hoveredIdx === idx;
                const roman = ROMAN_NUMERALS[idx] || String(idx + 1);

                return (
                  <StaggerItem key={`${course.name}-${idx}`} direction="up" distance={16}>
                    <div
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                      className="group relative py-6 transition-colors first:pt-2 sm:py-7"
                      style={{ borderColor: withAlpha(theme.accentColor, 0.15) }}
                    >
                      <CanvasCardDeleteButton
                        title="Xoá chương món này"
                        onClick={() => removeCard(idx)}
                      />

                      {/* Thanh vàng tự vẽ bên lề trái khi đang mở/hover */}
                      {(isExpanded || isHovered) && (
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-y-4 -left-3 w-[2px] sm:-left-6 ${
                            isEditMode ? '' : 'mfd-active-gold-bar'
                          }`}
                          style={{ backgroundColor: theme.accentColor }}
                        />
                      )}

                      {/* Kính lúp ảnh nổi (Floating Hover Image Reveal) trên Desktop khi rê chuột */}
                      {isHovered && !isExpanded && course.image && !isEditMode && (
                        <div
                          aria-hidden="true"
                          className="mfd-loupe-card pointer-events-none absolute -top-4 right-4 z-30 hidden w-52 overflow-hidden rounded-xl border p-1.5 shadow-2xl lg:block"
                          style={{
                            backgroundColor: theme.backgroundColor,
                            borderColor: theme.accentColor,
                          }}
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                            <img
                              src={course.image}
                              alt={course.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          {course.courseCode && (
                            <div
                              className="mt-1.5 px-1 text-center text-[9.5px] font-bold uppercase leading-snug tracking-[0.16em]"
                              style={{ color: theme.accentColor }}
                            >
                              {course.courseCode}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Hàng tiêu đề chương: Số La Mã + Tên chương + Nút xem ảnh */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2.5">
                          <span
                            className="inline-flex h-6 min-w-[26px] items-center justify-center border px-1.5 font-serif text-xs font-semibold"
                            style={{
                              borderColor: brassHairline,
                              color: theme.accentColor,
                            }}
                          >
                            {roman}
                          </span>
                          {course.courseCode && (
                            <span
                              className="whitespace-nowrap text-[10.5px] font-bold uppercase tracking-[0.22em]"
                              style={{ color: theme.accentColor }}
                            >
                              {course.courseCode}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedIdx((prev) => (prev === idx ? -1 : idx))}
                          className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium opacity-75 transition-opacity hover:opacity-100"
                          style={{ color: theme.accentColor }}
                        >
                          <Eye className="h-3 w-3 shrink-0" />
                          <span>{isExpanded ? 'Thu gọn ảnh' : 'Xem đĩa trình bày'}</span>
                          <ChevronDown
                            className={`h-3 w-3 transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {/* Tên món — Đường chấm vàng mảnh nối — Giá tiền */}
                      <div
                        onClick={() => setExpandedIdx((prev) => (prev === idx ? -1 : idx))}
                        className="mt-2 flex cursor-pointer items-baseline gap-3"
                      >
                        <h3
                          className="font-serif text-xl font-medium leading-[1.24] transition-colors sm:text-2xl"
                          style={{ color: theme.cardTitleColor }}
                        >
                          {course.name}
                        </h3>

                        <span
                          aria-hidden="true"
                          className={`hidden min-w-[32px] flex-1 border-b border-dotted sm:inline-block ${
                            isEditMode ? 'opacity-45' : 'mfd-dotted-leader'
                          }`}
                          style={{ borderColor: withAlpha(theme.accentColor, 0.55) }}
                        />

                        {course.price && (
                          <span
                            className="shrink-0 whitespace-nowrap font-serif text-lg font-bold sm:text-xl"
                            style={{ color: theme.priceColor }}
                          >
                            {course.price}
                          </span>
                        )}
                      </div>

                      {/* Mô tả món & Gợi ý rượu vang Sommelier */}
                      {course.desc && (
                        <p
                          className="mt-2 max-w-2xl text-xs leading-relaxed opacity-80 text-pretty sm:text-sm"
                          style={{ color: theme.cardTextColor }}
                        >
                          {course.desc}
                        </p>
                      )}

                      {course.pairing && (
                        <div className="mt-2.5 inline-flex max-w-full items-start gap-2 font-serif text-xs italic leading-snug sm:text-sm"
                          style={{ color: theme.accentColor }}
                        >
                          <Wine className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>Sommelier Pairing: {course.pairing}</span>
                        </div>
                      )}

                      {/* Ngăn mở rộng ảnh đĩa trình bày (CSS Grid 0fr -> 1fr mượt mà trên mọi thiết bị) */}
                      {course.image && (
                        <div
                          className="mfd-drawer-grid"
                          data-open={isExpanded ? 'true' : 'false'}
                        >
                          <div className="mfd-drawer-inner">
                            {isExpanded && (
                              <div
                                className="mt-4 flex flex-col gap-4 rounded-xl border p-3 sm:flex-row sm:items-center"
                                style={{
                                  borderColor: withAlpha(theme.accentColor, 0.28),
                                  backgroundColor: withAlpha(theme.backgroundColor, 0.55),
                                }}
                              >
                                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg sm:w-56 shrink-0">
                                  <img
                                    src={course.image}
                                    alt={course.name}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 flex-1 space-y-1.5 text-xs">
                                  <div
                                    className="font-bold uppercase tracking-[0.18em]"
                                    style={{ color: theme.accentColor }}
                                  >
                                    Nghệ thuật bài trí & Nhiệt độ phục vụ
                                  </div>
                                  <p
                                    className="leading-relaxed opacity-85 text-pretty"
                                    style={{ color: theme.cardTextColor }}
                                  >
                                    {course.desc}
                                  </p>
                                  {course.pairing && (
                                    <div
                                      className="pt-1 font-semibold"
                                      style={{ color: theme.cardTitleColor }}
                                    >
                                      Ly vang khuyến nghị: {course.pairing}
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <CanvasAddCardBar
              label="Thêm chương món vào tờ thực đơn"
              isEmpty={courses.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />

            {/* Chân tờ thực đơn: Ghi chú trọn gói Sommelier + Nút Đặt bàn */}
            <div
              className="mt-8 border-t pt-8 text-center"
              style={{ borderColor: brassHairline }}
            >
              {sommelierNote && (
                <p
                  className="mx-auto mb-6 max-w-xl font-serif text-sm italic leading-relaxed opacity-90 text-pretty sm:text-base"
                  style={{ color: theme.cardTitleColor }}
                >
                  {sommelierNote}
                </p>
              )}

              {ctaLabel && (
                <ShineButton
                  href={ctaHref}
                  onClick={handleAnchorClick}
                  periodic
                  className="inline-flex items-center justify-center gap-2.5 border border-transparent px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em] shadow-lg no-underline"
                  style={{
                    backgroundColor: theme.buttonBgColor,
                    color: theme.buttonTextColor,
                  }}
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </ShineButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
