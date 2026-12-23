import React, { useState } from 'react';
import { Flame, Thermometer, ArrowRight, Award } from 'lucide-react';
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

const DEFAULT_STEAK_CUTS = [
  {
    name: 'Tomahawk Black Angus Ủ Đá Muối 45 Ngày',
    weight: '1.1 kg · Phục vụ 2–3 khách',
    doneness: 'Medium Rare · 55°C',
    smokeWood: 'Gỗ Sồi Đỏ & Hương Thảo',
    price: '2.150.000đ',
    desc: 'Phần thăn lưng nguyên xương ủ khô trong hầm đá muối Himalaya, nướng trực tiếp trên than sồi đỏ 420°C tạo lớp vỏ cháy xém thơm ngậy.',
    image:
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Ribeye Wagyu Úc MB7+ Vân Cẩm Thạch',
    weight: '320g · Cắt dày 3.5cm',
    doneness: 'Medium Rare · 56°C',
    smokeWood: 'Than Trắng Binchotan',
    price: '1.180.000đ',
    desc: 'Vân mỡ cẩm thạch tan chảy đều trong từng thớ thịt mềm mọng, phục vụ kèm tỏi đen nướng nguyên củ và sốt tiêu xanh Phú Quốc.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Filet Mignon Thăn Nội Bò Mỹ Đốt Rượu Cognac',
    weight: '250g · Mềm tinh tuyển',
    doneness: 'Medium · 60°C',
    smokeWood: 'Bơ Nâu Pháp & Gỗ Táo',
    price: '890.000đ',
    desc: 'Phần thịt mềm nhất ít mỡ của bò Black Angus, áp chảo bơ thảo mộc rồi đốt rượu Cognac và rưới sốt vang đỏ Bordeaux cô đặc.',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Sườn Cừu Pháp Nướng Khói Thảo Mộc Rừng',
    weight: '380g · 4 Dẻ Sườn Non',
    doneness: 'Medium · 58°C',
    smokeWood: 'Củi Nhãn & Lá Xạ Hương',
    price: '760.000đ',
    desc: 'Sườn cừu non ướp lá Rosemary, hạt mùi rang và dầu ô-liu, nướng hồng tâm thịt dùng kèm khoai tây nghiền nấm Truffle.',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
  },
];

const NEW_STEAK_CUT = {
  name: 'Phần Thịt Nướng Lửa Củi Mới',
  weight: '300g · Cắt tay chuẩn bếp',
  doneness: 'Medium Rare · 55°C',
  smokeWood: 'Than Gỗ Sồi Đỏ',
  price: '790.000đ',
  desc: 'Nướng trực tiếp trên lò lửa củi nhiệt độ cao, giữ trọn nước thịt ngọt tự nhiên và hương khói đặc trưng.',
  image:
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
};

function normalizeSteakCut(item = {}, idx = 0) {
  const fb = DEFAULT_STEAK_CUTS[idx % DEFAULT_STEAK_CUTS.length];
  return {
    ...item,
    name: item.name || fb.name,
    weight: item.weight || item.tag || fb.weight,
    doneness: item.doneness || item.badge || fb.doneness,
    smokeWood: item.smokeWood || item.origin || item.pairing || fb.smokeWood,
    price: item.price || item.unit || fb.price,
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuWoodFireConfig = {
  type: 'MenuWoodFire',
  category: '04_menu',
  variantCode: '07 · Wood-Fire Grill',
  iconName: 'Flame',
  label: '07 · Wood-Fire Grill & Steakhouse (Spotlight Split)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'LÒ LỬA CỦI SỒI 420°C · DRY-AGED STEAKHOUSE',
    heading: 'Tuyển Tập Các Phần Thịt Ủ Khô & Món Nướng Lửa Hồng',
    subheading:
      'Chọn từng phần thịt bên trái để xem cận cảnh độ vân mỡ, trọng lượng cắt tay và khuyến nghị độ chín chuẩn từ Grill Master.',
    cuts: DEFAULT_STEAK_CUTS,
    ctaLabel: 'Đặt bàn thưởng thức Steak',
    ctaHref: '#booking',
    backgroundColor: '#130e0c',
    textColor: '#faf5f0',
    accentColor: '#ea580c',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn Steakhouse', type: 'text' },
    { key: 'subheading', label: 'Mô tả kỹ nghệ nướng củi', type: 'textarea' },
    {
      key: 'cuts',
      label: 'Danh sách phần thịt & thông số nướng',
      type: 'cardList',
      itemLabel: 'Phần thịt',
      addLabel: 'Thêm phần thịt nướng',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_STEAK_CUTS,
      defaultItem: NEW_STEAK_CUT,
      normalizeItem: normalizeSteakCut,
      fields: [
        { key: 'name', label: 'Tên phần thịt / Món nướng', type: 'text' },
        { key: 'weight', label: 'Trọng lượng & Khẩu phần (VD: 320g)', type: 'text' },
        { key: 'doneness', label: 'Độ chín chuẩn khuyến nghị (VD: Medium Rare · 55°C)', type: 'text' },
        { key: 'smokeWood', label: 'Loại gỗ xông khói / Sốt kèm', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'desc', label: 'Mô tả thớ thịt & hương vị', type: 'textarea' },
        { key: 'image', label: 'Ảnh cận cảnh món nướng', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền lò than tối', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu lửa than hồng điểm nhấn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền khung thịt & Spotlight', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền khung thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên phần thịt', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu thông số & mô tả', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuWoodFire(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    ctaLabel = 'Đặt bàn thưởng thức Steak',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#ea580c',
    backgroundColor: '#130e0c',
    textColor: '#faf5f0',
    darkCardBgColor: '#1f1714',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items: cuts, addCard, removeCard } = useCanvasCardList({
    propKey: 'cuts',
    resolvedProps: props,
    defaultItems: DEFAULT_STEAK_CUTS,
    newItemTemplate: NEW_STEAK_CUT,
    normalizeItem: normalizeSteakCut,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const safeIdx = cuts.length > 0 ? Math.min(activeIdx, cuts.length - 1) : 0;
  const activeCut = cuts[safeIdx] || DEFAULT_STEAK_CUTS[0];

  return (
    <section
      id={resolvedSectionId}
      className="relative w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        '--ember-col': theme.accentColor,
      }}
    >
      {/* Quầng lửa than hồng ấm phía sau khung Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] bottom-[10%] z-0 h-96 w-96 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${withAlpha(theme.accentColor, 0.24)} 0%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <ScrollReveal direction="up" className="max-w-3xl">
          {eyebrow && (
            <div
              className="inline-flex items-center gap-2 rounded-md border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{
                borderColor: withAlpha(theme.accentColor, 0.45),
                backgroundColor: withAlpha(theme.accentColor, 0.12),
                color: theme.accentColor,
              }}
            >
              <Flame className="h-3.5 w-3.5 shrink-0" />
              <span>{eyebrow}</span>
            </div>
          )}

          {heading && (
            <h2
              className="mt-3.5 font-serif text-3xl font-bold leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.65rem]"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
          )}

          {subheading && (
            <p
              className="mt-3 max-w-2xl text-sm leading-relaxed opacity-85 text-pretty sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </ScrollReveal>

        {/* Chia đôi 2 cột: Trái Danh sách thịt + thông số | Phải Sticky Spotlight Diagonal Swap */}
        <div className="mt-11 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Cột Trái (6 cột): Danh sách phần thịt với Ember Border Glow */}
          <div className="lg:col-span-6">
            <StaggerContainer stagger={0.075} className="space-y-3.5">
              {cuts.map((cut, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <StaggerItem key={`${cut.name}-${idx}`} direction="left" distance={20}>
                    <div
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveIdx(idx);
                        }
                      }}
                      className={`group relative cursor-pointer rounded-2xl border p-4 transition-all sm:p-5 ${
                        isSelected && !isEditMode ? 'mwf-ember-active' : ''
                      }`}
                      style={{
                        backgroundColor: isSelected
                          ? props.cardBgColor || theme.cardBgColor
                          : withAlpha(theme.cardBgColor, 0.45),
                        borderColor: isSelected
                          ? theme.accentColor
                          : withAlpha(theme.textColor, 0.12),
                      }}
                    >
                      <CanvasCardDeleteButton
                        title="Xoá phần thịt này"
                        onClick={() => removeCard(idx)}
                      />

                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="font-mono text-xs font-bold"
                              style={{ color: theme.accentColor }}
                            >
                              0{idx + 1}
                            </span>
                            <h3
                              className="font-serif text-lg font-bold leading-[1.22] sm:text-xl"
                              style={{ color: theme.cardTitleColor }}
                            >
                              {cut.name}
                            </h3>
                          </div>
                        </div>

                        {cut.price && (
                          <span
                            className="shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-sm font-extrabold sm:text-base"
                            style={{
                              backgroundColor: withAlpha(theme.accentColor, 0.16),
                              color: theme.priceColor,
                            }}
                          >
                            {cut.price}
                          </span>
                        )}
                      </div>

                      {/* Nhãn thông số Trọng lượng & Độ chín */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {cut.weight && (
                          <span
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold"
                            style={{
                              borderColor: withAlpha(theme.cardTextColor, 0.2),
                              color: theme.cardTextColor,
                            }}
                          >
                            <Award className="h-3 w-3 shrink-0" style={{ color: theme.accentColor }} />
                            <span>{cut.weight}</span>
                          </span>
                        )}

                        {cut.doneness && (
                          <span
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-bold"
                            style={{
                              backgroundColor: withAlpha(theme.accentColor, 0.15),
                              color: theme.accentColor,
                            }}
                          >
                            <Thermometer className="h-3 w-3 shrink-0" />
                            <span>{cut.doneness}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <CanvasAddCardBar
              label="Thêm phần thịt nướng mới"
              isEmpty={cuts.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />
          </div>

          {/* Cột Phải (6 cột): Sticky Spotlight tự đổi ảnh bằng Diagonal Curtain Swap */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div
              className="overflow-hidden rounded-3xl border p-4 shadow-2xl sm:p-6"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: withAlpha(theme.accentColor, 0.38),
              }}
            >
              <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-2xl bg-stone-950">
                {activeCut?.image && (
                  <img
                    key={`${activeCut.image}-${safeIdx}`}
                    src={activeCut.image}
                    alt={activeCut.name}
                    className={`h-full w-full object-cover ${
                      isEditMode ? '' : 'mwf-diagonal-swap'
                    }`}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                {/* Huy hiệu gỗ xông khói góc trên */}
                {activeCut?.smokeWood && (
                  <span
                    className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md"
                    style={{
                      borderColor: withAlpha(theme.accentColor, 0.55),
                      backgroundColor: 'rgba(19, 14, 12, 0.85)',
                      color: '#fed7aa',
                    }}
                  >
                    <Flame className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
                    <span>{activeCut.smokeWood}</span>
                  </span>
                )}

                <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-2 text-white">
                  {activeCut?.doneness && (
                    <span className="whitespace-nowrap rounded-md bg-black/70 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                      Chuẩn nhiệt tâm thịt: {activeCut.doneness}
                    </span>
                  )}
                  {activeCut?.price && (
                    <span
                      className="whitespace-nowrap rounded-xl px-3.5 py-1.5 text-sm font-black shadow-lg"
                      style={{
                        backgroundColor: theme.accentColor,
                        color: '#ffffff',
                      }}
                    >
                      {activeCut.price}
                    </span>
                  )}
                </div>
              </div>

              {/* Mô tả chi tiết của phần thịt đang chọn */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    className="font-serif text-xl font-bold leading-[1.22] text-balance sm:text-2xl"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {activeCut?.name}
                  </h3>
                  {activeCut?.weight && (
                    <span
                      className="whitespace-nowrap text-xs font-bold uppercase tracking-wider"
                      style={{ color: theme.accentColor }}
                    >
                      {activeCut.weight}
                    </span>
                  )}
                </div>

                {activeCut?.desc && (
                  <p
                    className="mt-3 text-xs leading-relaxed opacity-85 text-pretty sm:text-sm"
                    style={{ color: theme.cardTextColor }}
                  >
                    {activeCut.desc}
                  </p>
                )}

                {ctaLabel && (
                  <div className="mt-6">
                    <ShineButton
                      href={ctaHref}
                      onClick={handleAnchorClick}
                      periodic
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] shadow-lg no-underline sm:text-sm"
                      style={{
                        backgroundColor: theme.buttonBgColor,
                        color: theme.buttonTextColor,
                      }}
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </ShineButton>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
