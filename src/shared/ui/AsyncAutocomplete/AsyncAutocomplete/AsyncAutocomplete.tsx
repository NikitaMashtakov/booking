// src/shared/ui/AsyncAutocomplete/AsyncAutocomplete.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./AsyncAutocomplete.module.css";

export type AutocompleteOption<TValue = unknown> = {
  label: string;
  value: TValue;
};

type AsyncAutocompleteProps<TValue> = {
  value: string;
  onValueChange: (next: string) => void;
  onOptionSelect: (option: AutocompleteOption<TValue>) => void;
  fetchOptions: (query: string) => Promise<AutocompleteOption<TValue>[]>;
  placeholder?: string;
  minChars?: number; // start searching from this length (default 2)
  debounceMs?: number; // debounce for fetch (default 250ms)
  disabled?: boolean;
  ariaLabel?: string;
  label?: string;
};

export function AsyncAutocomplete<TValue>({
  value,
  onValueChange,
  onOptionSelect,
  fetchOptions,
  placeholder = "Type to search...",
  minChars = 2,
  debounceMs = 1000,
  disabled,
  ariaLabel,
  label,
}: AsyncAutocompleteProps<TValue>) {
  const [options, setOptions] = useState<AutocompleteOption<TValue>[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<number | null>(null);

  // Close on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setHighlightIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Debounced fetch
  useEffect(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    if (value.trim().length < minChars) {
      setOptions([]);
      setIsOpen(false);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    debounceRef.current = window.setTimeout(async () => {
      // cancel previous in-flight
      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();
      try {
        const nextOptions = await fetchOptions(value);
        setOptions(nextOptions);
        setIsOpen(true);
        setHighlightIndex(nextOptions.length ? 0 : -1);
      } catch {
        // ignore errors for UX; you can surface a toast if needed
        setOptions([]);
        setIsOpen(false);
      } finally {
        setIsLoading(false);
      }
    }, debounceMs);
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, [value, debounceMs, minChars, fetchOptions]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || !options.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) => Math.min(prev + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightIndex >= 0 && highlightIndex < options.length) {
        onOptionSelect(options[highlightIndex]);
        setIsOpen(false);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setHighlightIndex(-1);
    }
  };

  const listId = useMemo(
    () => `ac-list-${Math.random().toString(36).slice(2)}`,
    []
  );

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <span className={styles.label}>{label}</span>
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onFocus={() => {
          if (options.length) setIsOpen(true);
        }}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-label={ariaLabel}
      />
      {isLoading && <div className={styles.spinner} aria-hidden />}

      {isOpen && options.length > 0 && (
        <ul className={styles.list} id={listId} role="listbox">
          {options.map((option, index) => (
            <li
              key={`${option.label}-${index}`}
              role="option"
              aria-selected={highlightIndex === index}
              className={
                index === highlightIndex
                  ? `${styles.item} ${styles.itemActive}`
                  : styles.item
              }
              onMouseEnter={() => setHighlightIndex(index)}
              onMouseDown={(e) => {
                // prevent input blur before click handler
                e.preventDefault();
                onOptionSelect(option);
                setIsOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {isOpen && !isLoading && options.length === 0 && (
        <div className={styles.noResults}>No results</div>
      )}
    </div>
  );
}
