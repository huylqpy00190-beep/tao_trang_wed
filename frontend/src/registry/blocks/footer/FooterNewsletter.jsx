import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Globe } from 'lucide-react';

export const FooterNewsletterConfig = {
  type: 'FooterNewsletter',
  category: '10_footer',
  variantCode: '02 · Bản tin & MXH',
  iconName: 'Mail',
  label: '02 · Footer Đăng Ký Bản Tin & Kết Nối',
  isContainer: false,
  defaultProps: {
    brandName: '{{business.name}}',
    tagline: 'Không gian ẩm thực tinh tế & những buổi tối đáng nhớ bên người thân yêu.',
    newsletterTitle: 'Nhận Ưu Đãi Thực Đơn Mới & Vé Mời Đêm Nhạc',
    newsletterDesc:
      'Đăng ký email để nhận ưu đãi 15% cho lần đặt bàn tiếp theo và lịch sự kiện sớm nhất từ {{business.name}}.',
    buttonLabel: 'Đăng Ký',
    address: '{{business.address}}',
    phone: '{{business.phone}}',
    email: '{{business.email}}',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
    copyright: '© 2026 {{business.name}}. Thiết kế tinh tế cho trải nghiệm ẩm thực.',
    accentColor: '#f59e0b',
    backgroundColor: '#0b1120',
  },
  inspectorSchema: [
    { key: 'brandName', label: 'Tên thương hiệu', type: 'text' },
    { key: 'tagline', label: 'Khẩu hiệu thương hiệu', type: 'textarea' },
    { key: 'newsletterTitle', label: 'Tiêu đề hộp Bản tin', type: 'text' },
    { key: 'newsletterDesc', label: 'Mô tả ưu đãi Bản tin', type: 'textarea' },
    { key: 'buttonLabel', label: 'Nhãn nút Đăng ký', type: 'text' },
    { key: 'address', label: 'Địa chỉ', type: 'text' },
    { key: 'phone', label: 'Số điện thoại', type: 'text' },
    { key: 'email', label: 'Email liên hệ', type: 'text' },
    { key: 'facebookUrl', label: 'Liên kết Facebook', type: 'text' },
    { key: 'instagramUrl', label: 'Liên kết Instagram', type: 'text' },
    { key: 'copyright', label: 'Dòng bản quyền', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền Footer', type: 'color' },
  ],
};

export default function FooterNewsletter({
  brandName = '{{business.name}}',
  tagline = '',
  newsletterTitle = '',
  newsletterDesc = '',
  buttonLabel = 'Đăng Ký',
  address = '{{business.address}}',
  phone = '{{business.phone}}',
  email = '{{business.email}}',
  facebookUrl = 'https://facebook.com',
  instagramUrl = 'https://instagram.com',
  copyright = '© 2026 {{business.name}}',
  accentColor = '#f59e0b',
  backgroundColor = '#0b1120',
}) {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="w-full px-6 pt-16 pb-8 text-slate-300" style={{ backgroundColor }}>
      <div className="mx-auto max-w-7xl">
        {/* Khối Đăng ký nhận bản tin & ưu đãi */}
        <div className="mb-12 grid grid-cols-1 items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              style={{ color: accentColor }}
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Bản Tin Ưu Đãi VIP</span>
            </div>
            <h3 className="text-xl font-extrabold text-white sm:text-2xl">{newsletterTitle}</h3>
            {newsletterDesc && (
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {newsletterDesc}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                <span>Cảm ơn bạn đã đăng ký! Ưu đãi sẽ sớm được gửi qua email.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                }}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="Nhập địa chỉ email của bạn..."
                  className="min-w-0 flex-1 rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-xs text-white placeholder-slate-400 focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="submit"
                  style={{ backgroundColor: accentColor }}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-xs font-bold text-slate-950 shadow-md transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <span>{buttonLabel}</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Hàng Thương hiệu, Liên kết điều hướng & Kết nối MXH */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-center">
          <div className="max-w-md space-y-2">
            <div className="text-2xl font-black text-white">{brandName}</div>
            {tagline && <p className="text-xs leading-relaxed text-slate-400">{tagline}</p>}
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold">
            <a href="#menu" className="text-slate-300 hover:text-white no-underline">
              Thực đơn
            </a>
            <a href="#story" className="text-slate-300 hover:text-white no-underline">
              Câu chuyện
            </a>
            <a href="#pricing" className="text-slate-300 hover:text-white no-underline">
              Bảng giá
            </a>
            <a href="#news" className="text-slate-300 hover:text-white no-underline">
              Tin tức & Sự kiện
            </a>
            <a href="#booking" className="text-slate-300 hover:text-white no-underline">
              Đặt bàn
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white no-underline"
              >
                <Globe className="h-3.5 w-3.5" style={{ color: accentColor }} />
                <span>Facebook</span>
              </a>
            )}
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white no-underline"
              >
                <Globe className="h-3.5 w-3.5" style={{ color: accentColor }} />
                <span>Instagram</span>
              </a>
            )}
          </div>
        </div>

        {/* Hàng Địa chỉ, Hotline & Bản quyền */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {address && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" style={{ color: accentColor }} />
                {address}
              </span>
            )}
            {phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" style={{ color: accentColor }} />
                {phone}
              </span>
            )}
            {email && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" style={{ color: accentColor }} />
                {email}
              </span>
            )}
          </div>

          <div className="text-slate-500">{copyright}</div>
        </div>
      </div>
    </footer>
  );
}
