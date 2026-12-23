"use client";
import { useState } from "react";
import styles from "./money-input.module.css";

export function MoneyInput({ label = "Bedrag" }: { label?: string }) {
  const [value, setValue] = useState("128,00");
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <span className={styles.control}>
        <span aria-hidden="true">€</span>
        <input inputMode="decimal" value={value} onChange={(event) => setValue(event.target.value)} />
      </span>
    </label>
  );
}
