import axios from 'axios';

const baseURL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) ||
  'http://localhost:8000';

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Prepared for secure HttpOnly cookie session auth
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // If bearer token is used instead of cookies:
    const token = localStorage.getItem('ai_pm_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor with normalized error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const detail=error.response?.data?.detail || error.response?.data?.message;
    const message=typeof detail==='string'?detail:Array.isArray(detail)?detail.map(d=>d.msg || 'Validation error').join('; '):'An unexpected error occurred. Please try again.';
    const normalizedError = {
      status: error.response?.status || 500,
      message,
      original: error,
    };

    if (normalizedError.status === 401) {
      console.warn('[API Client] Unauthorized request. Redirecting to login.');
      // Handle redirect if needed
    }

    return Promise.reject(normalizedError);
  }
);

export default apiClient;
