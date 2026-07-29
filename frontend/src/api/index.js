import api from './axios';

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  addAddress: (data) => api.post('/auth/address', data),
  toggleWishlist: (productId) => api.put(`/auth/wishlist/${productId}`),
};

export const productApi = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getCategories: () => api.get('/products/categories/list'),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  remove: (id) => api.delete(`/products/${id}`),
  review: (id, data) => api.post(`/products/${id}/reviews`, data),
  adminAll: () => api.get('/products/admin/all'),
};

export const orderApi = {
  create: (data) => api.post('/orders', data),
  myOrders: () => api.get('/orders/my'),
  getById: (id) => api.get(`/orders/${id}`),
  adminAll: () => api.get('/orders/admin/all'),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  stats: () => api.get('/orders/admin/stats'),
};
