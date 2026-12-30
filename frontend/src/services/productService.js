import api, { unwrap } from './api';
export const productService = {
  list: async (params = {}) => unwrap(await api.get('/products', { params })),
  getById: async (id) => unwrap(await api.get(`/products/${id}`)),
  create: async (formData) => unwrap(await api.post('/products', formData)),
  update: async (id, formData) => unwrap(await api.put(`/products/${id}`, formData)),
  delete: async (id) => unwrap(await api.delete(`/products/${id}`)),
  markSold: async (id) => unwrap(await api.patch(`/products/${id}/sold`)),
  mine: async (params = {}) => unwrap(await api.get('/products/my-listings', { params })),
  contactSeller: async (id) => unwrap(await api.get(`/products/${id}/contact`)),
};
