import type { HTMLAttributes, ReactNode } from "react";

type BadgeTone = "gold" | "red" | "green" | "muted";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: BadgeTone;
}

// Небольшой бейдж/чип для статусов и акцентов.
export function Badge({
  children,
  tone = "gold",
  className = "",
  ...rest
}: BadgeProps) {
  return (
    <span className={`pc-badge pc-badge--${tone} ${className}`.trim()} {...rest}>
      {children}
    </span>
  );
}
