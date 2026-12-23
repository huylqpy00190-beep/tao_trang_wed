import React, { useMemo, useState } from 'react';
import { Leaf, Sprout, ArrowRight } from 'lucide-react';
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

const DEFAULT_HARVEST_ITEMS = [
  {
    name: 'Salad Nông Trại 12 Loại Lá Cổ Truyền & Bơ Sáp Đắk Lắk',
    tag: 'Thu hoạch sáng nay',
    farmNote: 'Hái lúc 05:30 · Vườn cách bếp 4km',
    price: '195.000đ',
    featured: true,
    desc: 'Rau củ hữu cơ đẫm sương sớm trộn dầu hạt lanh ép lạnh, giấm táo ủ chum gỗ và hạt óc chó nướng mật hoa rừng.',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Gà Đồi Thảo Mộc Nướng Lò Đất & Mật Ong Hoa Cà Phê',
    tag: 'Hữu cơ',
    farmNote: 'Chăn thả tự nhiên · Củi nhãn khô',
    price: '365.000đ',
    featured: false,
    desc: 'Da gà vàng óng giòn thơm hương lá chanh rừng, dùng kèm củ cải baby nướng bơ và muối tiêu xanh.',
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Cá Hồi Suối Lạnh Áp Chảo & Măng Tây Xanh Hữu Cơ',
    tag: 'Hữu cơ',
    farmNote: 'Đánh bắt trong ngày · Giàu Omega-3',
    price: '390.000đ',
    featured: false,
    desc: 'Phi lê cá áp chảo vừa chín tới giữ vị ngọt tự nhiên, rưới sốt chanh vàng thảo mộc và thì là non.',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Risotto Gạo Lứt Huyết Rồng & Nấm Rừng Nấu Sữa Hạt Điều',
    tag: 'Thuần chay',
    farmNote: '100% Thực vật · Không bơ sữa',
    price: '245.000đ',
    featured: false,
    desc: 'Hạt gạo lứt dẻo bùi hầm chậm cùng 4 loại nấm rừng, béo thanh tự nhiên từ kem hạt điều tươi.',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Bánh Tart Dâu Tằm Rừng & Trà Kombucha Hoa Hồng Ủ Chum',
    tag: 'Thu hoạch sáng nay',
    farmNote: 'Men sống tự nhiên · Ít đường mía thô',
    price: '165.000đ',
    featured: true,
    desc: 'Đế bánh bột hạnh nhân nguyên cám giòn thơm kết hợp dâu tằm chín mọng hái tại nông trại sinh thái.',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
  },
];

const NEW_HARVEST_ITEM = {
  name: 'Món Mùa Gặt Hữu Cơ Mới',
  tag: 'Hữu cơ',
  farmNote: 'Truy xuất nông trại 100%',
  price: '235.000đ',
  featured: false,
  desc: 'Chế biến tối giản để tôn vinh vị ngọt nguyên bản từ rau củ quả hữu cơ theo mùa.',
  image:
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
};

function normalizeHarvestItem(item = {}, idx = 0) {
  const fb = DEFAULT_HARVEST_ITEMS[idx % DEFAULT_HARVEST_ITEMS.length];
  return {
    ...item,
    name: item.name || fb.name,
    tag: item.tag || item.badge || item.category || fb.tag,
    farmNote: item.farmNote || item.origin || fb.farmNote,
    price: item.price || item.unit || fb.price,
    featured:
      typeof item.featured === 'boolean' ? item.featured : idx === 0 || idx === 4,
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuOrganicConfig = {
  type: 'MenuOrganic',
  category: '04_menu',
  variantCode: '05 · Organic Bento',
  iconName: 'Leaf',
  label: '05 · Organic Farm & Botanical (Bento Harvest Masonry)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'THỰC ĐƠN MÙA GẶT · FARM-TO-TABLE',
    heading: 'Hương Vị Thuần Khiết Từ Nông Trại Sinh Thái Đến Bàn Ăn',
    subheading:
      'Mỗi đĩa ăn đều ghi rõ thời điểm thu hoạch và phương pháp canh tác tái sinh không hóa chất.',
    allFilterLabel: 'Tất cả mùa gặt',
    dishes: DEFAULT_HARVEST_ITEMS,
    ctaLabel: 'Đặt bàn nhà vườn hữu cơ',
    ctaHref: '#booking',
    backgroundColor: '#f4f7f2',
    textColor: '#16291e',
    accentColor: '#2f6f4e',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả triết lý mùa gặt', type: 'textarea' },
    { key: 'allFilterLabel', label: 'Nhãn nút lọc Tất cả', type: 'text' },
    {
      key: 'dishes',
      label: 'Danh sách món Bento Nông trại',
      type: 'cardList',
      itemLabel: 'Món nông trại',
      addLabel: 'Thêm món mùa gặt',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_HARVEST_ITEMS,
      defaultItem: NEW_HARVEST_ITEM,
      normalizeItem: normalizeHarvestItem,
      fields: [
        { key: 'name', label: 'Tên món ăn', type: 'text' },
        { key: 'tag', label: 'Tag nguồn gốc (Hữu cơ / Thu hoạch sáng nay / Thuần chay)', type: 'text' },
        { key: 'farmNote', label: 'Ghi chú nông trại & khoảng cách', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'featured', label: 'Thẻ Bento lớn nổi bật (chiếm 2 cột)', type: 'boolean' },
        { key: 'desc', label: 'Mô tả nguyên liệu', type: 'textarea' },
        { key: 'image', label: 'Ảnh món ăn', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền thảo mộc', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu xanh lá điểm nhấn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ Bento', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ Bento', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuOrganic(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    allFilterLabel = 'Tất cả mùa gặt',
    ctaLabel = 'Đặt bàn nhà vườn hữu cơ',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#2f6f4e',
    backgroundColor: '#f4f7f2',
    textColor: '#16291e',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items: dishes, addCard, removeCard } = useCanvasCardList({
    propKey: 'dishes',
    resolvedProps: props,
    defaultItems: DEFAULT_HARVEST_ITEMS,
    newItemTemplate: NEW_HARVEST_ITEM,
    normalizeItem: normalizeHarvestItem,
  });

  const tags = useMemo(() => {
    const unique = [];
    for (const d of dishes) {
      const t = String(d.tag || '').trim();
      if (t && !unique.includes(t)) unique.push(t);
    }
    return [allFilterLabel || 'Tất cả', ...unique];
  }, [dishes, allFilterLabel]);

  const [activeTag, setActiveTag] = useState(tags[0]);
  const effectiveTag = tags.includes(activeTag) ? activeTag : tags[0];

  const visibleDishes = useMemo(() => {
    const mapped = dishes.map((dish, originalIndex) => ({ dish, originalIndex }));
    if (effectiveTag === tags[0]) return mapped;
    return mapped.filter(({ dish }) => String(dish.tag || '').trim() === effectiveTag);
  }, [dishes, effectiveTag, tags]);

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
        {/* Header + Tag Filter Nông Trại */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal direction="up" className="max-w-2xl">
            {eyebrow && (
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em]"
                style={{
                  backgroundColor: withAlpha(theme.accentColor, 0.14),
                  color: theme.accentColor,
                }}
              >
                <Sprout className="h-3.5 w-3.5 shrink-0" />
                <span>{eyebrow}</span>
              </div>
            )}

            {heading && (
              <h2
                className="mt-3.5 font-serif text-3xl font-bold leading-[1.18] tracking-tight text-balance sm:text-4xl lg:text-[2.55rem]"
                style={{ color: theme.titleColor }}
              >
                {heading}
              </h2>
            )}

            {subheading && (
              <p
                className="mt-2.5 text-sm leading-relaxed opacity-80 text-pretty sm:text-base"
                style={{ color: theme.subtitleColor }}
              >
                {subheading}
              </p>
            )}
          </ScrollReveal>

          {tags.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => {
                const selected = tag === effectiveTag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all"
                    style={{
                      borderColor: selected ? theme.accentColor : theme.cardBorderColor,
                      backgroundColor: selected ? theme.accentColor : theme.cardBgColor,
                      color: selected ? theme.buttonTextColor : theme.cardTitleColor,
                    }}
                  >
                    <Leaf className="h-3 w-3 shrink-0" />
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Lưới Bento Harvest Masonry Bất Đối Xứng (12 cột) */}
        <div
          key={effectiveTag}
          className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12"
        >
          {visibleDishes.map(({ dish, originalIndex }, idx) => {
            const isHeroBento = Boolean(dish.featured);
            return (
              <article
                key={`${dish.name}-${originalIndex}`}
                className={`${
                  isHeroBento
                    ? 'md:col-span-6 lg:col-span-7'
                    : 'md:col-span-3 lg:col-span-5'
                } ${
                  isEditMode ? '' : 'mor-bloom-card'
                } group relative flex flex-col justify-between overflow-hidden rounded-3xl border shadow-sm ${
                  isHeroBento ? 'sm:flex-row' : ''
                }`}
                style={{
                  '--bloom-delay': `${Math.min(idx * 0.07, 0.38)}s`,
                  backgroundColor: theme.cardBgColor,
                  borderColor: theme.cardBorderColor,
                }}
              >
                <CanvasCardDeleteButton
                  title="Xoá món nông trại này"
                  onClick={() => removeCard(originalIndex)}
                />

                {/* Khung Ảnh Organic Scale-Bloom */}
                <div
                  className={`relative overflow-hidden bg-emerald-950/10 ${
                    isHeroBento
                      ? 'aspect-[16/10] w-full sm:aspect-auto sm:min-h-[265px] sm:w-[48%] shrink-0'
                      : 'aspect-[16/10] w-full'
                  }`}
                >
                  {dish.image && (
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="mor-bloom-img h-full w-full object-cover"
                      loading="lazy"
                    />
                  )}

                  {dish.tag && (
                    <span
                      className="absolute top-3 left-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold shadow-sm backdrop-blur-md"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.92)',
                        color: '#164e35',
                      }}
                    >
                      <Leaf className="h-3 w-3 shrink-0 text-emerald-600" />
                      <span>{dish.tag}</span>
                    </span>
                  )}
                </div>

                {/* Nội dung món */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {dish.farmNote && (
                      <div
                        className="text-[11px] font-semibold uppercase tracking-[0.15em]"
                        style={{ color: theme.accentColor }}
                      >
                        {dish.farmNote}
                      </div>
                    )}

                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <h3
                        className="font-serif text-lg font-bold leading-[1.24] text-balance sm:text-xl"
                        style={{ color: theme.cardTitleColor }}
                      >
                        {dish.name}
                      </h3>

                      {dish.price && (
                        <span
                          className="shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-sm font-extrabold"
                          style={{
                            backgroundColor: withAlpha(theme.accentColor, 0.12),
                            color: theme.priceColor,
                          }}
                        >
                          {dish.price}
                        </span>
                      )}
                    </div>

                    {dish.desc && (
                      <p
                        className="mt-2.5 text-xs leading-relaxed opacity-85 text-pretty sm:text-sm"
                        style={{ color: theme.cardTextColor }}
                      >
                        {dish.desc}
                      </p>
                    )}
                  </div>

                  <div
                    className="mt-4 flex items-center justify-between border-t pt-3 text-[11px] font-semibold opacity-75"
                    style={{
                      borderColor: theme.cardBorderColor,
                      color: theme.cardTextColor,
                    }}
                  >
                    <span>Canh tác hữu cơ tuần hoàn</span>
                    <span className="whitespace-nowrap" style={{ color: theme.accentColor }}>
                      100% Tươi trong ngày
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <CanvasAddCardBar
          label="Thêm món nông trại mới"
          isEmpty={dishes.length === 0}
          dark={theme.isDarkBg}
          onClick={() =>
            addCard({
              ...NEW_HARVEST_ITEM,
              tag: effectiveTag !== tags[0] ? effectiveTag : NEW_HARVEST_ITEM.tag,
            })
          }
        />

        {ctaLabel && (
          <div className="mt-11 flex justify-center">
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] shadow-lg no-underline sm:text-sm"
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
