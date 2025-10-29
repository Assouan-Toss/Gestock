import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const productService = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (product) => api.post('/products', product),
  update: (id, product) => api.put(`/products/${id}`, product),
  delete: (id) => api.delete(`/products/${id}`),
};

export const categoryService = {
  getAll: () => api.get('/categories'),
  create: (category) => api.post('/categories', category),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const transactionService = {
  getAll: () => api.get('/transactions'),
  create: (transaction) => api.post('/transactions', transaction),
};