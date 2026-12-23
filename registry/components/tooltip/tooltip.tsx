"use client";
import { useState } from "react";
import { usePresence } from "../../lib/use-presence";
import styles from "./tooltip.module.css";

export function Tooltip({ label, children }: { label: string; children: string }) {
  const [open, setOpen] = useState(false);
  const { present, leaving } = usePresence(open);
  return (
    <span className={styles.wrap} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      <button type="button" className={styles.trigger}>{children}</button>
      {present ? <span className={styles.tip} data-leaving={leaving || undefined} role="tooltip">{label}</span> : null}
    </span>
  );
}
