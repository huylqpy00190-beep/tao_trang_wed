import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Globe } from 'lucide-react';
import { resolveBlockColors, resolveSectionId, SECTION_SCROLL_MARGIN_TOP, handleAnchorClick } from '../../../shared/blockTheme.js';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  ShineButton,
  withAlpha,
} from '../../../components/motion/index.js';


export const FooterNewsletterConfig = {
  type: 'FooterNewsletter',
  category: '11_footer',
  variantCode: '02 · Bản tin & MXH',
  iconName: 'Mail',
  label: '02 · Footer Đăng Ký Bản Tin & Kết Nối',
  isContainer: false,
  defaultProps: {
    sectionId: 'footer',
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
    textColor: '#e2e8f0',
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
    { key: 'textColor', label: 'Màu chữ Footer', type: 'color' },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
    { key: 'subtitleColor', label: 'Mô tả phụ của khối', type: 'color', group: 'header' },
    { key: 'titleColor', label: 'Tiêu đề chính của khối', type: 'color', group: 'header' },
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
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
    accentColor,
    backgroundColor,
    textColor,
    sectionId,
    primaryColor,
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
    { accentColor: '#f59e0b', backgroundColor: '#0b1120', textColor: '#e2e8f0' }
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
  const __sectionId = resolveSectionId(sectionId, 'footer');

  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer
      id={__sectionId}
      className="w-full px-4 pt-12 pb-8 sm:px-6 sm:pt-16"
      style={{
        scrollMarginTop: SECTION_SCROLL_MARGIN_TOP,
        backgroundColor,
        color: textColor,
        '--footer-accent': accentColor,
        '--input-accent': accentColor,
        '--input-glow': withAlpha(accentColor, 0.22),
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Khối Đăng ký nhận bản tin & ưu đãi */}
        <ScrollReveal
          direction="up"
          threshold={0.04}
          rootMargin="0px"
          className="mb-10 grid grid-cols-1 items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:mb-12 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              style={{ color: accentColor }}
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Bản Tin Ưu Đãi VIP</span>
            </div>
            <h3 className="text-xl font-extrabold sm:text-2xl" style={{ color: titleColor }}>{newsletterTitle}</h3>
            {newsletterDesc && (
              <p className="mt-1.5 text-xs leading-relaxed opacity-75 sm:text-sm" style={{ color: subtitleColor }}>
                {newsletterDesc}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="agy-tab-swap flex items-center gap-2.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3.5 text-xs font-semibold text-emerald-300">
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
                  className="agy-input-glow min-w-0 flex-1 rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-xs text-white placeholder-slate-400"
                />
                <ShineButton
                  as="button"
                  type="submit"
                  style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-xs font-bold shadow-md cursor-pointer"
                >
                  <span>{buttonLabel}</span>
                  <Send className="agy-arrow-slide h-3.5 w-3.5" />
                </ShineButton>
              </form>
            )}
          </div>
        </ScrollReveal>

        {/* Hàng Thương hiệu, Liên kết điều hướng & Kết nối MXH */}
        <StaggerContainer
          stagger={0.08}
          threshold={0.04}
          rootMargin="0px"
          className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-center"
        >
          <StaggerItem className="max-w-md space-y-2">
            <div className="text-2xl font-black" style={{ color: titleColor }}>{brandName}</div>
            {tagline && <p className="text-xs leading-relaxed opacity-75" style={{ color: subtitleColor }}>{tagline}</p>}
          </StaggerItem>

          <StaggerItem as="nav" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold">
            <a href="#menu" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-85 no-underline">
              Thực đơn
            </a>
            <a href="#about" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-85 no-underline">
              Câu chuyện
            </a>
            <a href="#pricing" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-85 no-underline">
              Bảng giá
            </a>
            <a href="#news" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-85 no-underline">
              Tin tức & Sự kiện
            </a>
            <a href="#booking" onClick={handleAnchorClick} style={{ color: textColor }} className="agy-footer-link opacity-85 no-underline">
              Đặt bàn
            </a>
          </StaggerItem>

          <StaggerItem className="flex items-center gap-2.5">
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: textColor }}
                className="agy-social-lift inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold opacity-90 hover:border-white/30 no-underline"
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
                style={{ color: textColor }}
                className="agy-social-lift inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold opacity-90 hover:border-white/30 no-underline"
              >
                <Globe className="h-3.5 w-3.5" style={{ color: accentColor }} />
                <span>Instagram</span>
              </a>
            )}
          </StaggerItem>
        </StaggerContainer>

        {/* Hàng Địa chỉ, Hotline & Bản quyền */}
        <ScrollReveal
          direction="up"
          threshold={0.01}
          rootMargin="0px"
          className="mt-6 flex flex-col items-center justify-between gap-4 text-xs sm:flex-row"
          style={{ color: textColor }}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 opacity-75">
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

          <div className="opacity-60">{copyright}</div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
