import axiosClient from './axiosClient.js';

function encodePageSlug(slug = '/') {
  if (!slug || slug === '/') return 'home';
  return encodeURIComponent(slug.replace(/^\/+/, ''));
}

export const builderApi = {
  // Quản lý danh sách Website của doanh nghiệp
  listWebsites: (businessId = 'biz-default') =>
    axiosClient.get(`/websites?businessId=${encodeURIComponent(businessId)}`),
  getWebsite: (websiteId = 'web-default') => axiosClient.get(`/websites/${websiteId}`),
  createWebsite: (payload) => axiosClient.post('/websites', payload),
  duplicateWebsite: (websiteId) => axiosClient.post(`/websites/${websiteId}/duplicate`),
  patchWebsite: (websiteId, payload) => axiosClient.patch(`/websites/${websiteId}`, payload),
  updateWebsite: (websiteId = 'web-default', payload) => axiosClient.put(`/websites/${websiteId}`, payload),
  deleteWebsite: (websiteId) => axiosClient.delete(`/websites/${websiteId}`),

  // Quản lý Trang (Pages AST) của từng Website
  listPages: (websiteId = 'web-default') => axiosClient.get(`/pages/${websiteId}`),
  getPageBySlug: (websiteId = 'web-default', slug = '/') =>
    axiosClient.get(`/pages/${websiteId}/${encodePageSlug(slug)}`),
  savePageBySlug: (websiteId = 'web-default', slug = '/', payload) =>
    axiosClient.put(`/pages/${websiteId}/${encodePageSlug(slug)}`, payload),
  deletePageBySlug: (websiteId = 'web-default', slug) =>
    axiosClient.delete(`/pages/${websiteId}/${encodePageSlug(slug)}`),

  // Xuất bản & Truy xuất Website công khai
  publishWebsite: (websiteId = 'web-default', payload = {}) =>
    axiosClient.post(`/websites/${websiteId}/publish`, payload),

  getPublicSite: (subdomain, slug = '/', options = { preview: false }) => {
    const encodedSub = encodeURIComponent(subdomain);
    const encodedSlug = encodePageSlug(slug);
    const query = options?.preview ? '?preview=1' : '';
    return axiosClient.get(`/public/site/${encodedSub}/${encodedSlug}${query}`);
  },
};
