import React from 'react';
import {
  useCanvasCardList,
  CanvasCardDeleteButton,
  CanvasAddCardBar,
} from '../../../renderer/BlockEditContext.jsx';

const DEFAULT_FRAMES = [
  {
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    cap: 'Sảnh chính phong cách Indochine & Châu Âu',
  },
  {
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    cap: 'Quầy Cocktail & Hầm vang cổ điển',
  },
  {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    cap: 'Bàn tiệc sân vườn dưới ánh đèn vàng',
  },
];

const NEW_FRAME_CARD = {
  url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  cap: 'Không gian phòng tiệc riêng tư',
};

function resolveLegacyFrames(p = {}) {
  if (p.img1 !== undefined || p.img2 !== undefined || p.img3 !== undefined) {
    return [
      { url: p.img1 ?? DEFAULT_FRAMES[0].url, cap: p.cap1 ?? DEFAULT_FRAMES[0].cap },
      { url: p.img2 ?? DEFAULT_FRAMES[1].url, cap: p.cap2 ?? DEFAULT_FRAMES[1].cap },
      { url: p.img3 ?? DEFAULT_FRAMES[2].url, cap: p.cap3 ?? DEFAULT_FRAMES[2].cap },
    ].filter((f) => f.url || f.cap);
  }
  return null;
}

export const GalleryFilmstripConfig = {
  type: 'GalleryFilmstrip',
  category: '06_media',
  variantCode: '03 · 3 Khung vòm',
  iconName: 'GalleryHorizontal',
  label: '03 · Bộ Sưu Tập 3 Khung Vòm Kiến Trúc',
  isContainer: false,
  defaultProps: {
    heading: 'Góc Nhìn Kiến Trúc & Ánh Sáng Tại {{business.name}}',
    frames: DEFAULT_FRAMES,
    backgroundColor: '#fafaf9',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề bộ ảnh', type: 'text' },
    {
      key: 'frames',
      label: 'Danh sách Thẻ khung vòm',
      type: 'cardList',
      itemLabel: 'Khung ảnh',
      addLabel: 'Thêm thẻ',
      titleKey: 'cap',
      imageKey: 'url',
      defaultItems: DEFAULT_FRAMES,
      defaultItem: NEW_FRAME_CARD,
      resolveInitial: resolveLegacyFrames,
      fields: [
        { key: 'cap', label: 'Chú thích khung ảnh', type: 'text' },
        { key: 'url', label: 'Hình ảnh khung vòm', type: 'image' },
      ],
    },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function GalleryFilmstrip(props) {
  const {
    heading = '',
    backgroundColor = '#fafaf9',
  } = props;

  const { items: frames, addCard, removeCard } = useCanvasCardList({
    propKey: 'frames',
    resolvedProps: props,
    legacyBuilder: resolveLegacyFrames,
    defaultItems: DEFAULT_FRAMES,
    newItemTemplate: NEW_FRAME_CARD,
  });

  return (
    <section id="gallery" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-6xl">
        {heading && (
          <h2 className="mb-8 text-balance text-center font-serif text-2xl font-bold text-slate-900 sm:mb-12 sm:text-4xl">
            {heading}
          </h2>
        )}

        {frames.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 md:grid-cols-3">
            {frames.map((frame, i) => (
              <figure key={i} className="relative m-0 flex flex-col items-center text-center">
                <CanvasCardDeleteButton
                  title={`Xoá khung "${frame.cap || i + 1}"`}
                  className="top-3 right-3"
                  onClick={() => removeCard(i)}
                />
                <div className="h-72 w-full overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white shadow-lg sm:h-96">
                  {frame.url && (
                    <img
                      src={frame.url}
                      alt={frame.cap}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  )}
                </div>
                {frame.cap && (
                  <figcaption className="mt-3.5 text-sm font-semibold text-slate-700">
                    {frame.cap}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}

        <CanvasAddCardBar
          label="Thêm thẻ khung vòm"
          isEmpty={frames.length === 0}
          onClick={() => addCard()}
        />
      </div>
    </section>
  );
}
