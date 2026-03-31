import axios from 'axios';

const API = axios.create({ baseURL: '/' });  // Proxy handles /api

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const authAPI = {
  login: (data) => API.post('/api/auth/login', data),
  register: (data) => API.post('/api/auth/register', data)
};

export const eventsAPI = {
  getAll: () => API.get('/api/events'),
  create: (data) => API.post('/api/events', data),
  update: (id, data) => API.put(`/api/events/${id}`, data),
  delete: (id) => API.delete(`/api/events/${id}`)
};

export const bookingsAPI = {
  create: (data) => API.post('/api/bookings', data),
  confirmPayment: (id) => API.post(`/api/bookings/${id}/confirm-payment`),
  getMy: () => API.get('/api/bookings/my-bookings'),  // Added comma here
  cancel: (id) => API.put(`/api/bookings/${id}/cancel`)
};

export const usersAPI = {
  getProfile: () => API.get('/api/users/profile'),
  updateProfile: (data) => API.put('/api/users/profile', data)
};

export const volunteersAPI = {
  getAll: () => API.get('/api/volunteers'),
  create: (data) => API.post('/api/volunteers', data),
  assignEvent: (id, eventId) => API.put(`/api/volunteers/${id}/assign-event/${eventId}`)
};

export const emergenciesAPI = {
  create: (data) => API.post('/api/emergencies', data),
  getPending: () => API.get('/api/emergencies'),
  assign: (id, volunteerId) => API.put(`/api/emergencies/${id}/assign/${volunteerId}`),
  resolve: (id) => API.put(`/api/emergencies/${id}/resolve`)
};

export const accessibilityAPI = {
  create: (data) => API.post('/api/accessibility-requests', data),
  approve: (id) => API.put(`/api/accessibility-requests/${id}/approve`)
};