import React from 'react';

const ALIGNMENT_CLASSES = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

export default function HeroBanner({
  title = 'Tiêu đề Hero Banner',
  subtitle = '',
  backgroundImage = '',
  overlayOpacity = 55,
  ctaText,
  buttonLabel,
  ctaUrl = '#',
  ctaColor = '#2563eb',
  textColor = '#ffffff',
  align = 'center',
  paddingY = 112,
  paddingX = 32,
}) {
  const displayCta = ctaText ?? buttonLabel ?? '';
  const alignClass = ALIGNMENT_CLASSES[align] || ALIGNMENT_CLASSES.center;
  const clampedOverlay = Math.min(95, Math.max(0, Number(overlayOpacity) || 0)) / 100;
  const responsivePy = `clamp(52px, 9vw, ${Number(paddingY) || 96}px)`;
  const responsivePx = `clamp(16px, 4vw, ${Number(paddingX) || 32}px)`;

  return (
    <section
      className="relative w-full overflow-hidden bg-slate-900 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: backgroundImage ? `url("${backgroundImage}")` : undefined,
        paddingTop: responsivePy,
        paddingBottom: responsivePy,
        paddingLeft: responsivePx,
        paddingRight: responsivePx,
      }}
    >
      {/* Lớp phủ tối giúp nổi bật chữ trên nền ảnh */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: `rgba(15, 23, 42, ${clampedOverlay})` }}
      />

      <div className={`relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-5 ${alignClass}`}>
        <h1
          className="w-full max-w-4xl break-words text-balance text-[1.75rem] font-extrabold leading-[1.22] tracking-tight sm:text-5xl sm:leading-tight"
          style={{ color: textColor }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="w-full max-w-2xl break-words text-pretty text-sm leading-relaxed opacity-90 sm:text-lg"
            style={{ color: textColor }}
          >
            {subtitle}
          </p>
        )}

        {displayCta && (
          <div className="w-full pt-1 sm:w-auto sm:pt-2">
            <a
              href={ctaUrl}
              className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] no-underline sm:w-auto sm:text-base"
              style={{ backgroundColor: ctaColor }}
            >
              {displayCta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
