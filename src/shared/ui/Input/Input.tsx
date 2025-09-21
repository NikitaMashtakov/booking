// src/shared/ui/Input/Input.tsx
import React from "react";
import styles from "./Input.module.css";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  description?: string;
  errorText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  inputClassName?: string;
};

export function Input({
  id,
  label,
  description,
  errorText,
  leftIcon,
  rightIcon,
  className,
  inputClassName,
  disabled,
  readOnly,
  required,
  ...rest
}: InputProps) {
  const inputId = id || React.useId();
  const hasError = Boolean(errorText);

  return (
    <label className={className} htmlFor={inputId}>
      {label && (
        <div className={styles.topRow}>
          <span className={styles.label}>{label}</span>
          {required && <span className={styles.requiredMark}>*</span>}
        </div>
      )}

      <div className={styles.field}>
        {leftIcon && <div className={styles.iconLeft}>{leftIcon}</div>}

        <input
          id={inputId}
          className={styles.input}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={
            description || errorText ? `${inputId}-desc` : undefined
          }
          {...rest}
        />

        {rightIcon && <div className={styles.iconRight}>{rightIcon}</div>}
      </div>

      {(description || errorText) && (
        <div id={`${inputId}-desc`} className={styles.helpTextError}>
          {hasError ? errorText : description}
        </div>
      )}
    </label>
  );
}
