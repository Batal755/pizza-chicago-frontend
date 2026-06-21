"use client";

import { AdminMenu } from "@/features/admin-menu";
import { AdminLayout } from "./AdminLayout";

// Страница «Меню» админки.
export function AdminMenuView() {
  return (
    <AdminLayout>
      <AdminMenu />
    </AdminLayout>
  );
}
