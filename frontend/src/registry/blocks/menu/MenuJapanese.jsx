import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
  useBuilderMotionMode,
  withAlpha,
} from '../../../components/motion/index.js';
import './menusMotion.css';

const DEFAULT_KAISEKI_ITEMS = [
  {
    name: 'Otoro Cá Ngừ Vây Xanh Oma Ủ Tuyết 14 Ngày',
    jpName: '大間産 本鮪大トロ',
    price: '480.000đ',
    origin: 'Chợ đấu giá Toyosu · Cơm giấm đỏ Akazu',
    chefPick: true,
    desc: 'Phần bụng cá ngừ béo ngậy khứa vân Karashi tinh xảo, tan ngay trên đầu lưỡi cùng Wasabi tươi mài tay.',
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Nhum Biển Vàng Bafun Uni Hokkaido & Rong Nori Nướng',
    jpName: '北海道産 馬糞雲丹',
    price: '540.000đ',
    origin: 'Hokkaido lạnh sâu · Rong biển Ariake',
    chefPick: true,
    desc: 'Nhum biển tươi ngọt hậu sữa biển tự nhiên, trao tận tay thực khách ngay trên quầy gỗ bách Hinoki.',
    image:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Bào Ngư Đen Hấp Rượu Sake Junmai & Sốt Gan Ấm',
    jpName: '黒鮑 酒蒸し 肝ソース',
    price: '620.000đ',
    origin: 'Hấp chậm 4 giờ · Sake Junmai Daiginjo',
    chefPick: false,
    desc: 'Thịt bào ngư mềm dẻo thấm hương Sake cổ truyền, chấm quyện sốt gan bào ngư béo đậm rồi trộn cơm nóng.',
    image:
      'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Cá Tuyết Ngân Vũ Nướng Tương Saikyo Miso Kyoto',
    jpName: '銀鱈 西京焼き',
    price: '450.000đ',
    origin: 'Ủ Miso trắng 72 giờ · Than Binchotan',
    chefPick: true,
    desc: 'Lớp da cá cháy cạnh thơm ngọt hương tương trắng Kyoto, điểm củ sen ngâm giấm mơ truyền thống.',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Trứng Hấp Chawanmushi Cua Tuyết & Nấm Matsutake',
    jpName: '松茸とズワイ蟹の茶碗蒸し',
    price: '290.000đ',
    origin: 'Nước dùng Dashi tảo bẹ Rishiri',
    chefPick: false,
    desc: 'Mặt trứng mịn như lụa giữ trọn hương thơm thanh tao của nấm thông rừng Matsutake và thịt cua tuyết.',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=80',
  },
];

const NEW_KAISEKI_ITEM = {
  name: 'Tuyệt Phẩm Omakase Theo Mùa',
  jpName: '季節の逸品',
  price: '420.000đ',
  origin: 'Tuyển chọn trực tiếp từ Nhật Bản',
  chefPick: true,
  desc: 'Chế biến trực tiếp trước mặt thực khách theo triết lý Shun — mùa nào thức nấy tươi rực rỡ nhất.',
  image:
    'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80',
};

function normalizeKaisekiItem(item = {}, idx = 0) {
  const fb = DEFAULT_KAISEKI_ITEMS[idx % DEFAULT_KAISEKI_ITEMS.length];
  return {
    ...item,
    name: item.name || fb.name,
    jpName: item.jpName || item.tag || fb.jpName,
    price: item.price || item.unit || fb.price,
    origin: item.origin || item.pairing || fb.origin,
    chefPick:
      typeof item.chefPick === 'boolean'
        ? item.chefPick
        : Boolean(item.featured || idx === 0 || idx === 1),
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuJapaneseConfig = {
  type: 'MenuJapanese',
  category: '04_menu',
  variantCode: '03 · Japanese Kaiseki',
  iconName: 'Compass',
  label: '03 · Japanese Kaiseki & Omakase (Shoji Hairline Grid)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    verticalSeasonLabel: '旬の味覚 · SHUN OMAKASE SELECTION',
    eyebrow: 'お品書き · THỰC ĐƠN QUẦY GỖ HINOKI',
    heading: 'Tinh Hoa Sushi Edomae & Mỹ Vị Bốn Mùa Nhật Bản',
    subheading:
      'Mỗi món có đóng triện đỏ 薦 là tuyệt phẩm Itamae khuyến nghị trong tuần theo nguồn hải sản đấu giá sáng sớm.',
    stampChar: '薦',
    items: DEFAULT_KAISEKI_ITEMS,
    ctaLabel: 'Đặt ghế quầy Hinoki (14 chỗ)',
    ctaHref: '#booking',
    backgroundColor: '#f6f1e7',
    textColor: '#1c1917',
    accentColor: '#b91c1c',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'verticalSeasonLabel', label: 'Dòng chữ mùa chạy dọc bên trái', type: 'text' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả triết lý thực đơn', type: 'textarea' },
    { key: 'stampChar', label: 'Chữ Hán trên dấu triện đỏ (1–2 ký tự)', type: 'text' },
    {
      key: 'items',
      label: 'Danh sách món Omakase / Kaiseki',
      type: 'cardList',
      itemLabel: 'Món Nhật',
      addLabel: 'Thêm món Omakase',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_KAISEKI_ITEMS,
      defaultItem: NEW_KAISEKI_ITEM,
      normalizeItem: normalizeKaisekiItem,
      fields: [
        { key: 'name', label: 'Tên món tiếng Việt', type: 'text' },
        { key: 'jpName', label: 'Tên tiếng Nhật / Phiên âm', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'origin', label: 'Xuất xứ nguyên liệu & Kỹ thuật', type: 'text' },
        { key: 'chefPick', label: 'Đóng dấu triện đỏ Chef’s Pick', type: 'boolean' },
        { key: 'desc', label: 'Mô tả hương vị', type: 'textarea' },
        { key: 'image', label: 'Ảnh món ăn', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt ghế Hinoki', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt ghế', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền giấy Washi', type: 'color' },
    { key: 'textColor', label: 'Màu mực chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu sơn son dấu triện', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền ô lưới Shoji', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Màu đường kẻ Shoji 1px', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuJapanese(props) {
  const {
    verticalSeasonLabel = '旬の味覚 · SHUN OMAKASE SELECTION',
    eyebrow = '',
    heading = '',
    subheading = '',
    stampChar = '薦',
    ctaLabel = 'Đặt ghế quầy Hinoki (14 chỗ)',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#b91c1c',
    backgroundColor: '#f6f1e7',
    textColor: '#1c1917',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items, addCard, removeCard } = useCanvasCardList({
    propKey: 'items',
    resolvedProps: props,
    defaultItems: DEFAULT_KAISEKI_ITEMS,
    newItemTemplate: NEW_KAISEKI_ITEM,
    normalizeItem: normalizeKaisekiItem,
  });

  const [selectedIdx, setSelectedIdx] = useState(0);
  const safeIdx = items.length > 0 ? Math.min(selectedIdx, items.length - 1) : 0;
  const spotlightItem = items[safeIdx] || DEFAULT_KAISEKI_ITEMS[0];
  const hairline = withAlpha(theme.textColor, theme.isDarkBg ? 0.18 : 0.16);

  return (
    <section
      id={resolvedSectionId}
      className="w-full px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header kiến trúc Zen */}
        <ScrollReveal direction="up" className="max-w-3xl">
          {eyebrow && (
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-2 w-2"
                style={{ backgroundColor: theme.accentColor }}
              />
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.26em]"
                style={{ color: theme.accentColor }}
              >
                {eyebrow}
              </span>
            </div>
          )}

          {heading && (
            <h2
              className="mt-3 font-serif text-3xl font-light leading-[1.2] tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
          )}

          {subheading && (
            <p
              className="mt-3 max-w-2xl text-sm leading-relaxed opacity-80 text-pretty sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </ScrollReveal>

        {/* Khung lưới Shoji Hairline 1px */}
        <div
          className="relative mt-11 border"
          style={{
            borderColor: hairline,
            backgroundColor: theme.cardBgColor,
          }}
        >
          {/* Đường viền ngang tự vẽ phía trên */}
          {!isEditMode && (
            <span
              aria-hidden="true"
              className="mjp-hairline-x pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
              style={{ backgroundColor: theme.accentColor }}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[54px_minmax(0,5fr)_minmax(0,7fr)]">
            {/* Cột 1: Thanh chữ mùa dọc Tategaki bên mép trái */}
            <aside
              className="hidden flex-col items-center justify-between border-r py-8 lg:flex"
              style={{ borderColor: hairline }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: theme.accentColor }}
              />
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.3em] opacity-65 [writing-mode:vertical-rl]"
                style={{ color: theme.cardTitleColor }}
              >
                {verticalSeasonLabel}
              </span>
              <span className="font-serif text-xs opacity-50">一期一会</span>
            </aside>

            {/* Cột 2: Món Đặc Trưng Lớn (Tokonoma Signature Spotlight) */}
            <div
              className="flex flex-col justify-between border-b p-5 sm:p-7 lg:border-r lg:border-b-0"
              style={{ borderColor: hairline }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.22em] opacity-65"
                    style={{ color: theme.cardTextColor }}
                  >
                    {String(safeIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · TOKONOMA
                  </span>

                  {spotlightItem?.chefPick && (
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] font-serif text-xs font-bold shadow-sm ${
                        isEditMode ? '' : 'mjp-hanko-stamp'
                      }`}
                      style={{
                        backgroundColor: theme.accentColor,
                        color: '#fff8f1',
                      }}
                      title="Itamae Chef’s Pick"
                    >
                      {String(stampChar || '薦').slice(0, 2)}
                    </span>
                  )}
                </div>

                {/* Khung ảnh mở kiểu Brush / Curtain Reveal */}
                <div className="mt-4 aspect-[4/3] w-full overflow-hidden border p-1.5" style={{ borderColor: hairline }}>
                  {spotlightItem?.image && (
                    <img
                      key={`${spotlightItem.image}-${safeIdx}`}
                      src={spotlightItem.image}
                      alt={spotlightItem.name}
                      className={`h-full w-full object-cover ${
                        isEditMode ? '' : 'mjp-brush-reveal'
                      }`}
                    />
                  )}
                </div>

                <div className="mt-5">
                  {spotlightItem?.jpName && (
                    <div
                      className="font-serif text-xs tracking-[0.18em] opacity-70"
                      style={{ color: theme.accentColor }}
                    >
                      {spotlightItem.jpName}
                    </div>
                  )}

                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h3
                      className="font-serif text-xl font-medium leading-[1.24] text-balance sm:text-2xl"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {spotlightItem?.name}
                    </h3>
                    {spotlightItem?.price && (
                      <span
                        className="shrink-0 whitespace-nowrap font-serif text-lg font-bold"
                        style={{ color: theme.priceColor }}
                      >
                        {spotlightItem.price}
                      </span>
                    )}
                  </div>

                  {spotlightItem?.origin && (
                    <div
                      className="mt-2 text-[11px] font-semibold uppercase tracking-[0.15em] opacity-70"
                      style={{ color: theme.cardTextColor }}
                    >
                      {spotlightItem.origin}
                    </div>
                  )}

                  {spotlightItem?.desc && (
                    <p
                      className="mt-2.5 text-xs leading-relaxed opacity-85 text-pretty sm:text-sm"
                      style={{ color: theme.cardTextColor }}
                    >
                      {spotlightItem.desc}
                    </p>
                  )}
                </div>
              </div>

              {ctaLabel && (
                <div className="mt-6 border-t pt-5" style={{ borderColor: hairline }}>
                  <ShineButton
                    href={ctaHref}
                    onClick={handleAnchorClick}
                    className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] no-underline"
                    style={{
                      backgroundColor: theme.buttonBgColor,
                      color: theme.buttonTextColor,
                    }}
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </ShineButton>
                </div>
              )}
            </div>

            {/* Cột 3: Danh sách món tinh gọn phân cách Hairline 1px + Dấu triện đỏ */}
            <div className="divide-y" style={{ borderColor: hairline }}>
              {items.map((item, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <div
                    key={`${item.name}-${idx}`}
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onFocus={() => setSelectedIdx(idx)}
                    onClick={() => setSelectedIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedIdx(idx);
                      }
                    }}
                    className="group relative flex cursor-pointer items-start gap-4 p-4 transition-colors sm:p-5"
                    style={{
                      borderColor: hairline,
                      backgroundColor: isSelected
                        ? withAlpha(theme.accentColor, theme.isDarkBg ? 0.12 : 0.06)
                        : 'transparent',
                    }}
                  >
                    <CanvasCardDeleteButton
                      title="Xoá món Nhật này"
                      onClick={() => removeCard(idx)}
                    />

                    {/* Chỉ số thứ tự tinh gọn */}
                    <span
                      className="mt-0.5 shrink-0 whitespace-nowrap font-mono text-xs font-semibold opacity-55"
                      style={{ color: isSelected ? theme.accentColor : theme.cardTextColor }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4
                              className="font-serif text-base font-medium leading-[1.24] sm:text-lg"
                              style={{ color: theme.cardTitleColor }}
                            >
                              {item.name}
                            </h4>

                            {/* Dấu triện đỏ Hanko cho món Chef's Pick */}
                            {item.chefPick && (
                              <span
                                className={`inline-flex h-5 items-center justify-center whitespace-nowrap rounded-[2px] border px-1.5 font-serif text-[10.5px] font-bold leading-none ${
                                  isEditMode ? '' : 'mjp-hanko-stamp'
                                }`}
                                style={{
                                  '--stamp-delay': `${0.16 + idx * 0.07}s`,
                                  borderColor: theme.accentColor,
                                  backgroundColor: theme.accentColor,
                                  color: '#fff8f1',
                                }}
                              >
                                {String(stampChar || '薦').slice(0, 2)} · Chef Pick
                              </span>
                            )}
                          </div>

                          {item.jpName && (
                            <div
                              className="mt-0.5 font-serif text-[11px] tracking-[0.14em] opacity-65"
                              style={{ color: theme.cardTextColor }}
                            >
                              {item.jpName}
                              {item.origin ? ` · ${item.origin}` : ''}
                            </div>
                          )}
                        </div>

                        {item.price && (
                          <span
                            className="shrink-0 whitespace-nowrap font-serif text-sm font-bold sm:text-base"
                            style={{ color: theme.priceColor }}
                          >
                            {item.price}
                          </span>
                        )}
                      </div>

                      {item.desc && (
                        <p
                          className="mt-1.5 text-xs leading-relaxed opacity-80 text-pretty"
                          style={{ color: theme.cardTextColor }}
                        >
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              <div className="p-4">
                <CanvasAddCardBar
                  label="Thêm món vào bảng Kaiseki"
                  isEmpty={items.length === 0}
                  dark={theme.isDarkBg}
                  onClick={() => addCard()}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
