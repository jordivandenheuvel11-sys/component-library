"use client";
import { useState } from "react";
import { Button } from "../button/button";
import { usePresence } from "../../lib/use-presence";
import styles from "./popover.module.css";

export function Popover({ label, children }: { label: string; children: string }) {
  const [open, setOpen] = useState(false);
  const { present, leaving } = usePresence(open);
  return (
    <div className={styles.wrap}>
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen((value) => !value)}>{label}</Button>
      {present ? <div className={styles.pop} data-leaving={leaving || undefined} role="dialog">{children}</div> : null}
    </div>
  );
}
