"use client";
import { useState } from "react";
import styles from "./tooltip.module.css";

export function Tooltip({ label, children }: { label: string; children: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className={styles.wrap} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      <button type="button" className={styles.trigger}>{children}</button>
      {open ? <span className={styles.tip} role="tooltip">{label}</span> : null}
    </span>
  );
}
