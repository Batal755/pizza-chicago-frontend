"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/entities/user";

// Результат проверки доступа в админку.
export interface AdminGuardState {
  // true — проверка завершена и пользователь имеет роль ADMIN.
  // Пока false — нужно показывать загрузку и не рендерить контент.
  ready: boolean;
}

// Проверяет, является ли роль администраторской.
// Регистронезависимо: бэкенд может вернуть 'ADMIN' или 'admin'.
function isAdminRole(role: string | undefined | null): boolean {
  return typeof role === "string" && role.toUpperCase() === "ADMIN";
}

// Хук-гард для админских страниц.
// - до гидратации сессии ничего не делаем (ready=false), чтобы не «мигать»;
// - нет токена -> редирект на /login;
// - есть токен, но роль не ADMIN -> редирект на /;
// - токен + роль ADMIN -> ready=true.
export function useAdminGuard(): AdminGuardState {
  const router = useRouter();
  const token = useSession((s) => s.token);
  const user = useSession((s) => s.user);
  const hydrated = useSession((s) => s.hydrated);

  useEffect(() => {
    if (!hydrated) return;
    if (!token) {
      router.replace("/login");
      return;
    }
    if (!isAdminRole(user?.role)) {
      router.replace("/");
    }
  }, [hydrated, token, user, router]);

  const ready = hydrated && Boolean(token) && isAdminRole(user?.role);

  return { ready };
}
