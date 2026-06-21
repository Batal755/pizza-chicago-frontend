"use client";

import { forwardRef, useId } from "react";
import type { SelectHTMLAttributes } from "react";

// Вариант выбора для выпадающего списка.
export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  // Подпись над полем.
  label?: string;
  // Текст ошибки под полем.
  error?: string;
  // Список вариантов (можно вместо children).
  options?: SelectOption[];
  // Плейсхолдер-вариант (отключённая первая строка).
  placeholder?: string;
}

// Выпадающий список в стилистике проекта (тёмная тема).
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { label, error, options, placeholder, className = "", id, children, ...rest },
    ref,
  ) {
    const autoId = useId();
    const selectId = id ?? autoId;

    return (
      <div className="pc-field">
        {label && (
          <label className="pc-field__label" htmlFor={selectId}>
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={`pc-input pc-select ${error ? "pc-input--error" : ""} ${className}`.trim()}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        {error && <span className="pc-field__error">{error}</span>}
      </div>
    );
  },
);
