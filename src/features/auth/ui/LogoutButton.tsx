"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/shared/ui-kit";
import { useSession } from "@/entities/user";

interface LogoutButtonProps {
  // Вариант кнопки для разных мест размещения.
  variant?: "ghost" | "outline" | "primary";
  // Колбэк после выхода (напр. закрыть мобильное меню).
  onAfter?: () => void;
}

// Кнопка выхода из аккаунта.
export function LogoutButton({
  variant = "outline",
  onAfter,
}: LogoutButtonProps) {
  const router = useRouter();
  const logout = useSession((s) => s.logout);

  function handleClick() {
    logout();
    onAfter?.();
    router.push("/");
  }

  return (
    <Button variant={variant} size="sm" onClick={handleClick}>
      Выйти
    </Button>
  );
}
