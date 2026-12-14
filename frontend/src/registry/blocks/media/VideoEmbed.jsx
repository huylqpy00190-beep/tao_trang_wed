import React from 'react';

function normalizeEmbedUrl(url = '') {
  if (!url) return '';
  const ytWatchMatch = /youtube\.com\/watch\?v=([\w-]+)/.exec(url);
  if (ytWatchMatch) {
    return `https://www.youtube.com/embed/${ytWatchMatch[1]}`;
  }
  const ytShortMatch = /youtu\.be\/([\w-]+)/.exec(url);
  if (ytShortMatch) {
    return `https://www.youtube.com/embed/${ytShortMatch[1]}`;
  }
  return url;
}

export default function VideoEmbed({
  heading = '',
  videoUrl = '',
  borderRadius = 16,
  aspectRatio = '16/9',
  backgroundColor = '#ffffff',
}) {
  const embedSrc = normalizeEmbedUrl(videoUrl);
  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(embedSrc);

  return (
    <section className="w-full px-6 py-12" style={{ backgroundColor }}>
      <div className="mx-auto max-w-5xl">
        {heading && <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">{heading}</h2>}
        <div
          className="w-full overflow-hidden bg-slate-900 shadow-lg"
          style={{
            borderRadius: `${Number(borderRadius) ?? 16}px`,
            aspectRatio,
          }}
        >
          {isDirectVideo ? (
            <video src={embedSrc} controls className="h-full w-full object-cover" />
          ) : embedSrc ? (
            <iframe
              src={embedSrc}
              title={heading || 'Embedded Video'}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
              Chưa nhập URL Video
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
