import axiosClient from './axiosClient.js';

export const MEDIA_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'restaurant', label: 'Nhà hàng' },
  { id: 'salon', label: 'Salon' },
  { id: 'business', label: 'Doanh nghiệp' },
  { id: 'general', label: 'Chung' },
];

export const FALLBACK_MEDIA_ITEMS = [
  {
    id: 'fallback-1',
    business_id: 'biz-default',
    title: 'Không gian Nhà hàng Bistro Ấm Cúng',
    category: 'restaurant',
    source_type: 'url',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'fallback-2',
    business_id: 'biz-default',
    title: 'Thăn Ngoại Bò Wagyu Nướng Than Hoa',
    category: 'restaurant',
    source_type: 'url',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'fallback-3',
    business_id: 'biz-default',
    title: 'Quầy Rượu Vang & Cocktail Thủ Công',
    category: 'restaurant',
    source_type: 'url',
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'fallback-4',
    business_id: 'biz-default',
    title: 'Không gian Salon & Spa Cao Cấp',
    category: 'salon',
    source_type: 'url',
    url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'fallback-5',
    business_id: 'biz-default',
    title: 'Liệu Trình Chăm Sóc & Thư Giãn Spa',
    category: 'salon',
    source_type: 'url',
    url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'fallback-6',
    business_id: 'biz-default',
    title: 'Văn Phòng Doanh Nghiệp Hiện Đại',
    category: 'business',
    source_type: 'url',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
  },
];

export function getCategoryLabel(categoryId) {
  const found = MEDIA_CATEGORIES.find((c) => c.id === categoryId);
  return found ? found.label : 'Chung';
}

export const mediaApi = {
  list: ({ businessId = 'biz-default', category = 'all' } = {}) => {
    const params = new URLSearchParams({ businessId });
    if (category && category !== 'all') {
      params.set('category', category);
    }
    return axiosClient.get(`/media?${params.toString()}`);
  },

  uploadFile: ({ file, title, category = 'general', businessId = 'biz-default' }) => {
    const formData = new FormData();
    formData.append('file', file);
    if (title) formData.append('title', title);
    formData.append('category', category);
    formData.append('businessId', businessId);
    return axiosClient.post('/media/upload', formData);
  },

  addByUrl: ({ url, title, category = 'general', businessId = 'biz-default' }) =>
    axiosClient.post('/media/url', { url, title, category, businessId }),

  remove: (id) => axiosClient.delete(`/media/${id}`),
};
