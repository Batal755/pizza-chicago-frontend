// Роль пользователя.
export type UserRole = "customer" | "admin" | string;

// Пользователь системы.
export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  email?: string;
}

// Пара токенов авторизации.
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Ответ эндпоинтов авторизации.
export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}
