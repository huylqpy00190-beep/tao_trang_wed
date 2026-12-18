export const NavClassicConfig = {
  type: 'NavClassic',
  category: 'Navigation',
  label: 'Thanh Điều Hướng Cổ Điển',
  isContainer: false,
  defaultProps: {
    logoUrl: '{{business.logo_url}}',
    brandName: '{{business.name}}',
    menuItems: [
      { label: 'Trang chủ', href: '#' },
      { label: 'Thực đơn', href: '#menu' },
      { label: 'Không gian', href: '#gallery' },
      { label: 'Liên hệ', href: '#booking' },
    ],
    ctaLabel: 'Đặt bàn: {{business.phone}}',
    ctaHref: '#booking',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    accentColor: '#d97706',
    sticky: true,
  },
  inspectorSchema: [
    {
      key: 'logoUrl',
      label: 'Logo (URL hoặc biến {{business.logo_url}})',
      type: 'image',
      placeholder: 'https://... hoặc {{business.logo_url}}',
    },
    {
      key: 'brandName',
      label: 'Tên thương hiệu',
      type: 'text',
      placeholder: '{{business.name}}',
    },
    {
      key: 'menuItems',
      label: 'Danh sách Menu',
      type: 'menuList',
    },
    {
      key: 'ctaLabel',
      label: 'Nhãn nút hành động (CTA)',
      type: 'text',
      placeholder: 'Liên hệ: {{business.phone}}',
    },
    {
      key: 'ctaHref',
      label: 'Liên kết nút CTA',
      type: 'text',
      placeholder: '#booking',
    },
    {
      key: 'backgroundColor',
      label: 'Màu nền thanh điều hướng',
      type: 'color',
    },
    {
      key: 'textColor',
      label: 'Màu chữ',
      type: 'color',
    },
    {
      key: 'accentColor',
      label: 'Màu nút CTA',
      type: 'color',
    },
    {
      key: 'sticky',
      label: 'Ghim cố định đầu trang (Sticky)',
      type: 'boolean',
    },
  
    { key: 'buttonBgColor', label: 'Nền nút bấm chính', type: 'color', group: 'featuredButton' },
    { key: 'buttonTextColor', label: 'Chữ nút bấm chính', type: 'color', group: 'featuredButton' },
  ],
};
