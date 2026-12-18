export const VideoEmbedConfig = {
  type: 'VideoEmbed',
  category: 'media',
  label: 'Khối Video Nhúng (YouTube / MP4)',
  isContainer: false,
  defaultProps: {
    sectionId: 'gallery',
    heading: 'Hành Trình Bếp Lửa & Không Gian Đón Tiếp Tại {{business.name}}',
    videoUrl: 'https://www.youtube.com/embed/xPPLbEFbCAo',
    borderRadius: 16,
    aspectRatio: '16/9',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
  },
  inspectorSchema: [
    {
      key: 'heading',
      label: 'Tiêu đề Video',
      type: 'text',
      placeholder: 'Video giới thiệu {{business.name}}',
    },
    {
      key: 'videoUrl',
      label: 'Đường dẫn Video (YouTube Embed / MP4)',
      type: 'text',
      placeholder: 'https://www.youtube.com/embed/...',
    },
    {
      key: 'aspectRatio',
      label: 'Tỷ lệ khung hình',
      type: 'select',
      options: [
        { label: 'Màn ảnh rộng (16:9)', value: '16/9' },
        { label: 'Tiêu chuẩn (4:3)', value: '4/3' },
        { label: 'Vuông (1:1)', value: '1/1' },
      ],
    },
    {
      key: 'borderRadius',
      label: 'Độ bo góc khung Video',
      type: 'slider',
      min: 0,
      max: 32,
      step: 2,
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
