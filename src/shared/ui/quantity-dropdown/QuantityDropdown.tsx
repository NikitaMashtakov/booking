import { useEffect, useRef, useState } from "react";
import styles from "./QuantityDropdown.module.css";

type Props = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string; // e.g. "Guests"
  singularSuffix?: string; // e.g. "guest"
  pluralSuffix?: string; // e.g. "guests"
  disabled?: boolean;
};

export function QuantityDropdown({
  value,
  onChange,
  min = 1,
  max = 20,
  label = "Guests",
  singularSuffix = "guest",
  pluralSuffix = "guests",
  disabled,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const displayText =
    value === 1 ? `${value} ${singularSuffix}` : `${value} ${pluralSuffix}`;

  const decrease = () => onChange(Math.max(min, value - 1));
  const increase = () => onChange(Math.min(max, value + 1));

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <label className={styles.field}>
        <span className={styles.caption}>{label}</span>
        <input
          className={styles.input}
          readOnly
          value={displayText}
          onClick={() => !disabled && setIsOpen((o) => !o)}
          placeholder={label}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        />
      </label>

      {isOpen && !disabled && (
        <div
          className={styles.popover}
          role="dialog"
          aria-label={`${label} selector`}
        >
          <div className={styles.row}>
            <button
              type="button"
              className={styles.btn}
              onClick={decrease}
              disabled={value <= min}
              aria-label={`Decrease ${label}`}
            >
              –
            </button>
            <span
              className={styles.value}
              aria-live="polite"
              aria-atomic="true"
            >
              {value}
            </span>
            <button
              type="button"
              className={styles.btn}
              onClick={increase}
              disabled={value >= max}
              aria-label={`Increase ${label}`}
            >
              +
            </button>
          </div>
          <div className={styles.hint}>
            {min}–{max} {pluralSuffix}
          </div>
        </div>
      )}
    </div>
  );
}
