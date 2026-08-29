import axios, { isAxiosError } from 'axios';

const TOKEN_STORAGE_KEY = 'webshop_access_token';
const DEFAULT_DEV_API_URL = 'http://localhost:5000/api';

export const getApiBaseUrl = () => {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (configured) {
    return configured.replace(/\/$/, '');
  }

  if (process.env.NODE_ENV === 'development') {
    return DEFAULT_DEV_API_URL;
  }

  return '';
};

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

export const isUnauthorizedError = (error: unknown) =>
  isAxiosError(error) && error.response?.status === 401;

export const isNetworkError = (error: unknown) =>
  isAxiosError(error) && !error.response;

export const getErrorMessage = (error: unknown, fallback = 'Something went wrong') => {
  if (isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string } | undefined)?.message ||
      error.message ||
      fallback
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

const apiBaseUrl = getApiBaseUrl();

export const api = axios.create({
  baseURL: apiBaseUrl || DEFAULT_DEV_API_URL,
  withCredentials: true,
  timeout: 15000,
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
