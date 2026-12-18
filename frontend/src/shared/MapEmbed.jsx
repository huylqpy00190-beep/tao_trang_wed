import React, { useEffect, useState } from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

/**
 * Bản đồ Google Maps nhúng, dùng chung cho các khối Booking.
 * - Luôn phủ kín khung cha (khung cha cần `relative` + chiều cao xác định).
 * - Lazy-load để không làm chậm tải trang trên di động.
 * - Hiển thị khung chờ (skeleton) có ghim vị trí trong lúc tải.
 * - Trên mobile/tablet (< lg): nút lớn "Mở Google Maps" để mở thẳng ứng dụng bản đồ —
 *   thao tác kéo/zoom bản đồ nhỏ trong trang rất khó dùng bằng ngón tay.
 *
 * Lưu ý kiểm thử: Chrome DevTools (Device Toolbar) có lỗi render iframe khác domain khi
 * DPR > 1 (bản đồ co nhỏ ở góc trên trái). Thiết bị thật không bị; kiểm tra bằng DPR = 1
 * hoặc mở trên điện thoại thật qua http://<IP-máy>:5173.
 */
export default function MapEmbed({ src, title = 'Bản đồ', openUrl, accentColor = '#0f766e', openLabel = 'Mở Google Maps' }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(false), [src]);

  if (!src) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-slate-500">
        <MapPin className="h-6 w-6" style={{ color: accentColor }} />
        <span>Bản đồ đường đi</span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 flex animate-pulse flex-col items-center justify-center gap-2 bg-slate-200 text-xs font-semibold text-slate-500">
          <MapPin className="h-7 w-7" style={{ color: accentColor }} />
          <span>Đang tải bản đồ…</span>
        </div>
      )}
      <iframe
        key={src}
        src={src}
        title={title}
        width="100%"
        height="100%"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 block h-full w-full max-w-none border-0"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      {openUrl && (
        <a
          href={openUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-bold shadow-lg no-underline backdrop-blur-sm lg:hidden"
          style={{ color: accentColor }}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>{openLabel}</span>
          <ExternalLink className="h-3 w-3 shrink-0" />
        </a>
      )}
    </>
  );
}
