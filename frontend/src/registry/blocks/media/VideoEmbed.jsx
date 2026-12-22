import React, { useState, useRef, useEffect } from 'react';
import { Play } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP } from '../../../shared/blockTheme.js';
import { ScrollReveal, ImageMaskReveal } from '../../../components/motion/index.js';


function extractYoutubeId(url = '') {
  if (!url) return '';
  const match = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/.exec(url);
  return match ? match[1] : '';
}

function normalizeEmbedUrl(url = '') {
  if (!url) return '';
  const ytId = extractYoutubeId(url);
  if (ytId) {
    return `https://www.youtube.com/embed/${ytId}`;
  }
  return url;
}

export default function VideoEmbed({
    heading = '',
    videoUrl = '',
    borderRadius = 16,
    aspectRatio = '16/9',
    backgroundColor,
    textColor,
    sectionId,
    primaryColor,
    accentColor,
    bgColor,
    titleColor,
    subtitleColor,
    badgeBgColor,
    badgeTextColor,
    cardBgColor,
    cardBorderColor,
    cardTitleColor,
    cardTextColor,
    priceColor,
    featuredCardBgColor,
    featuredCardTitleColor,
    featuredCardTextColor,
    featuredPriceColor,
    buttonBgColor,
    buttonTextColor,
    secondaryButtonBgColor,
    secondaryButtonTextColor,
  }) {
  const __theme = resolveBlockColors(
    {
      sectionId, primaryColor, accentColor, backgroundColor, bgColor, textColor,
      titleColor, subtitleColor, badgeBgColor, badgeTextColor,
      cardBgColor, cardBorderColor, cardTitleColor, cardTextColor, priceColor,
      featuredCardBgColor, featuredCardTitleColor, featuredCardTextColor, featuredPriceColor,
      buttonBgColor, buttonTextColor, secondaryButtonBgColor, secondaryButtonTextColor,
      ctaColor: typeof ctaColor !== 'undefined' ? ctaColor : undefined,
      goldAccent: typeof goldAccent !== 'undefined' ? goldAccent : undefined,
    },
    { backgroundColor: '#ffffff', textColor: '#0f172a' }
  );
  accentColor = __theme.accentColor;
  primaryColor = __theme.primaryColor;
  backgroundColor = __theme.backgroundColor;
  bgColor = __theme.bgColor;
  textColor = __theme.textColor;
  titleColor = __theme.titleColor;
  subtitleColor = __theme.subtitleColor;
  badgeBgColor = __theme.badgeBgColor;
  badgeTextColor = __theme.badgeTextColor;
  cardBgColor = __theme.cardBgColor;
  cardBorderColor = __theme.cardBorderColor;
  cardTitleColor = __theme.cardTitleColor;
  cardTextColor = __theme.cardTextColor;
  priceColor = __theme.priceColor;
  featuredCardBgColor = __theme.featuredCardBgColor;
  featuredCardTitleColor = __theme.featuredCardTitleColor;
  featuredCardTextColor = __theme.featuredCardTextColor;
  featuredPriceColor = __theme.featuredPriceColor;
  buttonBgColor = __theme.buttonBgColor;
  buttonTextColor = __theme.buttonTextColor;
  secondaryButtonBgColor = __theme.secondaryButtonBgColor;
  secondaryButtonTextColor = __theme.secondaryButtonTextColor;
  if (typeof ctaColor !== 'undefined') ctaColor = __theme.accentColor;
  if (typeof goldAccent !== 'undefined') goldAccent = __theme.accentColor;
  const __sectionId = resolveSectionId(sectionId, 'gallery');

  const embedSrc = normalizeEmbedUrl(videoUrl);
  const ytId = extractYoutubeId(videoUrl);
  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(embedSrc);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setIsPlaying(false);
  }, [videoUrl]);

  const handleStartPlay = () => {
    setIsPlaying(true);
    if (isDirectVideo && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const activeIframeSrc =
    ytId && isPlaying
      ? `${embedSrc}${embedSrc.includes('?') ? '&' : '?'}autoplay=1`
      : embedSrc;

  return (
    <section id={__sectionId} className="w-full px-4 py-10 sm:px-6 sm:py-12" style={{ scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,  backgroundColor, color: textColor }}>
      <div className="mx-auto max-w-5xl">
        {heading && (
          <ScrollReveal direction="up">
            <h2 className="mb-6 text-2xl font-bold tracking-tight" style={{ color: titleColor }}>
              {heading}
            </h2>
          </ScrollReveal>
        )}
        <ImageMaskReveal
          direction="center"
          hoverZoom={false}
          className="group relative w-full overflow-hidden bg-slate-900 shadow-xl"
          style={{
            borderRadius: `${Number(borderRadius) ?? 16}px`,
            aspectRatio,
          }}
        >
          {isDirectVideo ? (
            <div className="relative h-full w-full">
              <video
                ref={videoRef}
                src={embedSrc}
                controls
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="h-full w-full object-cover"
              />
              {!isPlaying && (
                <button
                  type="button"
                  onClick={handleStartPlay}
                  aria-label="Phát video"
                  className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition-colors hover:bg-slate-950/25 cursor-pointer"
                >
                  <span
                    className="agy-play-ripple flex h-16 w-16 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
                    style={{
                      backgroundColor: accentColor || '#f59e0b',
                      '--ripple-color': accentColor || '#f59e0b',
                    }}
                  >
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                  </span>
                </button>
              )}
            </div>
          ) : embedSrc ? (
            ytId && !isPlaying ? (
              <button
                type="button"
                onClick={handleStartPlay}
                aria-label={heading || 'Phát video'}
                className="relative flex h-full w-full items-center justify-center overflow-hidden bg-slate-950 cursor-pointer"
              >
                <img
                  src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                  alt={heading || 'Video Thumbnail'}
                  className="agy-dish-img absolute inset-0 h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-slate-950/30" />
                <span
                  className="agy-play-ripple relative z-10 flex h-16 w-16 items-center justify-center rounded-full text-white shadow-2xl transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
                  style={{
                    backgroundColor: accentColor || '#f59e0b',
                    '--ripple-color': accentColor || '#f59e0b',
                  }}
                >
                  <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                </span>
                {heading && (
                  <span className="agy-caption-slide absolute inset-x-6 bottom-5 z-10 text-left text-xs font-bold uppercase tracking-widest text-white/90 sm:text-sm">
                    {heading}
                  </span>
                )}
              </button>
            ) : (
              <iframe
                src={activeIframeSrc}
                title={heading || 'Embedded Video'}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-sm text-slate-400">
              <span
                className="agy-play-ripple flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg"
                style={{
                  backgroundColor: accentColor || '#f59e0b',
                  '--ripple-color': accentColor || '#f59e0b',
                }}
              >
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
              <span>Chưa nhập URL Video</span>
            </div>
          )}
        </ImageMaskReveal>
      </div>
    </section>
  );
}
