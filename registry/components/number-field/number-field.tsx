"use client";
import { useState } from "react";
import { IconButton } from "../icon-button/icon-button";
import styles from "./number-field.module.css";

export function NumberField({ label, min = 0, max = 99, defaultValue = 1 }: { label: string; min?: number; max?: number; defaultValue?: number }) {
  const [value, setValue] = useState(defaultValue);
  const set = (next: number) => setValue(Math.min(max, Math.max(min, next)));
  return (
    <div className={styles.field}>
      <span className={styles.label} id="number-label">{label}</span>
      <div className={styles.row}>
        <IconButton label="Verlaag" onClick={() => set(value - 1)}>−</IconButton>
        <input className={styles.input} aria-labelledby="number-label" inputMode="numeric" value={value} onChange={(event) => set(Number(event.target.value) || min)} />
        <IconButton label="Verhoog" onClick={() => set(value + 1)}>+</IconButton>
      </div>
    </div>
  );
}
