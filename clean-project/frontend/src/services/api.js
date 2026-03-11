import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({ baseURL: API_BASE });

// Attach JWT token to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const productAPI = {
  getAll:      ()         => api.get('/api/products'),
  getById:     (id)       => api.get(`/api/products/${id}`),
  getCategory: (cat)      => api.get(`/api/products/category/${cat}`),
  search:      (keyword)  => api.get(`/api/products/search?keyword=${keyword}`),
};

export const userAPI = {
  register: (data) => api.post('/api/users/register', data),
  login:    (data) => api.post('/api/users/login', data),
};

export const orderAPI = {
  create:      (data)   => api.post('/api/orders', data),
  getByUser:   (userId) => api.get(`/api/orders/user/${userId}`),
  getById:     (id)     => api.get(`/api/orders/${id}`),
};

export const paymentAPI = {
  getByOrder: (orderId) => api.get(`/api/payments/order/${orderId}`),
};

export default api;
