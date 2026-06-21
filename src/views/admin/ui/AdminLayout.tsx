"use client";

import type { ReactNode } from "react";
import { AdminNav } from "@/widgets/admin-nav";
import { useAdminGuard } from "../model/useAdminGuard";

interface AdminLayoutProps {
  children: ReactNode;
}

// Каркас админки: проверка роли ADMIN + боковая навигация.
// Пока проверка не завершена — показываем заглушку (без мигания контентом).
export function AdminLayout({ children }: AdminLayoutProps) {
  const { ready } = useAdminGuard();

  if (!ready) {
    return (
      <div className="pc-admin-loading">
        <p className="pc-menu__state">Загрузка…</p>
      </div>
    );
  }

  return (
    <div className="pc-admin">
      <AdminNav />
      <main className="pc-admin__content">{children}</main>
    </div>
  );
}
