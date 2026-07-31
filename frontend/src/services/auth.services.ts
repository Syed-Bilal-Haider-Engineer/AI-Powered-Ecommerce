import { api, setAccessToken } from '../shared/lib/api/client';
import { AuthResponse } from '../@types/auth';

const persistTokenFromResponse = (data: AuthResponse) => {
  setAccessToken(data.accessToken || data.token || null);
  return data;
};

export const authService = {
  signup: (data: any) =>
    api
      .post<AuthResponse>('/auth/register', data)
      .then((res) => persistTokenFromResponse(res.data)),

  login: (data: any) =>
    api
      .post<AuthResponse>('/auth/login', data)
      .then((res) => persistTokenFromResponse(res.data)),

  logout: () =>
    api.post('/auth/logout').then((res) => {
      setAccessToken(null);
      return res.data;
    }),

  currentUser: () => api.get<AuthResponse>('/users/me').then((res) => res.data),
};
