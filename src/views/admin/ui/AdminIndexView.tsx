"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminGuard } from "../model/useAdminGuard";

// Индексная страница /admin: при наличии доступа перенаправляет на «Заказы».
// Сам гард параллельно отсечёт пользователей без роли ADMIN.
export function AdminIndexView() {
  const router = useRouter();
  const { ready } = useAdminGuard();

  useEffect(() => {
    if (ready) router.replace("/admin/orders");
  }, [ready, router]);

  return (
    <div className="pc-admin-loading">
      <p className="pc-menu__state">Загрузка…</p>
    </div>
  );
}
