"use client";

import { AdminTickets } from "@/features/admin-tickets";
import { AdminLayout } from "./AdminLayout";

// Страница «Обращения» админки.
export function AdminTicketsView() {
  return (
    <AdminLayout>
      <AdminTickets />
    </AdminLayout>
  );
}
