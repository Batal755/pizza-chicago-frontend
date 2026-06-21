"use client";

import { AdminOrders } from "@/features/admin-orders";
import { AdminLayout } from "./AdminLayout";

// Страница «Заказы» админки.
export function AdminOrdersView() {
  return (
    <AdminLayout>
      <AdminOrders />
    </AdminLayout>
  );
}
