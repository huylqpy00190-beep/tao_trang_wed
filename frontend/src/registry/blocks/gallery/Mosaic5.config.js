export const Mosaic5Config = {
  type: 'Mosaic5',
  category: 'Gallery',
  label: 'Thư Viện 5 Ảnh Mosaik',
  isContainer: false,
  defaultProps: {
    sectionId: 'gallery',
    heading: 'Không gian & Món ăn đặc trưng của {{business.name}}',
    subheading: 'Sự kết hợp hài hòa giữa chất lượng dịch vụ và nghệ thuật bài trí hiện đại.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
        caption: 'Bít tết sườn nướng than hoa',
      },
      {
        url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
        caption: 'Quầy Bar & Rượu vang tuyển chọn',
      },
      {
        url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
        caption: 'Cocktail thủ công đặc biệt',
      },
      {
        url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
        caption: 'Món Âu chuẩn vị bếp trưởng',
      },
      {
        url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
        caption: 'Không gian tiệc tối lãng mạn',
      },
    ],
    gap: 16,
    borderRadius: 16,
    rowHeight: 210,
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    {
      key: 'heading',
      label: 'Tiêu đề bộ sưu tập',
      type: 'text',
      placeholder: 'Bộ sưu tập nổi bật',
    },
    {
      key: 'subheading',
      label: 'Mô tả ngắn',
      type: 'textarea',
      placeholder: 'Giới thiệu ngắn về hình ảnh...',
    },
    {
      key: 'images',
      label: 'Danh sách Thẻ ảnh Mosaik',
      type: 'imageList',
    },
    {
      key: 'gap',
      label: 'Khoảng cách giữa các ảnh (Gap)',
      type: 'slider',
      min: 0,
      max: 40,
      step: 2,
      unit: 'px',
    },
    {
      key: 'borderRadius',
      label: 'Độ bo góc ảnh (Border Radius)',
      type: 'slider',
      min: 0,
      max: 36,
      step: 2,
      unit: 'px',
    },
    {
      key: 'rowHeight',
      label: 'Chiều cao mỗi hàng',
      type: 'slider',
      min: 140,
      max: 300,
      step: 10,
      unit: 'px',
    },
    {
      key: 'backgroundColor',
      label: 'Màu nền khu vực',
      type: 'color',
    },
    {
      key: 'textColor',
      label: 'Màu chữ',
      type: 'color',
    },
  
    { key: 'sectionId', label: 'ID điều hướng (Anchor)', type: 'anchor' },
  ],
};
