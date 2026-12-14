import React from 'react';

export const GalleryFilmstripConfig = {
  type: 'GalleryFilmstrip',
  category: '06_media',
  variantCode: '03 · 3 Khung vòm',
  iconName: 'GalleryHorizontal',
  label: '03 · Bộ Sưu Tập 3 Khung Vòm Kiến Trúc',
  isContainer: false,
  defaultProps: {
    heading: 'Góc Nhìn Kiến Trúc & Ánh Sáng Tại {{business.name}}',
    img1: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    cap1: 'Sảnh chính phong cách Indochine & Châu Âu',
    img2: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    cap2: 'Quầy Cocktail & Hầm vang cổ điển',
    img3: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    cap3: 'Bàn tiệc sân vườn dưới ánh đèn vàng',
    backgroundColor: '#fafaf9',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề bộ ảnh', type: 'text' },
    { key: 'img1', label: 'Ảnh khung vòm 1', type: 'image' },
    { key: 'cap1', label: 'Chú thích khung 1', type: 'text' },
    { key: 'img2', label: 'Ảnh khung vòm 2', type: 'image' },
    { key: 'cap2', label: 'Chú thích khung 2', type: 'text' },
    { key: 'img3', label: 'Ảnh khung vòm 3', type: 'image' },
    { key: 'cap3', label: 'Chú thích khung 3', type: 'text' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function GalleryFilmstrip({
  heading = '',
  img1 = '',
  cap1 = '',
  img2 = '',
  cap2 = '',
  img3 = '',
  cap3 = '',
  backgroundColor = '#fafaf9',
}) {
  const frames = [
    { url: img1, cap: cap1 },
    { url: img2, cap: cap2 },
    { url: img3, cap: cap3 },
  ];

  return (
    <section id="gallery" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto max-w-6xl">
        {heading && (
          <h2 className="mb-8 text-balance text-center font-serif text-2xl font-bold text-slate-900 sm:mb-12 sm:text-4xl">
            {heading}
          </h2>
        )}

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
          {frames.map((frame, i) => (
            <figure key={i} className="m-0 flex flex-col items-center text-center">
              <div className="h-72 w-full overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white shadow-lg sm:h-96">
                <img
                  src={frame.url}
                  alt={frame.cap}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              {frame.cap && <figcaption className="mt-3.5 text-sm font-semibold text-slate-700">{frame.cap}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
