"use client";
import { Input } from "../input/input";
import styles from "./search-field.module.css";

export function SearchField({ placeholder = "Zoek in de bibliotheek", value, onChange }: {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label className={styles.search}>
      <span className={styles.icon} aria-hidden="true">⌕</span>
      <Input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        aria-label={placeholder}
      />
    </label>
  );
}
