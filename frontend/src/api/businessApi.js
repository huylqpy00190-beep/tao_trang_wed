import axiosClient from './axiosClient.js';

export const businessApi = {
  list: () => axiosClient.get('/business'),
  getById: (id = 'biz-default') => axiosClient.get(`/business/${id}`),
  create: (payload) => axiosClient.post('/business', payload),
  update: (id = 'biz-default', payload) => axiosClient.put(`/business/${id}`, payload),
};
