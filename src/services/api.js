import axios from 'axios';

// This dynamically switches between your live Render backend URL and your local testing URL
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', 
  // Note: Use process.env.REACT_APP_API_URL instead of import.meta.env if not using Vite
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;