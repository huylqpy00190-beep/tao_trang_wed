import React, { useMemo, useState } from 'react';
import { Leaf, Sparkles, ArrowRight } from 'lucide-react';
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

const DEFAULT_ZEN_ITEMS = [
  {
    name: 'Mâm Cơm Sen Thực Dưỡng Hạt Kê & Nấm Matsutake',
    category: 'Mâm Thực Dưỡng',
    nutrition: '340 kcal · Giàu chất xơ',
    price: '225.000đ',
    featured: true,
    desc: 'Cơm gạo lứt hấp lá sen Đồng Tháp gói hạt sen bở, nấm tùng nhung áp dầu mè đen ép lạnh.',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Đậu Hũ Non Thủ Công Áp Chảo & Sốt Nấm Truffle Đen',
    category: 'Mâm Thực Dưỡng',
    nutrition: '260 kcal · Đạm thực vật',
    price: '245.000đ',
    featured: false,
    desc: 'Đậu hũ xay tươi mỗi sáng từ đậu nành hữu cơ, mềm mịn quyện sốt nấm rừng ấm nhẹ không bột ngọt.',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Gỏi Cuốn Hoa Bưởi, Bơ Sáp & Tương Hạt Điều Lên Men',
    category: 'Mâm Thực Dưỡng',
    nutrition: '210 kcal · Thanh mát',
    price: '165.000đ',
    featured: false,
    desc: 'Rau mầm hữu cơ, nấm đùi gà nướng sả cuộn bánh tráng gạo lứt, chấm tương hạt điều béo thanh.',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Canh Tiềm Nấm Đông Trùng, Táo Đỏ & Hạt Bạch Quả',
    category: 'Canh Tiềm Thảo Mộc',
    nutrition: '190 kcal · Bồi bổ khí huyết',
    price: '255.000đ',
    featured: true,
    desc: 'Nước dùng rau củ củ sen ninh chậm 8 giờ trong thố gốm giữ nhiệt, vị ngọt sâu an thần.',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Ấm Trà Shan Tuyết Cổ Thụ Tà Xùa & Bánh Đậu Xanh Hạt Chia',
    category: 'Trà Đạo Cổ Thụ',
    nutrition: '95 kcal · Thiền trà tịnh tâm',
    price: '175.000đ',
    featured: true,
    desc: 'Búp trà sương mù trên đỉnh núi 1.800m pha ấm đất tử sa, hậu ngọt kéo dài kèm bánh ít ngọt.',
    image:
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Sữa Hạt Sen Hạnh Nhân Nóng & Nhụy Hoa Nghệ Tây',
    category: 'Trà Đạo Cổ Thụ',
    nutrition: '150 kcal · Ngủ ngon thư thái',
    price: '115.000đ',
    featured: false,
    desc: 'Nấu tươi từ hạt sen Huế và hạnh nhân rang nhẹ, điểm vài sợi Saffron Iran thơm dịu.',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
  },
];

const NEW_ZEN_ITEM = {
  name: 'Món Chay Thực Dưỡng Thanh Lành Mới',
  category: 'Mâm Thực Dưỡng',
  nutrition: '240 kcal · Cân bằng âm dương',
  price: '195.000đ',
  featured: false,
  desc: 'Chế biến hoàn toàn từ rau củ hạt tự nhiên, không gia vị tổng hợp, nhẹ bụng và an tâm.',
  image:
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
};

function normalizeZenItem(item = {}, idx = 0) {
  const fb = DEFAULT_ZEN_ITEMS[idx % DEFAULT_ZEN_ITEMS.length];
  return {
    ...item,
    name: item.name || fb.name,
    category: item.category || fb.category,
    nutrition: item.nutrition || item.badge || item.tag || fb.nutrition,
    price: item.price || item.unit || fb.price,
    featured:
      typeof item.featured === 'boolean' ? item.featured : idx === 0 || idx === 3,
    desc: item.desc || item.detail || fb.desc,
    image: item.image || item.img || fb.image,
  };
}

export const MenuZenTeaConfig = {
  type: 'MenuZenTea',
  category: '04_menu',
  variantCode: '12 · Zen Wellness',
  iconName: 'Leaf',
  label: '12 · Zen Tea House & Healthy Wellness (Circular Harmony)',
  isContainer: false,
  defaultProps: {
    sectionId: 'menu',
    eyebrow: 'THỰC DƯỠNG CÂN BẰNG · TRÀ ĐẠO TỊNH TÂM',
    heading: 'Thực Đơn Nuôi Dưỡng Thân Tâm Từ Thảo Mộc & Trà Cổ Thụ',
    subheading:
      'Mỗi món ăn đều được cân đối dinh dưỡng và lượng calo nhẹ nhàng, không dùng phụ gia công nghiệp.',
    allTabLabel: 'Trọn vị an yên',
    dishes: DEFAULT_ZEN_ITEMS,
    ctaLabel: 'Đặt bàn thưởng chay & trà đạo',
    ctaHref: '#booking',
    backgroundColor: '#f5f5ef',
    textColor: '#1e2f26',
    accentColor: '#4d7c5f',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề thực đơn', type: 'text' },
    { key: 'subheading', label: 'Mô tả triết lý thực dưỡng', type: 'textarea' },
    { key: 'allTabLabel', label: 'Nhãn Tab xem tất cả', type: 'text' },
    {
      key: 'dishes',
      label: 'Danh sách món tròn hài hòa (Circular Harmony)',
      type: 'cardList',
      itemLabel: 'Món thực dưỡng',
      addLabel: 'Thêm món chay / trà đạo',
      titleKey: 'name',
      subtitleKey: 'price',
      imageKey: 'image',
      defaultItems: DEFAULT_ZEN_ITEMS,
      defaultItem: NEW_ZEN_ITEM,
      normalizeItem: normalizeZenItem,
      fields: [
        { key: 'name', label: 'Tên món chay / trà', type: 'text' },
        { key: 'category', label: 'Nhóm Tab (Mâm Thực Dưỡng / Canh Tiềm Thảo Mộc / Trà Đạo Cổ Thụ)', type: 'text' },
        { key: 'nutrition', label: 'Nhãn dinh dưỡng & Calo (VD: 310 kcal · Thực dưỡng)', type: 'text' },
        { key: 'price', label: 'Giá bán', type: 'text' },
        { key: 'featured', label: 'Quầng sáng thở nhẹ (Món nổi bật)', type: 'boolean' },
        { key: 'desc', label: 'Mô tả thanh vị', type: 'textarea' },
        { key: 'image', label: 'Ảnh món cắt tròn', type: 'image' },
      ],
    },
    { key: 'ctaLabel', label: 'Nhãn nút Đặt bàn', type: 'text' },
    { key: 'ctaHref', label: 'Liên kết nút Đặt bàn', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền tịnh tâm', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'accentColor', label: 'Màu xanh ngọc bích điểm nhấn', type: 'color' },
    { key: 'titleColor', label: 'Màu tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Màu mô tả phụ', type: 'color', group: 'header' },
    { key: 'cardBgColor', label: 'Nền thẻ thanh lịch', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền thẻ', type: 'color', group: 'card' },
    { key: 'cardTitleColor', label: 'Màu tên món', type: 'color', group: 'card' },
    { key: 'cardTextColor', label: 'Màu mô tả món', type: 'color', group: 'card' },
    { key: 'priceColor', label: 'Màu giá tiền', type: 'color', group: 'card' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};

export default function MenuZenTea(props) {
  const {
    eyebrow = '',
    heading = '',
    subheading = '',
    allTabLabel = 'Trọn vị an yên',
    ctaLabel = 'Đặt bàn thưởng chay & trà đạo',
    ctaHref = '#booking',
    sectionId,
  } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#4d7c5f',
    backgroundColor: '#f5f5ef',
    textColor: '#1e2f26',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'menu');
  const { isEditMode } = useBuilderMotionMode();

  const { items: dishes, addCard, removeCard } = useCanvasCardList({
    propKey: 'dishes',
    resolvedProps: props,
    defaultItems: DEFAULT_ZEN_ITEMS,
    newItemTemplate: NEW_ZEN_ITEM,
    normalizeItem: normalizeZenItem,
  });

  const tabs = useMemo(() => {
    const unique = [];
    for (const d of dishes) {
      const cat = String(d.category || '').trim();
      if (cat && !unique.includes(cat)) unique.push(cat);
    }
    return [allTabLabel || 'Tất cả', ...unique];
  }, [dishes, allTabLabel]);

  const [activeTab, setActiveTab] = useState(tabs[0]);
  const effectiveTab = tabs.includes(activeTab) ? activeTab : tabs[0];

  const visibleDishes = useMemo(() => {
    const mapped = dishes.map((dish, originalIndex) => ({ dish, originalIndex }));
    if (effectiveTab === tabs[0]) return mapped;
    return mapped.filter(
      ({ dish }) => String(dish.category || '').trim() === effectiveTab
    );
  }, [dishes, effectiveTab, tabs]);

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
      <div className="mx-auto max-w-6xl">
        {/* Header thanh tịnh khoảng thở rộng */}
        <ScrollReveal direction="up" className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em]">
              <Leaf className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span style={{ color: theme.accentColor }}>{eyebrow}</span>
            </div>
          )}

          {heading && (
            <h2
              className="mt-3.5 font-serif text-3xl font-normal leading-[1.2] tracking-tight text-balance sm:text-4xl lg:text-[2.55rem]"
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

        {/* Thanh Tab tĩnh tại */}
        {tabs.length > 1 && (
          <div className="mt-10 flex justify-center">
            <div
              className="no-scrollbar inline-flex max-w-full items-center gap-2 overflow-x-auto border-b pb-3"
              style={{ borderColor: withAlpha(theme.accentColor, 0.22) }}
            >
              {tabs.map((tab) => {
                const selected = tab === effectiveTab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className="cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:px-5"
                    style={{
                      borderColor: selected ? theme.accentColor : 'transparent',
                      backgroundColor: selected
                        ? withAlpha(theme.accentColor, 0.14)
                        : 'transparent',
                      color: selected ? theme.accentColor : theme.subtitleColor,
                    }}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Lưới 2 Cột Khoảng Thở Rộng với Ảnh Cắt Tròn + Circular Iris Bloom + Breathing Halo */}
        <div
          key={effectiveTab}
          className="mt-11 grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          {visibleDishes.map(({ dish, originalIndex }, idx) => (
            <article
              key={`${dish.name}-${originalIndex}`}
              className={`mzt-zen-card group relative flex flex-col items-center gap-5 rounded-3xl border p-5 text-center transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-6 sm:text-left ${
                isEditMode ? '' : 'mzt-soft-rise'
              }`}
              style={{
                '--rise-delay': `${Math.min(idx * 0.06, 0.34)}s`,
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              <CanvasCardDeleteButton
                title="Xoá món thực dưỡng này"
                onClick={() => removeCard(originalIndex)}
              />

              {/* Khung ảnh cắt tròn hoàn hảo + Breathing Halo */}
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
                {dish.featured && (
                  <span
                    aria-hidden="true"
                    className={`absolute -inset-2 rounded-full border border-dashed ${
                      isEditMode ? 'opacity-45' : 'mzt-breathing-halo'
                    }`}
                    style={{
                      borderColor: theme.accentColor,
                      backgroundColor: withAlpha(theme.accentColor, 0.09),
                    }}
                  />
                )}

                <div
                  className="relative h-full w-full overflow-hidden rounded-full border-4 shadow-md"
                  style={{ borderColor: '#ffffff' }}
                >
                  {dish.image && (
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className={`h-full w-full object-cover ${
                        isEditMode ? '' : 'mzt-iris-img'
                      }`}
                      style={{ '--iris-delay': `${Math.min(idx * 0.07, 0.35)}s` }}
                      loading="lazy"
                    />
                  )}
                </div>
              </div>

              {/* Nội dung & Nhãn dinh dưỡng/calo */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-between">
                  {dish.nutrition && (
                    <span
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{
                        backgroundColor: withAlpha(theme.accentColor, 0.12),
                        color: theme.accentColor,
                      }}
                    >
                      <Sparkles className="h-2.5 w-2.5 shrink-0" />
                      <span>{dish.nutrition}</span>
                    </span>
                  )}

                  {dish.price && (
                    <span
                      className="shrink-0 whitespace-nowrap font-serif text-base font-bold"
                      style={{ color: theme.priceColor }}
                    >
                      {dish.price}
                    </span>
                  )}
                </div>

                <h3
                  className="mt-2 font-serif text-lg font-semibold leading-[1.24] text-balance sm:text-xl"
                  style={{ color: theme.cardTitleColor }}
                >
                  {dish.name}
                </h3>

                {dish.desc && (
                  <p
                    className="mt-1.5 text-xs leading-relaxed opacity-80 text-pretty sm:text-[13px]"
                    style={{ color: theme.cardTextColor }}
                  >
                    {dish.desc}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <CanvasAddCardBar
          label="Thêm món chay / trà đạo mới"
          isEmpty={dishes.length === 0}
          dark={theme.isDarkBg}
          onClick={() =>
            addCard({
              ...NEW_ZEN_ITEM,
              category:
                effectiveTab !== tabs[0] ? effectiveTab : NEW_ZEN_ITEM.category,
            })
          }
        />

        {ctaLabel && (
          <div className="mt-12 flex justify-center">
            <ShineButton
              href={ctaHref}
              onClick={handleAnchorClick}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] shadow-md no-underline sm:text-sm"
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
