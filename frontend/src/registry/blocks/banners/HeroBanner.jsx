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

  return (
    <section
      className="relative w-full overflow-hidden bg-slate-900 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: backgroundImage ? `url("${backgroundImage}")` : undefined,
        paddingTop: `${Number(paddingY) || 96}px`,
        paddingBottom: `${Number(paddingY) || 96}px`,
        paddingLeft: `${Number(paddingX) || 32}px`,
        paddingRight: `${Number(paddingX) || 32}px`,
      }}
    >
      {/* Lớp phủ tối giúp nổi bật chữ trên nền ảnh */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: `rgba(15, 23, 42, ${clampedOverlay})` }}
      />

      <div className={`relative z-10 mx-auto flex max-w-4xl flex-col gap-5 ${alignClass}`}>
        <h1
          className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl"
          style={{ color: textColor }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="max-w-2xl text-base leading-relaxed opacity-90 sm:text-lg"
            style={{ color: textColor }}
          >
            {subtitle}
          </p>
        )}

        {displayCta && (
          <div className="pt-2">
            <a
              href={ctaUrl}
              className="inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] no-underline"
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
