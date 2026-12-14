import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export const BookingSplitMapConfig = {
  type: 'BookingSplitMap',
  category: '08_booking',
  variantCode: '02 · Giờ & Bản đồ',
  iconName: 'MapPin',
  label: '02 · Lịch Mở Cửa Chi Tiết & Bản Đồ Đường Đi',
  isContainer: false,
  defaultProps: {
    heading: 'Ghé Thăm {{business.name}}',
    address: '{{business.address}}',
    phone: '{{business.phone}}',
    email: '{{business.email}}',
    weekdayHours: 'Thứ 2 – Thứ 6: 10:30 – 14:00 & 17:00 – 22:30',
    weekendHours: 'Thứ 7 – Chủ Nhật: 10:00 – 23:00 (Phục vụ xuyên suốt)',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=106.698%2C10.771%2C106.708%2C10.778&layer=mapnik',
    accentColor: '#d97706',
    backgroundColor: '#ffffff',
  },
  inspectorSchema: [
    { key: 'heading', label: 'Tiêu đề khu vực', type: 'text' },
    { key: 'address', label: 'Địa chỉ nhà hàng', type: 'text' },
    { key: 'phone', label: 'Số điện thoại', type: 'text' },
    { key: 'email', label: 'Email liên hệ', type: 'text' },
    { key: 'weekdayHours', label: 'Giờ mở cửa ngày thường', type: 'text' },
    { key: 'weekendHours', label: 'Giờ mở cửa cuối tuần', type: 'text' },
    { key: 'mapEmbedUrl', label: 'URL Bản đồ nhúng (Iframe)', type: 'text' },
    { key: 'accentColor', label: 'Màu biểu tượng', type: 'color' },
    { key: 'backgroundColor', label: 'Màu nền', type: 'color' },
  ],
};

export default function BookingSplitMap({
  heading = 'Ghé Thăm {{business.name}}',
  address = '{{business.address}}',
  phone = '{{business.phone}}',
  email = '{{business.email}}',
  weekdayHours = '',
  weekendHours = '',
  mapEmbedUrl = '',
  accentColor = '#d97706',
  backgroundColor = '#ffffff',
}) {
  return (
    <section id="contact" className="w-full px-4 py-12 sm:px-6 sm:py-16" style={{ backgroundColor }}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-5 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8 lg:col-span-5">
          <h2 className="text-balance text-2xl font-extrabold text-slate-900">{heading}</h2>

          <div className="space-y-4 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
              <div>
                <div className="font-bold text-slate-900">Địa chỉ</div>
                <div className="text-pretty">{address}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
              <div>
                <div className="font-bold text-slate-900">Hotline đặt bàn</div>
                <div>{phone}</div>
              </div>
            </div>

            {email && (
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
                <div className="min-w-0">
                  <div className="font-bold text-slate-900">Email</div>
                  <div className="break-all">{email}</div>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0" style={{ color: accentColor }} />
              <div>
                <div className="font-bold text-slate-900">Khung giờ phục vụ</div>
                <div className="text-xs leading-relaxed text-slate-600">{weekdayHours}</div>
                <div className="text-xs leading-relaxed text-slate-600">{weekendHours}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="min-h-[260px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-md sm:min-h-[360px] lg:col-span-7">
          {mapEmbedUrl ? (
            <iframe
              src={mapEmbedUrl}
              title="Bản đồ nhà hàng"
              className="h-full min-h-[260px] w-full border-0 sm:min-h-[360px]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-500">
              Bản đồ đường đi
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
