// Тонкая обёртка над fetch для общения с REST-бэкендом.
// - подставляет базовый URL из конфига;
// - добавляет заголовок Authorization: Bearer <token> из localStorage;
// - разбирает JSON и при ошибке бросает Error с сообщением от бэка.

import { API_URL } from "@/shared/config";

// Ключ, под которым храним access-токен в localStorage.
export const TOKEN_STORAGE_KEY = "pc_access_token";

// Безопасно читает токен (на сервере localStorage недоступен).
function readToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  // Тело запроса — произвольный объект, будет сериализован в JSON.
  body?: unknown;
  // Принудительно отключить подстановку токена (по умолчанию подставляется).
  auth?: boolean;
}

export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, auth = true, headers, ...rest } = options;

  const finalHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string> | undefined),
  };

  if (auth) {
    const token = readToken();
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...rest,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    // Сетевая ошибка (сервер недоступен, нет интернета и т.п.).
    throw new Error("Не удалось связаться с сервером. Попробуйте позже.");
  }

  // Пытаемся разобрать тело как JSON (может быть пустым).
  const text = await response.text();
  const data = text ? safeParse(text) : null;

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && "message" in data
        ? String((data as { message: unknown }).message)
        : null) ?? "Произошла ошибка. Попробуйте ещё раз.";
    throw new Error(message);
  }

  return data as T;
}

function safeParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
