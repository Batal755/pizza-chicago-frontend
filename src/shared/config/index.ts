// Глобальная конфигурация приложения.
// Значения берутся из переменных окружения с безопасными дефолтами.

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

// Номер WhatsApp для связи (в международном формате без +).
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP ?? "79285660909";

// Ссылка для перехода в WhatsApp.
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;

// Контактный телефон для отображения и звонков.
export const PHONE_DISPLAY = "+7 928 566-09-09";
export const PHONE_TEL = "+79285660909";

// Время работы пиццерии.
export const WORK_HOURS = "11:30–06:00";
