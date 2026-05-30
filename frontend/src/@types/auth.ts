export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "USER"
  };
  token?: string;
}