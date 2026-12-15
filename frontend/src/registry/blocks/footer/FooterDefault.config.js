export const FooterDefaultConfig = {
  type: 'FooterDefault',
  category: 'Footer',
  label: 'Chân Trang Mặc Định',
  isContainer: false,
  defaultProps: {
    sectionId: 'footer',
    copyright: '© 2026 {{business.name}} — Địa chỉ: {{business.address}} | Hotline: {{business.phone}}',
    backgroundColor: '#0f172a',
    textColor: '#cbd5e1',
  },
  inspectorSchema: [
    {
      key: 'copyright',
      label: 'Nội dung bản quyền & liên hệ',
      type: 'textarea',
      placeholder: '© 2026 {{business.name}}',
    },
    {
      key: 'backgroundColor',
      label: 'Màu nền Footer',
      type: 'color',
    },
    {
      key: 'textColor',
      label: 'Màu chữ Footer',
      type: 'color',
    },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
  ],
};
