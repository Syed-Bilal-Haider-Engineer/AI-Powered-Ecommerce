import axios from 'axios';

const TOKEN_STORAGE_KEY = 'webshop_access_token';

export const getAccessToken = () => {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
};

export const setAccessToken = (token?: string | null) => {
  if (typeof window === 'undefined') return;

  if (token) {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
};

export const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    'https://firefleeb-webshop-production.up.railway.app/api',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      setAccessToken(null);
    }

    return Promise.reject(error);
  },
);
