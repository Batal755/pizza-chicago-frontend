import type { OrderStatus } from "../model/types";

// Человеческие названия статусов на русском.
const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Новый",
  accepted: "Принят",
  cooking: "Готовится",
  delivering: "В доставке",
  completed: "Доставлен",
  cancelled: "Отменён",
  // Админский контракт.
  NEW: "Новый",
  CONFIRMED: "Подтверждён",
  COOKING: "Готовится",
  DELIVERING: "В доставке",
  DONE: "Выполнен",
  CANCELLED: "Отменён",
};

// Тон бейджа для статуса (для подсветки).
const STATUS_TONES: Record<OrderStatus, "gold" | "green" | "red" | "muted"> = {
  new: "gold",
  accepted: "gold",
  cooking: "gold",
  delivering: "gold",
  completed: "green",
  cancelled: "red",
  // Админский контракт.
  NEW: "gold",
  CONFIRMED: "gold",
  COOKING: "gold",
  DELIVERING: "gold",
  DONE: "green",
  CANCELLED: "red",
};

export function getStatusLabel(status: string): string {
  return STATUS_LABELS[status as OrderStatus] ?? status;
}

export function getStatusTone(
  status: string,
): "gold" | "green" | "red" | "muted" {
  return STATUS_TONES[status as OrderStatus] ?? "muted";
}
