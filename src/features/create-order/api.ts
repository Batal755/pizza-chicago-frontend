import { apiFetch } from "@/shared/api";
import type { Order } from "@/entities/order";

// Позиция при оформлении заказа.
export interface CreateOrderItem {
  productId: string;
  quantity: number;
}

// Тело запроса на создание заказа.
export interface CreateOrderPayload {
  customerName: string;
  phone: string;
  address: string;
  comment?: string;
  items: CreateOrderItem[];
}

// Создать заказ. Токен подставляется автоматически, если пользователь вошёл;
// при его отсутствии заказ создаётся анонимно (это допустимо по контракту).
export function createOrder(payload: CreateOrderPayload): Promise<Order> {
  return apiFetch<Order>("/orders", {
    method: "POST",
    body: payload,
  });
}
