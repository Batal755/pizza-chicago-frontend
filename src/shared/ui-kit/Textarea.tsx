"use client";

import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

// Многострочное поле ввода с подписью и сообщением об ошибке.
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, error, className = "", id, ...rest }, ref) {
    const autoId = useId();
    const fieldId = id ?? autoId;

    return (
      <div className="pc-field">
        {label && (
          <label className="pc-field__label" htmlFor={fieldId}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          className={`pc-input pc-textarea ${error ? "pc-input--error" : ""} ${className}`.trim()}
          {...rest}
        />
        {error && <span className="pc-field__error">{error}</span>}
      </div>
    );
  },
);
