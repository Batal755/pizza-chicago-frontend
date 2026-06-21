import { apiFetch } from "@/shared/api";
import type { AdminOrder, OrderStatus } from "@/entities/order";

// Получить список заказов для админки. Можно отфильтровать по статусу.
export function fetchAdminOrders(status?: string): Promise<AdminOrder[]> {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  return apiFetch<AdminOrder[]>(`/admin/orders${query}`);
}

// Изменить статус заказа.
export function updateOrderStatus(
  id: string,
  status: OrderStatus | string,
): Promise<AdminOrder> {
  return apiFetch<AdminOrder>(`/admin/orders/${id}/status`, {
    method: "PATCH",
    body: { status },
  });
}
