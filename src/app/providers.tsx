"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { useSession } from "@/entities/user";

// Клиентские провайдеры приложения.
// Здесь гидратируем стор сессии из localStorage при монтировании,
// чтобы избежать чтения localStorage во время серверного рендера.
export function Providers({ children }: { children: ReactNode }) {
  const hydrate = useSession((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return <>{children}</>;
}
