import { apiFetch } from "@/shared/api";
import type { AuthResponse, User } from "@/entities/user";

// Данные для регистрации.
export interface RegisterPayload {
  name: string;
  phone: string;
  email?: string;
  password: string;
}

// Данные для входа.
export interface LoginPayload {
  phone: string;
  password: string;
}

// Регистрация нового пользователя.
export function register(payload: RegisterPayload): Promise<AuthResponse> {
  return apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: payload,
    auth: false,
  });
}

// Вход по телефону и паролю.
export function login(payload: LoginPayload): Promise<AuthResponse> {
  return apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: payload,
    auth: false,
  });
}

// Получить текущего пользователя по токену.
export function fetchMe(): Promise<User> {
  return apiFetch<User>("/auth/me", { method: "GET" });
}
