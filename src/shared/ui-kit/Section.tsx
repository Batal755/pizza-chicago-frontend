import type { HTMLAttributes, ReactNode } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  // Идентификатор для якорной навигации (напр. "menu").
  anchorId?: string;
}

// Секция страницы с вертикальными отступами.
export function Section({
  children,
  anchorId,
  className = "",
  ...rest
}: SectionProps) {
  return (
    <section
      id={anchorId}
      className={`pc-section ${className}`.trim()}
      {...rest}
    >
      {children}
    </section>
  );
}
