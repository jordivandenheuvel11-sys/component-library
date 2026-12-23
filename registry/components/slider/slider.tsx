"use client";
import { useState } from "react";
import styles from "./slider.module.css";

export function Slider({ label, min = 0, max = 100, defaultValue = 40 }: { label: string; min?: number; max?: number; defaultValue?: number }) {
  const [value, setValue] = useState(defaultValue);
  return (
    <label className={styles.field}>
      <span className={styles.meta}><span>{label}</span><span key={value}>{value}</span></span>
      <input className={styles.range} type="range" min={min} max={max} value={value} onChange={(event) => setValue(Number(event.target.value))} />
    </label>
  );
}
