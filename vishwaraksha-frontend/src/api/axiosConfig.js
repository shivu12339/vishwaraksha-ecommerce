import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT } from '../utils/constants';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,      // e.g., http://localhost:8082/api
  timeout: API_TIMEOUT || 10000, // fallback 10s
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,      // send cookies/session for CORS
});

// Request interceptor: attach JWT token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor: handle 401 and log errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      console.error(`API Error [${status}]:`, data);

      if (status === 401) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    } else if (error.request) {
      console.error('No response received from server:', error.request);
    } else {
      console.error('Axios setup error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
