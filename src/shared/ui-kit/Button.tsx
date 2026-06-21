"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "gold" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  // Растянуть кнопку на всю ширину контейнера.
  fullWidth?: boolean;
}

// Переиспользуемая кнопка в стилистике проекта.
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      className = "",
      children,
      ...rest
    },
    ref,
  ) {
    const classes = [
      "pc-btn",
      `pc-btn--${variant}`,
      `pc-btn--${size}`,
      fullWidth ? "pc-btn--block" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button ref={ref} className={classes} {...rest}>
        {children}
      </button>
    );
  },
);
