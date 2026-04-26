import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/profile'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
};

// Flights API
export const flightAPI = {
  getLive: () => api.get('/flights/live'),
  getById: (icao24) => api.get(`/flights/${icao24}`),
  search: (query) => api.get(`/flights/search?query=${query}`),
  getRegion: (bounds) => api.get('/flights/region', { params: bounds }),
};

// Favorites API
export const favoriteAPI = {
  getAll: () => api.get('/favorites'),
  add: (icao24) => api.post(`/favorites/${icao24}`),
  remove: (id) => api.delete(`/favorites/${id}`),
};

// Alerts API
export const alertAPI = {
  getAll: () => api.get('/alerts'),
  create: (data) => api.post('/alerts', data),
  remove: (id) => api.delete(`/alerts/${id}`),
  getNotifications: () => api.get('/alerts/notifications'),
  markRead: () => api.put('/alerts/notifications/read'),
};

// Airports API
export const airportAPI = {
  getAll: (search) => api.get('/airports', { params: search ? { search } : {} }),
  getByCode: (code) => api.get(`/airports/${code}`),
};

// Admin API
export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  toggleBlock: (id) => api.put(`/admin/users/${id}/toggle-block`),
  getStats: () => api.get('/admin/stats'),
  getLogs: () => api.get('/admin/logs'),
};

export default api;
