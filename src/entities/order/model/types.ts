// Позиция в заказе (как возвращает бэкенд в истории).
export interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

// Статусы заказа.
// Нижний регистр — исторические статусы из пользовательской части (history API).
// Верхний регистр — статусы из админского API (/admin/orders).
export type OrderStatus =
  // история (клиентская часть)
  | "new"
  | "accepted"
  | "cooking"
  | "delivering"
  | "completed"
  | "cancelled"
  // админский контракт
  | "NEW"
  | "CONFIRMED"
  | "COOKING"
  | "DELIVERING"
  | "DONE"
  | "CANCELLED";

// Статусы, которыми оперирует админка (фиксированный порядок жизненного цикла).
export const ADMIN_ORDER_STATUSES: OrderStatus[] = [
  "NEW",
  "CONFIRMED",
  "COOKING",
  "DELIVERING",
  "DONE",
  "CANCELLED",
];

// Заказ из истории пользователя.
export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus | string;
  total: number;
  items: OrderItem[];
}

// Заказ в админке: то же, что Order, плюс данные клиента и доставки.
export interface AdminOrder extends Order {
  customerName: string;
  phone: string;
  address: string;
}
