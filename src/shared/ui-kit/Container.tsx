import type { HTMLAttributes, ReactNode } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

// Центрирующий контейнер с максимальной шириной и боковыми отступами.
export function Container({
  children,
  className = "",
  ...rest
}: ContainerProps) {
  return (
    <div className={`pc-container ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
