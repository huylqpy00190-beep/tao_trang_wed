import React, { useEffect, useState } from 'react';

/**
 * Logo thương hiệu thích ứng theo tỉ lệ ảnh:
 * - Logo vuông / tròn (tỉ lệ ≤ 1.35): hiển thị dạng huy hiệu tròn.
 * - Logo ngang (wordmark, vd 160×48): hiển thị nguyên vẹn bằng object-contain, KHÔNG cắt vào hình tròn
 *   (tránh lỗi chỉ còn thấy chữ "Mais" của "La Maison").
 * - Lỗi tải ảnh / chưa có logo: hiển thị chữ viết tắt (monogram) thay vì alt-text bị tràn.
 *
 * `onVariantChange(variant)` báo cho header biết loại logo để sắp xếp bố cục trên mobile.
 */
export function getBrandInitials(name = '') {
  const words = String(name)
    .replace(/\{\{.*?\}\}/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '•';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export default function BrandLogo({
  src,
  alt = '',
  accentColor = '#0f766e',
  monogramTextColor = '#ffffff',
  className = '',
  wideClassName = 'h-8 w-auto max-w-[120px] sm:h-9 sm:max-w-[150px]',
  squareClassName = 'h-8 w-8 sm:h-9 sm:w-9',
  onVariantChange,
}) {
  const hasValidSrc = Boolean(src && !String(src).includes('{{'));
  const [variant, setVariant] = useState(hasValidSrc ? 'loading' : 'monogram');
  const [trackedSrc, setTrackedSrc] = useState(src);

  // Đặt lại trạng thái ngay trong lúc render khi đổi logo (không dùng useEffect: ảnh đã cache
  // có thể bắn onLoad TRƯỚC khi effect chạy, khiến logo bị kẹt ở trạng thái ẩn).
  if (trackedSrc !== src) {
    setTrackedSrc(src);
    setVariant(hasValidSrc ? 'loading' : 'monogram');
  }

  useEffect(() => {
    if (onVariantChange) onVariantChange(variant);
  }, [variant, onVariantChange]);

  if (variant === 'monogram') {
    return (
      <span
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-full text-[11px] font-black tracking-wide shadow-sm sm:text-xs ${squareClassName} ${className}`}
        style={{ backgroundColor: accentColor, color: monogramTextColor }}
      >
        {getBrandInitials(alt)}
      </span>
    );
  }

  const isWide = variant === 'wide';

  const classify = (img) => {
    const { naturalWidth: w, naturalHeight: h } = img;
    setVariant(w && h && w / h > 1.35 ? 'wide' : 'square');
  };

  return (
    <img
      ref={(img) => {
        // Ảnh đã có sẵn trong cache có thể hoàn tất trước khi sự kiện onLoad được gắn
        if (img && variant === 'loading' && img.complete && img.naturalWidth > 0) classify(img);
      }}
      src={src}
      alt={alt}
      onLoad={(e) => classify(e.currentTarget)}
      onError={() => setVariant('monogram')}
      className={`shrink-0 overflow-hidden text-[0px] ${
        isWide ? `rounded-md object-contain ${wideClassName}` : `rounded-full object-cover ring-2 ${squareClassName}`
      } ${variant === 'loading' ? 'opacity-0' : ''} ${className}`}
      style={isWide ? undefined : { '--tw-ring-color': accentColor }}
    />
  );
}
