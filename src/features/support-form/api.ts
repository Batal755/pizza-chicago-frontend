import { apiFetch } from "@/shared/api";

// Тело обращения в поддержку.
export interface SupportPayload {
  name: string;
  contact: string;
  message: string;
}

// Отправить обращение в поддержку.
export function sendSupport(payload: SupportPayload): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>("/support", {
    method: "POST",
    body: payload,
    auth: false,
  });
}
