export type UserRole = 'admin' | 'user' | 'ADMIN' | 'USER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  user: User | null;
  accessToken?: string;
  token?: string;
}
