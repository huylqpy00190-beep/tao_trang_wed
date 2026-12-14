import React from 'react';

const FALLBACK_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    caption: 'Hình nổi bật #1',
  },
  {
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    caption: 'Hình #2',
  },
  {
    url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    caption: 'Hình #3',
  },
  {
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    caption: 'Hình #4',
  },
  {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    caption: 'Hình #5',
  },
];

export default function Mosaic5({
  heading = 'Bộ sưu tập nổi bật',
  subheading = '',
  images = FALLBACK_IMAGES,
  gap = 16,
  borderRadius = 16,
  rowHeight = 210,
  backgroundColor = '#ffffff',
}) {
  // Đảm bảo luôn đủ 5 phần tử để giữ bố cục Mosaik 1 lớn + 4 nhỏ cân đối
  const normalizedImages = Array.from({ length: 5 }, (_, idx) => {
    const raw = Array.isArray(images) ? images[idx] : null;
    if (typeof raw === 'string') {
      return { url: raw, caption: `Ảnh #${idx + 1}` };
    }
    if (raw && raw.url) {
      return raw;
    }
    return FALLBACK_IMAGES[idx];
  });

  const numericGap = Number(gap) ?? 16;
  const numericRadius = Number(borderRadius) ?? 16;
  const numericRowHeight = Number(rowHeight) || 210;

  // Tự động nhận diện nền tối (vd: #0f172a, #1e293b, #000000) để chuyển chữ tiêu đề sang màu sáng rõ nét
  const bgLower = String(backgroundColor || '#ffffff').trim().toLowerCase();
  const isDarkBg =
    bgLower.startsWith('#0') ||
    bgLower.startsWith('#1') ||
    bgLower.startsWith('#2') ||
    bgLower.includes('slate-9');

  return (
    <section className="w-full py-14 px-6" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        {(heading || subheading) && (
          <div className="mb-8 max-w-2xl">
            {heading && (
              <h2
                className={`text-2xl font-bold tracking-tight sm:text-3xl ${
                  isDarkBg ? 'text-white' : 'text-slate-900'
                }`}
              >
                {heading}
              </h2>
            )}
            {subheading && (
              <p className={`mt-2 text-sm sm:text-base ${isDarkBg ? 'text-slate-300' : 'text-slate-600'}`}>
                {subheading}
              </p>
            )}
          </div>
        )}

        <div
          className="grid grid-cols-1 md:grid-cols-4"
          style={{
            gap: `${numericGap}px`,
            gridAutoRows: `${numericRowHeight}px`,
          }}
        >
          {normalizedImages.map((item, idx) => {
            const isHeroTile = idx === 0;

            return (
              <figure
                key={`${item.url}-${idx}`}
                className={`group relative m-0 overflow-hidden bg-slate-200 shadow-sm ${
                  isHeroTile ? 'md:col-span-2 md:row-span-2' : 'md:col-span-1 md:row-span-1'
                }`}
                style={{ borderRadius: `${numericRadius}px` }}
              >
                <img
                  src={item.url}
                  alt={item.caption || `Mosaic ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {item.caption && (
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent px-4 py-3 text-xs font-medium text-white sm:text-sm">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
