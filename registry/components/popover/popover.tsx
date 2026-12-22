"use client";
import { useState } from "react";
import { Button } from "../button/button";
import styles from "./popover.module.css";

export function Popover({ label, children }: { label: string; children: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.wrap}>
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen((value) => !value)}>{label}</Button>
      {open ? <div className={styles.pop} role="dialog">{children}</div> : null}
    </div>
  );
}
