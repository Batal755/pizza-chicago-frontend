"use client";

import { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  // Подпись над полем.
  label?: string;
  // Текст ошибки под полем.
  error?: string;
}

// Текстовое поле ввода с подписью и сообщением об ошибке.
export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, className = "", id, ...rest }, ref) {
    const autoId = useId();
    const inputId = id ?? autoId;

    return (
      <div className="pc-field">
        {label && (
          <label className="pc-field__label" htmlFor={inputId}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`pc-input ${error ? "pc-input--error" : ""} ${className}`.trim()}
          {...rest}
        />
        {error && <span className="pc-field__error">{error}</span>}
      </div>
    );
  },
);
