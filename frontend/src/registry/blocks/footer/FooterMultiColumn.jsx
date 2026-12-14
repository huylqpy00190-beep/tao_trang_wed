import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const FooterMultiColumnConfig = {
  type: 'FooterMultiColumn',
  category: '09_footer',
  variantCode: '02 · Footer 4 Cột',
  iconName: 'LayoutPanelTop',
  label: '02 · Footer Nhà Hàng Đa Cột Chuyên Nghiệp',
  isContainer: false,
  defaultProps: {
    brandName: '{{business.name}}',
    aboutText: 'Điểm hẹn ẩm thực tinh tế cho những bữa tối lãng mạn, sum họp gia đình và tiếp đón đối tác quan trọng.',
    address: '{{business.address}}',
    phone: '{{business.phone}}',
    email: '{{business.email}}',
    openHours: '10:00 – 22:30 (Tất cả các ngày trong tuần)',
    copyright: '© 2026 {{business.name}}. Bảo lưu mọi quyền.',
    backgroundColor: '#0f172a',
    accentColor: '#f59e0b',
  },
  inspectorSchema: [
    { key: 'brandName', label: 'Tên thương hiệu', type: 'text' },
    { key: 'aboutText', label: 'Đoạn giới thiệu ngắn', type: 'textarea' },
    { key: 'address', label: 'Địa chỉ', type: 'text' },
    { key: 'phone', label: 'Số điện thoại', type: 'text' },
    { key: 'email', label: 'Email', type: 'text' },
    { key: 'openHours', label: 'Giờ mở cửa', type: 'text' },
    { key: 'copyright', label: 'Dòng bản quyền', type: 'text' },
    { key: 'accentColor', label: 'Màu điểm nhấn', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền Footer', type: 'color' },
  ],
};

export default function FooterMultiColumn({
  brandName = '{{business.name}}',
  aboutText = '',
  address = '{{business.address}}',
  phone = '{{business.phone}}',
  email = '{{business.email}}',
  openHours = '',
  copyright = '© 2026 {{business.name}}',
  backgroundColor = '#0f172a',
  accentColor = '#f59e0b',
}) {
  return (
    <footer className="w-full px-6 pt-16 pb-8 text-slate-300" style={{ backgroundColor }}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Cột 1: Thương hiệu */}
        <div className="space-y-3">
          <div className="text-xl font-black text-white">{brandName}</div>
          <p className="text-xs leading-relaxed text-slate-400">{aboutText}</p>
        </div>

        {/* Cột 2: Liên kết nhanh */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-white">Khám Phá</div>
          <ul className="space-y-2 p-0 text-xs list-none">
            <li><a href="#menu" className="text-slate-400 hover:text-white no-underline">Thực đơn đặc trưng</a></li>
            <li><a href="#pricing" className="text-slate-400 hover:text-white no-underline">Set Menu & Đặt tiệc</a></li>
            <li><a href="#gallery" className="text-slate-400 hover:text-white no-underline">Không gian nhà hàng</a></li>
            <li><a href="#booking" className="text-slate-400 hover:text-white no-underline">Đặt bàn trực tuyến</a></li>
          </ul>
        </div>

        {/* Cột 3: Giờ mở cửa */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-white">Giờ Phục Vụ</div>
          <div className="flex items-start gap-2 text-xs text-slate-400">
            <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentColor }} />
            <span>{openHours}</span>
          </div>
          <p className="text-[11px] text-slate-500">Nhận đặt tiệc riêng & sự kiện theo khung giờ yêu cầu.</p>
        </div>

        {/* Cột 4: Thông tin liên hệ */}
        <div className="space-y-2.5 text-xs">
          <div className="font-bold uppercase tracking-wider text-white">Liên Hệ</div>
          <div className="flex items-start gap-2 text-slate-400">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentColor }} />
            <span>{address}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Phone className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
            <span>{phone}</span>
          </div>
          {email && (
            <div className="flex items-center gap-2 text-slate-400">
              <Mail className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
              <span>{email}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl text-center text-xs text-slate-500">{copyright}</div>
    </footer>
  );
}
