import React from 'react';
import { LayoutGrid, Sparkles } from 'lucide-react';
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
  HoverLiftCard,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../../../components/motion/index.js';

const DEFAULT_TILES = [
  {
    badge: 'NGHỆ THUẬT LỬA · 750°C',
    metric: 'Than trắng Binchotan Nhật Bản',
    title: 'Khóa trọn độ mọng ngọt bên trong lớp vỏ nướng thơm giòn',
    desc: 'Không khói độc, tỏa bức xạ hồng ngoại giúp thớ thịt bò và hải sản chín đều từ tâm mà vẫn mọng nước.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
  },
  {
    badge: 'NGUỒN TƯƠI · 05:30 SÁNG',
    metric: '24 Bể oxy tuần hoàn nước biển',
    title: 'Hải sản bơi sống tuyển chọn trực tiếp từ ghe lưới ngày',
    desc: 'Kiểm soát độ mặn và nhiệt độ nước biển chuẩn tự nhiên cho từng loài.',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80',
  },
  {
    badge: 'NƯỚC SỐT · 36 GIỜ',
    metric: '100% Thảo mộc & xương hầm tự nhiên',
    title: 'Nói không với bột ngọt công nghiệp và phụ gia tạo màu',
    desc: 'Vị ngọt hậu thanh tao chiết xuất từ xương ống, rau củ nướng và rượu vang.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
  },
  {
    badge: 'HẦM VANG · 14°C CHUẨN',
    metric: '120+ Nhãn vang Cựu & Tân Thế Giới',
    title: 'Sommelier tư vấn kết hợp hương vị nâng tầm từng món ăn',
    desc: 'Từ Sauvignon Blanc thanh mát cho hải sản đến Bordeaux cổ điển cho món nướng.',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
  },
];

const NEW_TILE = {
  badge: 'GIÁC QUAN ẨM THỰC',
  metric: 'Tiêu chuẩn kỹ nghệ riêng',
  title: 'Điểm nhấn kỹ thuật chế biến đặc sắc',
  desc: 'Mô tả ngắn gọn bí quyết tạo nên hương vị khác biệt của nhà hàng.',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
};

export const HighlightBentoGridConfig = {
  type: 'HighlightBentoGrid',
  category: '05_highlights',
  variantCode: '04 · Bento 4 Giác Quan',
  iconName: 'LayoutGrid',
  label: '04 · Điểm Nhấn Bento 4 Trụ Cột Kỹ Nghệ Bếp',
  isContainer: false,
  defaultProps: {
    sectionId: 'highlights',
    eyebrow: 'TINH HOA KỸ NGHỆ BẾP',
    heading: '4 trụ cột đánh thức trọn vẹn vị giác tại {{business.name}}',
    subtitle:
      'Sự khắt khe trong từng độ C của lửa nướng, từng giọt sốt hầm chậm và tiêu chuẩn bảo quản nguyên liệu sống.',
    tiles: DEFAULT_TILES,
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề khối Bento', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn', type: 'textarea' },
    {
      key: 'tiles',
      label: 'Danh sách ô Bento kỹ nghệ bếp',
      type: 'cardList',
      itemLabel: 'Ô Bento',
      addLabel: 'Thêm ô Bento',
      titleKey: 'title',
      subtitleKey: 'badge',
      defaultItems: DEFAULT_TILES,
      defaultItem: NEW_TILE,
      fields: [
        { key: 'badge', label: 'Nhãn chủ đề góc trên', type: 'text' },
        { key: 'metric', label: 'Thông số kỹ thuật nổi bật', type: 'text' },
        { key: 'title', label: 'Tiêu đề ô Bento', type: 'text' },
        { key: 'desc', label: 'Mô tả chi tiết', type: 'textarea' },
        { key: 'image', label: 'Ảnh nền ô Bento', type: 'image' },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ', type: 'color', group: 'header' },
    { key: 'badgeBgColor', label: 'Nền nhãn Badge', type: 'color', group: 'header' },
    { key: 'badgeTextColor', label: 'Chữ nhãn Badge', type: 'color', group: 'header' },
  ],
};

export default function HighlightBentoGrid(props) {
  const { eyebrow = '', heading = '', subtitle = '', sectionId } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'highlights');

  const { items: tiles, addCard, removeCard } = useCanvasCardList({
    propKey: 'tiles',
    resolvedProps: props,
    defaultItems: DEFAULT_TILES,
    newItemTemplate: NEW_TILE,
  });

  const getSpanClass = (idx) => {
    const mod = idx % 4;
    if (mod === 0 || mod === 3) return 'md:col-span-7';
    return 'md:col-span-5';
  };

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
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="mx-auto max-w-3xl text-center space-y-3">
          {eyebrow && (
            <ScrollReveal direction="up" delay={0.04}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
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
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: theme.subtitleColor }}
            >
              {subtitle}
            </ScrollReveal>
          )}
        </div>

        {/* Lưới Bento bất đối xứng 7/5 & 5/7 */}
        <StaggerContainer stagger={0.1} className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {tiles.map((tile, idx) => (
            <StaggerItem key={idx} className={getSpanClass(idx)}>
              <HoverLiftCard
                as="article"
                lift={6}
                className="group relative min-h-[270px] overflow-hidden rounded-3xl border border-white/10 shadow-xl sm:min-h-[310px]"
              >
                <CanvasCardDeleteButton
                  title={`Xoá ô Bento ${tile.title || idx + 1}`}
                  onClick={() => removeCard(idx)}
                />

                {tile.image && (
                  <img
                    src={tile.image}
                    alt={tile.title}
                    className="agy-dish-img absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/20" />

                <div className="relative z-10 flex h-full min-h-[270px] flex-col justify-between p-6 sm:min-h-[310px] sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {tile.badge && (
                      <span
                        className="rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest transition-transform duration-300 group-hover:scale-105"
                        style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
                      >
                        {tile.badge}
                      </span>
                    )}
                    {tile.metric && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-sm">
                        <Sparkles className="agy-icon-micro h-3 w-3" />
                        {tile.metric}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 pt-8">
                    <h3 className="font-serif text-xl font-bold leading-snug text-white sm:text-2xl">
                      {tile.title}
                    </h3>
                    {tile.desc && (
                      <p className="max-w-xl text-xs leading-relaxed text-slate-200 sm:text-sm">
                        {tile.desc}
                      </p>
                    )}
                  </div>
                </div>
              </HoverLiftCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <CanvasAddCardBar
          label="Thêm ô Bento kỹ nghệ bếp"
          isEmpty={tiles.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
