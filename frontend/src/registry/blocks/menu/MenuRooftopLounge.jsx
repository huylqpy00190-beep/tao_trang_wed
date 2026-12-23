import React, { useCallback } from 'react';
import { Sparkles, Wine, ArrowRight } from 'lucide-react';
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
  useInViewOnce,
  withAlpha,
} from '../../../components/motion/index.js';
import './menusMotion.css';

const DEFAULT_LOUNGE_ITEMS = [
  {
    name: 'Smoked Amber Negroni Tầng Mây',
    category: 'Signature Cocktail',
    price: '340.000đ',
    flavorLabel: 'Khói gỗ táo & Đắng thảo mộc',
    flavorScore: 88,
    featured: true,
    desc: 'Gin ủ vỏ cam đắng, Campari, Vermouth đỏ ngọt xông khói gỗ táo trực tiếp trong lồng kính pha lê.',
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Yuzu Skyline Spritz & Hoa Cơm Cháy',
    category: 'Signature Cocktail',
    price: '310.000đ',
    flavorLabel: 'Chua thanh & Hương hoa tươi',
    flavorScore: 76,
    featured: true,
    desc: 'Quýt Yuzu Nhật Bản lắc lạnh cùng rượu mùi St-Germain, Prosecco sủi tăm mịn và lá bạc hà.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Đùi Heo Muối Jamón Ibérico 48 Tháng & Caviar',
    category: 'Skyline Tapas',
    price: '690.000đ',
    flavorLabel: 'Đậm vị hạt sồi & Umami sâu',
    flavorScore: 94,
    featured: true,
    desc: 'Thái lát thủ công phục vụ kèm bánh mì phết cà chua tỏi nướng, trứng cá tầm và phô mai Manchego.',
    image:
      'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Velvet Espresso Martini & Muối Biển Caramel',
    category: 'Nightcap Mixology',
    price: '295.000đ',
    flavorLabel: 'Đậm cacao & Ngọt dịu hậu vị',
    flavorScore: 82,
    featured: false,
    desc: 'Vodka ủ hạt vani Madagascar, Espresso Arabica Cầu Đất chiết lạnh và bọt kem muối biển.',
    image:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Dom Pérignon Vintage Brut (Phục vụ theo Ly)',
    category: 'Fine Wine & Champagne',
    price: '780.000đ',
    flavorLabel: 'Thanh khoáng & Bọt mịn tinh tế',
    flavorScore: 72,
    featured: false,
    desc: 'Hương bánh nướng bơ Brioche, hạnh nhân trắng và vỏ chanh vàng ở nhiệt độ chuẩn hầm 8°C.',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Sò Điệp Hokkaido Áp Bơ Nâu & Bọt Nấm Truffle',
    category: 'Skyline Tapas',
    price: '460.000đ',
    flavorLabel: 'Ngọt mềm & Thơm nồng Truffle',
    flavorScore: 85,
    featured: false,
    desc: 'Sò điệp tươi áp chảo xém cạnh vàng óng, đặt trên sốt súp lơ mịn và dầu nấm Truffle đen.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Kyoto Hibiki Highball Đá Pha Lê Cắt Tay',
    category: 'Nightcap Mixology',
    price: '380.000đ',
    flavorLabel: 'Khói nhẹ & Thanh sảng khoái',
    flavorScore: 68,
    featured: false,
    desc: 'Whisky Nhật phối soda áp suất cao trên viên đá trong suốt đẽo tay và tinh dầu vỏ bưởi hồng.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
  },
];

const NEW_LOUNGE_ITEM = {
  name: 'Cocktail / Tapas Độc Bản Mới',
  category: 'Signature Cocktail',
  price: '320.000đ',
  flavorLabel: 'Cân bằng Chua thanh & Thảo mộc',
  flavorScore: 80,
  featured: false,
  desc: 'Sáng tạo mới từ Head Bartender dành cho đêm thư giãn ngắm toàn cảnh thành phố.',
  image:
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
};

function normalizeLoungeItem(item = {}, idx = 0) {
  const fb = DEFAULT_LOUNGE_ITEMS[idx % DEFAULT_LOUNGE_ITEMS.length];
  const rawScore = Number(item.flavorScore);
  return {
    ...item,
    name: item.name || fb.name,
    category: item.category || item.tag || fb.category,
    price: item.price || item.unit || fb.price,
    flavorLabel: item.flavorLabel || item.pairing || item.origin || fb.flavorLabel,
    flavorScore: Number.isFinite(rawScore)
      ? Math.max(15, Math.min(100, rawScore))
      : fb.flavorScore,
    featured: typeof item.featured === 'boolean' ? item.featured : idx < 3,
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuRooftopLoungeConfig = {
  type: 'MenuRooftopLounge',
  category: '04_menu',
  variantCode: '08 · Rooftop Mixology',
  iconName: 'Wine',
  label: '08 · Rooftop Cocktail, Wine & Lounge (Flavor Meters)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'SKYLINE MIXOLOGY & TAPAS · TẦNG THƯỢNG',
    heading: 'Bản Đồ Hương Vị Cocktail Thủ Công & Tapas Đêm Thượng Lưu',
    subheading:
      'Mỗi ly Cocktail và đĩa Tapas đi kèm thang đo sắc thái hương vị giúp quý khách dễ dàng chọn đúng gu thưởng thức.',
    items: DEFAULT_LOUNGE_ITEMS,
    ctaLabel: 'Giữ bàn Sofa ngắm Skyline',
    ctaHref: '#booking',
    backgroundColor: '#090b14',
    textColor: '#f8fafc',
    accentColor: '#e2a856',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn Lounge', type: 'text' },
    { key: 'subheading', label: 'Mô tả dẫn nhập', type: 'textarea' },
    {
      key: 'items',
      label: 'Danh sách Cocktail, Vang & Tapas (3 món đầu/nổi bật lên dải Signature)',
      type: 'cardList',
      itemLabel: 'Món Lounge',
      addLabel: 'Thêm Cocktail / Tapas',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_LOUNGE_ITEMS,
      defaultItem: NEW_LOUNGE_ITEM,
      normalizeItem: normalizeLoungeItem,
      fields: [
        { key: 'name', label: 'Tên Cocktail / Tapas', type: 'text' },
        { key: 'category', label: 'Phân nhóm (Signature Cocktail / Skyline Tapas)', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'flavorLabel', label: 'Nhãn hương vị (VD: Khói gỗ táo & Đậm vị)', type: 'text' },
        {
          key: 'flavorScore',
          label: 'Mức độ đậm hương vị % (15 – 100)',
          type: 'slider',
          min: 15,
          max: 100,
          step: 5,
        },
        { key: 'featured', label: 'Đưa lên dải Signature nổi bật phía trên', type: 'boolean' },
        { key: 'desc', label: 'Công thức & thành phần', type: 'textarea' },
        { key: 'image', label: 'Ảnh đồ uống / món ăn', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Giữ bàn Lounge', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Giữ bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền đêm sang trọng', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu hổ phách ánh kim', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ Signature & Ô món', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền khung kính', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên đồ uống / món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả công thức', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuRooftopLounge(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    ctaLabel = 'Giữ bàn Sofa ngắm Skyline',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#e2a856',
    backgroundColor: '#090b14',
    textColor: '#f8fafc',
    darkCardBgColor: '#121626',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');

  const { items, addCard, removeCard } = useCanvasCardList({
    propKey: 'items',
    resolvedProps: props,
    defaultItems: DEFAULT_LOUNGE_ITEMS,
    newItemTemplate: NEW_LOUNGE_ITEM,
    normalizeItem: normalizeLoungeItem,
  });

  // Kích hoạt thanh chỉ số hương vị (Animated Meter Fill) khi cuộn tới; trong Studio luôn đầy 100% giá trị
  const { ref: meterZoneRef, isInView, shouldAnimate } = useInViewOnce({ threshold: 0.12 });
  const metersFilled = !shouldAnimate || isInView;

  const handleCardTilt = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`);
  }, []);

  const handleCardReset = useCallback((e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  }, []);

  const indexedItems = items.map((item, originalIndex) => ({ item, originalIndex }));
  const signatureRow = indexedItems.filter(({ item }) => item.featured).slice(0, 3);
  const signatureSet = new Set(signatureRow.map((x) => x.originalIndex));
  const listRow = indexedItems.filter((x) => !signatureSet.has(x.originalIndex));
  const finalList = listRow.length > 0 ? listRow : indexedItems;

  return (
    <section
      id={resolvedSectionId}
      ref={meterZoneRef}
      className="relative w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      {/* Hiệu ứng ánh sáng lăng kính tím - hổ phách nền đêm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] z-0 h-80 w-96 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, rgba(226, 168, 86, 0.14) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span style={{ color: theme.accentColor }}>{eyebrow}</span>
            </div>
          )}

          {heading && (
            <h2
              className="mt-3 font-serif text-3xl font-light leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.65rem]"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
          )}

          {subheading && (
            <p
              className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed opacity-80 text-pretty sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subheading}
            </p>
          )}
        </ScrollReveal>

        {/* Tầng 1: Dải 3 món Signature nổi bật với Prism Sweep & 3D Tilt */}
        {signatureRow.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {signatureRow.map(({ item, originalIndex }, sIdx) => (
              <article
                key={`${item.name}-sig-${originalIndex}`}
                onMouseMove={handleCardTilt}
                onMouseLeave={handleCardReset}
                className="mrl-sig-card group flex flex-col justify-between rounded-3xl border p-4 backdrop-blur-xl sm:p-5"
                style={{
                  backgroundColor: props.cardBgColor || withAlpha(theme.cardBgColor, 0.85),
                  borderColor: withAlpha(theme.accentColor, 0.32),
                }}
              >
                <CanvasCardDeleteButton
                  title="Xoá món Signature này"
                  onClick={() => removeCard(originalIndex)}
                />

                {/* Vệt sáng lăng kính quét chéo */}
                <span aria-hidden="true" className="mrl-prism-sweep absolute inset-0 z-10" />

                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-950">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                    <span
                      className="absolute top-3 left-3 inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider backdrop-blur-md"
                      style={{
                        borderColor: withAlpha(theme.accentColor, 0.5),
                        backgroundColor: 'rgba(9, 11, 20, 0.8)',
                        color: theme.accentColor,
                      }}
                    >
                      <Wine className="h-3 w-3 shrink-0" />
                      <span>{item.category || 'Signature'}</span>
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h3
                      className="font-serif text-lg font-semibold leading-[1.24] text-balance sm:text-xl"
                      style={{ color: theme.cardTitleColor }}
                    >
                      {item.name}
                    </h3>
                    {item.price && (
                      <span
                        className="shrink-0 whitespace-nowrap font-serif text-base font-bold"
                        style={{ color: theme.priceColor }}
                      >
                        {item.price}
                      </span>
                    )}
                  </div>

                  {item.desc && (
                    <p
                      className="mt-2 text-xs leading-relaxed opacity-80 text-pretty"
                      style={{ color: theme.cardTextColor }}
                    >
                      {item.desc}
                    </p>
                  )}
                </div>

                {/* Thanh đo hương vị (Flavor Meter) */}
                <div className="mt-4 border-t pt-3.5" style={{ borderColor: withAlpha(theme.textColor, 0.1) }}>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium leading-snug opacity-85" style={{ color: theme.cardTextColor }}>
                      {item.flavorLabel}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono font-bold" style={{ color: theme.accentColor }}>
                      {item.flavorScore}%
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: withAlpha(theme.textColor, 0.12) }}
                  >
                    <div
                      className="mrl-meter-bar h-full w-full rounded-full"
                      style={{
                        '--meter-scale': metersFilled ? item.flavorScore / 100 : 0,
                        '--meter-delay': `${0.12 + sIdx * 0.1}s`,
                        background: `linear-gradient(90deg, ${withAlpha(theme.accentColor, 0.65)}, ${theme.accentColor})`,
                      }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tầng 2: Bảng danh sách 2 cột Moody Lounge & Animated Flavor Meters */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
          {finalList.map(({ item, originalIndex }, idx) => (
            <div
              key={`${item.name}-row-${originalIndex}`}
              className="group relative flex items-start gap-4 rounded-2xl border p-4 transition-colors hover:border-amber-400/40 sm:p-5"
              style={{
                backgroundColor: withAlpha(theme.cardBgColor, 0.52),
                borderColor: withAlpha(theme.textColor, 0.1),
              }}
            >
              <CanvasCardDeleteButton
                title="Xoá món Lounge này"
                onClick={() => removeCard(originalIndex)}
              />

              {item.image && (
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-20 sm:w-20">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="min-w-0 flex-1">
                {item.category && (
                  <span
                    className="block whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: theme.accentColor }}
                  >
                    {item.category}
                  </span>
                )}

                <div className="mt-0.5 flex items-baseline justify-between gap-3">
                  <h4
                    className="font-serif text-base font-semibold leading-[1.24] sm:text-lg"
                    style={{ color: theme.cardTitleColor }}
                  >
                    {item.name}
                  </h4>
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
                    className="mt-1 text-xs leading-relaxed opacity-75 text-pretty"
                    style={{ color: theme.cardTextColor }}
                  >
                    {item.desc}
                  </p>
                )}

                {/* Thanh biểu thị hương vị tự chạy đầy */}
                <div className="mt-3">
                  <div className="flex items-center justify-between gap-2 text-[10.5px]">
                    <span className="leading-snug opacity-80" style={{ color: theme.cardTextColor }}>
                      Sắc thái: {item.flavorLabel}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono font-semibold" style={{ color: theme.accentColor }}>
                      {item.flavorScore}%
                    </span>
                  </div>
                  <div
                    className="mt-1 h-1.5 w-full overflow-hidden rounded-full"
                    style={{ backgroundColor: withAlpha(theme.textColor, 0.12) }}
                  >
                    <div
                      className="mrl-meter-bar h-full w-full rounded-full"
                      style={{
                        '--meter-scale': metersFilled ? item.flavorScore / 100 : 0,
                        '--meter-delay': `${0.18 + idx * 0.08}s`,
                        background: `linear-gradient(90deg, rgba(167,139,250,0.8), ${theme.accentColor})`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <CanvasAddCardBar
          label="Thêm Cocktail / Tapas mới"
          isEmpty={items.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />

        {ctaLabel && (
          <div className="mt-11 flex justify-center">
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              periodic
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] shadow-lg no-underline sm:text-sm"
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
    </section>
  );
}
