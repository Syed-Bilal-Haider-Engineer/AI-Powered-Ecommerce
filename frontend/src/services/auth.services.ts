import { api } from "../shared/lib/api/client";
import { AuthResponse } from "../@types/auth";

export const authService = {
  signup: (data: any) =>
    api.post<AuthResponse>("/auth/register", data).then((res) => res.data),

  login: (data: any) =>
    api.post<AuthResponse>("/auth/login", data).then((res) => res.data),

  logout: () =>
    api.post("/auth/logout").then((res) => res.data),

  currentUser: () =>
    api.get<AuthResponse>("/user/current-user").then((res) => res.data),
};