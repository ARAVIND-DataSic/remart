import axios from 'axios';
import toast from 'react-hot-toast';

export const TOKEN_KEY = 'remart_access_token';
export const unwrap = (response) => response?.data?.data;
export const asList = (value) => {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.items)) return value.items;
  if (Array.isArray(value?.content)) return value.content;
  return [];
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const payload = error?.response?.data;
    const message = payload?.data?.message || payload?.message ||
      (status === 401 && 'Your session has expired. Please log in again.') ||
      (status === 403 && 'You do not have permission to perform this action.') ||
      (status === 404 && 'The requested resource was not found.') ||
      'Something went wrong. Please try again.';
    if (status === 401) {
      sessionStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new CustomEvent('remart:unauthorized'));
    }
    toast.error(message);
    return Promise.reject(error);
  },
);

export default api;
