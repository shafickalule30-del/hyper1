import axios from 'axios';

const API = axios.create({
  baseURL: 'https://your-backend-on-render.com/api', // Replace with your actual Render URL
});

// Interceptor to automatically attach JWT token to headers if it exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;