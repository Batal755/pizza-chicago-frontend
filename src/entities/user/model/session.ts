"use client";

import { create } from "zustand";
import { TOKEN_STORAGE_KEY } from "@/shared/api";
import type { User } from "./types";

// Ключ для хранения пользователя в localStorage.
const USER_STORAGE_KEY = "pc_user";

interface SessionState {
  token: string | null;
  user: User | null;
  // Признак того, что гидратация из localStorage завершена.
  // Нужен, чтобы не «мигать» интерфейсом до загрузки сессии.
  hydrated: boolean;
  // Войти: сохранить токен и пользователя (в т.ч. в localStorage).
  login: (token: string, user: User) => void;
  // Выйти: очистить сессию и localStorage.
  logout: () => void;
  // Подтянуть сессию из localStorage при старте приложения.
  hydrate: () => void;
}

export const useSession = create<SessionState>((set) => ({
  // Начальное состояние НЕ читает localStorage — это безопасно для SSR.
  token: null,
  user: null,
  hydrated: false,

  login: (token, user) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    }
    set({ token, user });
  },

  logout: () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.localStorage.removeItem(USER_STORAGE_KEY);
    }
    set({ token: null, user: null });
  },

  hydrate: () => {
    if (typeof window === "undefined") {
      set({ hydrated: true });
      return;
    }
    const token = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    const rawUser = window.localStorage.getItem(USER_STORAGE_KEY);
    let user: User | null = null;
    if (rawUser) {
      try {
        user = JSON.parse(rawUser) as User;
      } catch {
        user = null;
      }
    }
    set({ token: token ?? null, user, hydrated: true });
  },
}));
