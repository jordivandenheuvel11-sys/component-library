"use client";
import { useId, useState } from "react";
import styles from "./checkbox.module.css";

export function Checkbox({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const id = useId();
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className={styles.row} htmlFor={id}>
      <input id={id} className={styles.input} type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} />
      <span className={styles.box} aria-hidden="true" />
      <span>{label}</span>
    </label>
  );
}
