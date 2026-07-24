import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000
});

// Add token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors globally
api.interceptors.response.use(
  response => response,
  error => {
    // If token expired, redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }

    // Log errors in development
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile')
};

// Master API
export const masterAPI = {
  getDepartments: () => api.get('/master/departments'),
  createDepartment: (data) => api.post('/master/departments', data),
  updateDepartment: (id, data) => api.put(`/master/departments/${id}`, data),
  deleteDepartment: (id) => api.delete(`/master/departments/${id}`),

  getCategories: (params) => api.get('/master/categories', { params }),
  createCategory: (data) => api.post('/master/categories', data),
  updateCategory: (id, data) => api.put(`/master/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/master/categories/${id}`),

  getSubCategories: (params) => api.get('/master/subcategories', { params }),
  createSubCategory: (data) => api.post('/master/subcategories', data),
  updateSubCategory: (id, data) => api.put(`/master/subcategories/${id}`, data),
  deleteSubCategory: (id) => api.delete(`/master/subcategories/${id}`),

  getUsers: (params) => api.get('/master/users', { params }),
  createUser: (data) => api.post('/master/users', data),
  updateUser: (id, data) => api.put(`/master/users/${id}`, data),
  deleteUser: (id) => api.delete(`/master/users/${id}`)
};

// Ticket API
export const ticketAPI = {
  createTicket: (data) => api.post('/tickets', data),
  getTickets: (params) => api.get('/tickets', { params }),
  getTicketById: (id) => api.get(`/tickets/${id}`),
  updateStatus: (id, data) => api.put(`/tickets/${id}/status`, data),
  updateResolution: (id, data) => api.put(`/tickets/${id}/resolution`, data),
  addComment: (id, data) => api.post(`/tickets/${id}/comments`, data),
  reopenTicket: (id) => api.put(`/tickets/${id}/reopen`, {})
};

export default api;
