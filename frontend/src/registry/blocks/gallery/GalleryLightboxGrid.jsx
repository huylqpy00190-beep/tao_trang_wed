import React, { useEffect, useState, useId } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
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
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  ImageMaskReveal,
  useBuilderMotionMode,
} from '../../../components/motion/index.js';

const DEFAULT_PHOTOS = [
  {
    title: 'Sảnh chính gỗ ấm & ánh đèn đồng cổ điển',
    category: 'Không gian',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Tôm hùm bông nướng bơ nhím biển thượng hạng',
    category: 'Món đặc sản',
    aspect: 'normal',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Hầm vang hơn 120 nhãn chọn lọc cùng Sommelier',
    category: 'Hầm vang & Bar',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Thăn ngoại Wagyu áp lửa than trắng Binchotan',
    category: 'Món đặc sản',
    aspect: 'normal',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Khu vườn sân thượng đón gió trời về đêm',
    category: 'Không gian',
    aspect: 'normal',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Bàn tiệc kỷ niệm bài trí hoa tươi riêng tư',
    category: 'Tiệc & Sự kiện',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
  },
];

const NEW_PHOTO = {
  title: 'Khoảnh khắc ẩm thực ấn tượng mới',
  category: 'Không gian',
  aspect: 'normal',
  image:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
};

export const GalleryLightboxGridConfig = {
  type: 'GalleryLightboxGrid',
  category: '07_media',
  variantCode: '04 · Lookbook Lọc Chủ Đề',
  iconName: 'Camera',
  label: '04 · Lookbook Ảnh Masonry Lọc Chủ Đề & Phóng Đại Lightbox',
  isContainer: false,
  defaultProps: {
    sectionId: 'gallery',
    eyebrow: 'LOOKBOOK KHÔNG GIAN & MỸ VỊ',
    heading: 'Thưởng lãm từng góc nhỏ tại {{business.name}}',
    subtitle: 'Lọc theo từng chủ đề và chạm vào ảnh để xem chế độ toàn màn hình sắc nét.',
    photos: DEFAULT_PHOTOS,
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    accentColor: '#d97706',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Lookbook', type: 'text' },
    { key: 'subtitle', label: 'Mô tả ngắn', type: 'textarea' },
    {
      key: 'photos',
      label: 'Danh sách ảnh Lookbook Masonry',
      type: 'cardList',
      itemLabel: 'Ảnh',
      addLabel: 'Thêm ảnh mới',
      titleKey: 'title',
      subtitleKey: 'category',
      defaultItems: DEFAULT_PHOTOS,
      defaultItem: NEW_PHOTO,
      fields: [
        { key: 'title', label: 'Chú thích bức ảnh', type: 'text' },
        { key: 'category', label: 'Nhóm chủ đề lọc', type: 'text' },
        { key: 'image', label: 'Đường dẫn ảnh', type: 'image' },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn Tab lọc', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'titleColor', label: 'Tiêu đề chính', type: 'color', group: 'header' },
    { key: 'subtitleColor', label: 'Mô tả phụ', type: 'color', group: 'header' },
  ],
};

export default function GalleryLightboxGrid(props) {
  const { eyebrow = '', heading = '', subtitle = '', sectionId } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'gallery');

  const { items: photos, addCard, removeCard } = useCanvasCardList({
    propKey: 'photos',
    resolvedProps: props,
    defaultItems: DEFAULT_PHOTOS,
    newItemTemplate: NEW_PHOTO,
  });

  const [activeCat, setActiveCat] = useState('Tất cả');
  const [lightboxPos, setLightboxPos] = useState(null);
  const tabGroupId = useId();
  const { shouldAnimate } = useBuilderMotionMode();

  const uniqueCats = [
    'Tất cả',
    ...Array.from(new Set(photos.map((p) => (p.category || '').trim()).filter(Boolean))),
  ];

  const indexedPhotos = photos.map((item, realIdx) => ({ ...item, realIdx }));
  const filteredPhotos =
    activeCat === 'Tất cả'
      ? indexedPhotos
      : indexedPhotos.filter((p) => (p.category || '').trim() === activeCat);

  const activeLightboxItem =
    lightboxPos !== null && filteredPhotos[lightboxPos] ? filteredPhotos[lightboxPos] : null;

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
        {/* Header & Bộ nút lọc kèm số lượng ảnh */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <ScrollReveal direction="up" className="max-w-2xl space-y-3">
            {eyebrow && (
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
              >
                <Camera className="h-3.5 w-3.5" />
                {eyebrow}
              </span>
            )}
            <h2
              className="font-serif text-balance text-2xl font-bold sm:text-4xl"
              style={{ color: theme.titleColor }}
            >
              {heading}
            </h2>
            {subtitle && (
              <p className="text-sm" style={{ color: theme.subtitleColor }}>
                {subtitle}
              </p>
            )}
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1} className="flex flex-wrap gap-2">
            {uniqueCats.map((cat) => {
              const isSelected = activeCat === cat;
              const count =
                cat === 'Tất cả'
                  ? photos.length
                  : photos.filter((p) => (p.category || '').trim() === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCat(cat);
                    setLightboxPos(null);
                  }}
                  className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border px-4 py-2 text-xs font-bold transition-all cursor-pointer"
                  style={{
                    borderColor: isSelected ? theme.accentColor : theme.cardBorderColor,
                    backgroundColor: isSelected && !shouldAnimate ? theme.buttonBgColor : theme.cardBgColor,
                    color: isSelected ? theme.buttonTextColor : theme.cardTitleColor,
                  }}
                >
                  {isSelected && shouldAnimate && (
                    <motion.span
                      layoutId={`lookbook-pill-${tabGroupId}`}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: theme.buttonBgColor }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span className="relative z-10 opacity-75">({count})</span>
                </button>
              );
            })}
          </ScrollReveal>
        </div>

        {/* Lưới Lookbook Masonry sole chiều cao (Staggered Columns) */}
        <StaggerContainer
          key={activeCat}
          stagger={0.08}
          className="agy-tab-swap columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
        >
          {filteredPhotos.map((photo, fIdx) => {
            const isTall = photo.aspect === 'tall' || photo.realIdx % 2 === 0;
            return (
              <StaggerItem
                as="figure"
                key={photo.realIdx}
                onClick={() => {
                  if (isEditMode) return;
                  setLightboxPos(fIdx);
                }}
                className="group relative break-inside-avoid overflow-hidden rounded-3xl shadow-md transition-shadow duration-500 hover:shadow-xl cursor-pointer"
              >
                <CanvasCardDeleteButton
                  title={`Xoá ảnh "${photo.title || photo.realIdx + 1}"`}
                  onClick={() => removeCard(photo.realIdx)}
                />

                {photo.image && (
                  <ImageMaskReveal
                    src={photo.image}
                    alt={photo.title}
                    direction="up"
                    delay={(fIdx % 6) * 0.06}
                    hoverZoom
                    className={`w-full ${isTall ? 'h-80 sm:h-96' : 'h-56 sm:h-64'}`}
                    imgClassName="h-full w-full object-cover"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div className="agy-caption-slide">
                    {photo.category && (
                      <span
                        className="agy-badge-float inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: theme.badgeBgColor,
                          color: theme.badgeTextColor,
                        }}
                      >
                        {photo.category}
                      </span>
                    )}
                    <div className="mt-1.5 text-sm font-bold leading-snug text-white">
                      {photo.title}
                    </div>
                  </div>
                  <span className="agy-icon-micro flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </figcaption>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <CanvasAddCardBar
          label="Thêm ảnh mới vào Lookbook"
          isEmpty={photos.length === 0}
          dark={theme.isDarkBg}
          onClick={() => addCard()}
        />
      </div>

      {/* Modal Lightbox toàn màn hình qua Portal để không bị ảnh hưởng bởi transform: scale của Canvas */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeLightboxItem && (
              <motion.div
                role="dialog"
                aria-modal="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxPos(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.93, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-slate-900 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPos(null)}
                    aria-label="Đóng ảnh phóng to"
                    className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-transform hover:scale-105 hover:bg-black/80 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <motion.img
                    key={activeLightboxItem.image + '-' + lightboxPos}
                    initial={{ opacity: 0.35, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.title}
                    className="max-h-[75vh] w-full bg-black object-contain"
                  />

                  <div className="flex items-center justify-between gap-4 px-6 py-4 text-white">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                        {activeLightboxItem.category} · {lightboxPos + 1}/{filteredPhotos.length}
                      </div>
                      <div className="mt-0.5 text-sm font-bold sm:text-base">
                        {activeLightboxItem.title}
                      </div>
                    </div>

                    {filteredPhotos.length > 1 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxPos(
                              (p) => (p - 1 + filteredPhotos.length) % filteredPhotos.length
                            )
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20 cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setLightboxPos((p) => (p + 1) % filteredPhotos.length)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20 cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
