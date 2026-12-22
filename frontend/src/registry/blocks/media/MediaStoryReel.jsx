import React, { useState } from 'react';
import { Film, Play, Clock, Sparkles } from 'lucide-react';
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
  HoverLiftCard,
} from '../../../components/motion/index.js';

const DEFAULT_CHAPTERS = [
  {
    episode: 'Tập 01 · 05:30 AM',
    duration: '01:45',
    title: 'Đón chuyến ghe hải sản đầu ngày cập bến',
    story:
      'Bếp trưởng trực tiếp tuyển chọn những mẻ tôm hùm, cá mú đỏ và cua biển khỏe nhất vừa cập cảng để đưa thẳng về hệ thống bể oxy tại nhà hàng.',
    videoUrl: '',
    posterImage:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1300&q=80',
  },
  {
    episode: 'Tập 02 · 10:00 AM',
    duration: '02:10',
    title: 'Nhóm lửa than trắng Binchotan 750°C trong gian bếp mở',
    story:
      'Quá trình ủ lửa than trắng kéo dài 45 phút để đạt nhiệt hồng ngoại ổn định, sẵn sàng khóa trọn vị ngọt mọng cho từng thớ thịt và hải sản.',
    videoUrl: '',
    posterImage:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1300&q=80',
  },
  {
    episode: 'Tập 03 · 05:30 PM',
    duration: '01:30',
    title: 'Thức giấc hầm rượu vang & nghi thức chuẩn bị bàn tiệc tối',
    story:
      'Từng chiếc ly pha lê được đánh bóng thủ công, ánh nến thắp sáng và rượu vang được thở ở nhiệt độ lý tưởng trước giờ đón khách.',
    videoUrl: '',
    posterImage:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1300&q=80',
  },
  {
    episode: 'Tập 04 · 08:00 PM',
    duration: '02:05',
    title: 'Khoảnh khắc trình diễn đốt rượu Flambé ngay tại bàn',
    story:
      'Trải nghiệm thị giác sống động và hương thơm quyến rũ lan tỏa khắp không gian trong những buổi tiệc kỷ niệm đáng nhớ.',
    videoUrl: '',
    posterImage:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1300&q=80',
  },
];

const NEW_CHAPTER = {
  episode: 'Tập mới · Hậu trường',
  duration: '01:20',
  title: 'Câu chuyện hậu trường bếp & không gian',
  story: 'Lời bình ngắn chia sẻ tâm huyết đằng sau thước phim hoặc khung hình tư liệu này.',
  videoUrl: '',
  posterImage:
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1300&q=80',
};

function toEmbedUrl(rawUrl = '') {
  const url = String(rawUrl || '').trim();
  if (!url) return '';
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  return url;
}

export const MediaStoryReelConfig = {
  type: 'MediaStoryReel',
  category: '07_media',
  variantCode: '05 · Playlist Hậu Trường',
  iconName: 'Film',
  label: '05 · Trình Phát Playlist Hậu Trường Bếp Theo Tập',
  isContainer: false,
  defaultProps: {
    sectionId: 'gallery',
    eyebrow: 'NHẬT KÝ HẬU TRƯỜNG 24 GIỜ',
    heading: 'Một ngày chuẩn bị bàn tiệc bên trong căn bếp {{business.name}}',
    subtitle:
      'Chọn từng tập trong danh sách phát bên phải để theo dõi hành trình từ bến cảng sớm mai đến bàn tiệc lung linh ánh nến.',
    chapters: DEFAULT_CHAPTERS,
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'eyebrow', label: 'Nhãn nhỏ phía trên', type: 'text' },
    { key: 'heading', label: 'Tiêu đề Playlist Hậu trường', type: 'text' },
    { key: 'subtitle', label: 'Mô tả dẫn nhập', type: 'textarea' },
    {
      key: 'chapters',
      label: 'Danh sách Tập phát trong Playlist',
      type: 'cardList',
      itemLabel: 'Tập phim',
      addLabel: 'Thêm tập hậu trường',
      titleKey: 'title',
      subtitleKey: 'episode',
      defaultItems: DEFAULT_CHAPTERS,
      defaultItem: NEW_CHAPTER,
      fields: [
        { key: 'episode', label: 'Mã tập & Mốc giờ', type: 'text' },
        { key: 'duration', label: 'Thời lượng (VD: 01:45)', type: 'text' },
        { key: 'title', label: 'Tiêu đề tập hậu trường', type: 'text' },
        { key: 'story', label: 'Lời kể chuyện của Bếp', type: 'textarea' },
        { key: 'posterImage', label: 'Ảnh bìa khung hình lớn', type: 'image' },
        {
          key: 'videoUrl',
          label: 'Link YouTube / MP4 (để trống nếu dùng ảnh tư liệu)',
          type: 'text',
        },
      ],
    },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền khu vực', type: 'color' },
    { key: 'textColor', label: 'Màu chữ', type: 'color' },
    { key: 'cardBgColor', label: 'Nền danh sách Playlist', type: 'color', group: 'card' },
    { key: 'cardBorderColor', label: 'Viền mục Playlist', type: 'color', group: 'card' },
  ],
};

export default function MediaStoryReel(props) {
  const { eyebrow = '', heading = '', subtitle = '', sectionId } = props;

  const theme = resolveBlockColors(props, {
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    textColor: '#f8fafc',
    darkCardBgColor: '#1e293b',
  });
  const resolvedSectionId = resolveSectionId(sectionId, 'gallery');

  const { items: chapters, addCard, removeCard } = useCanvasCardList({
    propKey: 'chapters',
    resolvedProps: props,
    defaultItems: DEFAULT_CHAPTERS,
    newItemTemplate: NEW_CHAPTER,
  });

  const [currentIdx, setCurrentIdx] = useState(0);
  const safeIdx = chapters.length > 0 ? Math.min(currentIdx, chapters.length - 1) : 0;
  const activeChapter = chapters[safeIdx] || DEFAULT_CHAPTERS[0];
  const embedUrl = toEmbedUrl(activeChapter?.videoUrl);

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
        <ScrollReveal direction="up" className="max-w-3xl space-y-3">
          {eyebrow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: theme.badgeBgColor, color: theme.badgeTextColor }}
            >
              <Film className="h-3.5 w-3.5" />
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
            <p className="text-sm sm:text-base" style={{ color: theme.subtitleColor }}>
              {subtitle}
            </p>
          )}
        </ScrollReveal>

        {/* Giao diện Cinema Player (8 cột) + Playlist Tập (4 cột) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Màn hình chính */}
          {activeChapter && (
            <ScrollReveal
              direction="left"
              className="group overflow-hidden rounded-3xl border shadow-2xl lg:col-span-8"
              style={{
                backgroundColor: theme.cardBgColor,
                borderColor: theme.cardBorderColor,
              }}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                {embedUrl ? (
                  <iframe
                    key={embedUrl}
                    src={embedUrl}
                    title={activeChapter.title}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    {activeChapter.posterImage && (
                      <ImageMaskReveal
                        key={safeIdx}
                        src={activeChapter.posterImage}
                        alt={activeChapter.title}
                        direction="center"
                        hoverZoom
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/30" />
                    <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                      <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                      <span>{activeChapter.episode}</span>
                    </div>
                    {chapters.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setCurrentIdx((safeIdx + 1) % chapters.length)}
                        aria-label="Chuyển tập tiếp theo"
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      >
                        <span
                          className="agy-play-ripple flex h-14 w-14 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
                          style={{
                            backgroundColor: theme.accentColor,
                            '--ripple-color': theme.accentColor,
                          }}
                        >
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </button>
                    )}
                  </>
                )}
              </div>

              <div key={safeIdx} className="agy-tab-swap space-y-3 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider"
                    style={{ color: theme.priceColor }}
                  >
                    Đang chiếu: {activeChapter.episode}
                  </span>
                  {activeChapter.duration && (
                    <span
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold"
                      style={{ color: theme.cardTextColor }}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      {activeChapter.duration}
                    </span>
                  )}
                </div>

                <h3
                  className="font-serif text-xl font-bold sm:text-2xl"
                  style={{ color: theme.cardTitleColor }}
                >
                  {activeChapter.title}
                </h3>

                {activeChapter.story && (
                  <p className="text-sm leading-relaxed" style={{ color: theme.cardTextColor }}>
                    {activeChapter.story}
                  </p>
                )}
              </div>
            </ScrollReveal>
          )}

          {/* Cột Playlist chuyển tập */}
          <StaggerContainer stagger={0.08} className="space-y-3 lg:col-span-4">
            <div
              className="text-xs font-extrabold uppercase tracking-widest"
              style={{ color: theme.subtitleColor }}
            >
              Danh sách tập ({chapters.length})
            </div>

            {chapters.map((ch, idx) => {
              const isPlaying = idx === safeIdx;
              return (
                <StaggerItem key={idx}>
                  <HoverLiftCard
                    liftY={3}
                    role="button"
                    tabIndex={0}
                    onClick={() => setCurrentIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setCurrentIdx(idx);
                    }}
                    className="group relative flex items-center gap-3.5 rounded-2xl border p-3 transition-all cursor-pointer"
                    style={{
                      backgroundColor: theme.cardBgColor,
                      borderColor: isPlaying ? theme.accentColor : theme.cardBorderColor,
                      boxShadow: isPlaying ? `0 0 0 2px ${theme.accentColor}` : 'none',
                    }}
                  >
                    <CanvasCardDeleteButton
                      title={`Xoá tập "${ch.title || idx + 1}"`}
                      onClick={() => removeCard(idx)}
                    />

                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-900">
                      {ch.posterImage && (
                        <img
                          src={ch.posterImage}
                          alt={ch.title}
                          className="agy-dish-img h-full w-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full ${
                            isPlaying ? 'agy-play-ripple' : ''
                          }`}
                          style={{
                            backgroundColor: isPlaying ? theme.accentColor : 'rgba(0,0,0,0.65)',
                            color: '#ffffff',
                            '--ripple-color': theme.accentColor,
                          }}
                        >
                          <Play className="h-3 w-3 fill-current" />
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="min-w-0 break-words text-[10px] font-extrabold uppercase leading-snug tracking-wider"
                          style={{ color: theme.priceColor }}
                        >
                          {ch.episode}
                        </span>
                        {ch.duration && (
                          <span
                            className="font-mono text-[10px]"
                            style={{ color: theme.cardTextColor }}
                          >
                            {ch.duration}
                          </span>
                        )}
                      </div>
                      <div
                        className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug"
                        style={{ color: theme.cardTitleColor }}
                      >
                        {ch.title}
                      </div>
                    </div>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}

            <CanvasAddCardBar
              label="Thêm tập mới vào Playlist"
              isEmpty={chapters.length === 0}
              dark={theme.isDarkBg}
              onClick={() => addCard()}
            />
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
