"use client";
import { useState } from "react";
import styles from "./switch.module.css";

export function Switch({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button type="button" role="switch" aria-checked={on} className={styles.row} onClick={() => setOn((value) => !value)}>
      <span className={styles.track}><span className={styles.thumb} /></span>
      <span>{label}</span>
    </button>
  );
}
