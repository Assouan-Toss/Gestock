import axios from 'axios';
import Produits from '../pages/Produits';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const productService = {
  getAll: () => api.get('/produits'),
  getById: (id) => api.get(`/produits/${id}`),
  create: (product) => api.post('/produits', produits),
  update: (id, product) => api.put(`/produits/${id}`, produits),
  delete: (id) => api.delete(`/produits/${id}`),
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