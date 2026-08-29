import { api, isUnauthorizedError, setAccessToken } from '../shared/lib/api/client';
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

  currentUser: async (): Promise<AuthResponse> => {
    try {
      const res = await api.get<AuthResponse>('/users/me');
      return res.data;
    } catch (error) {
      if (isUnauthorizedError(error)) {
        setAccessToken(null);
        return { user: null as AuthResponse['user'] };
      }

      throw error;
    }
  },
};
