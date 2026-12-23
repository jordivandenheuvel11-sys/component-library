"use client";
import { useState } from "react";
import { Button } from "../button/button";
import { usePresence } from "../../lib/use-presence";
import styles from "./split-button.module.css";

export function SplitButton({
  label, options, onSelect,
}: {
  label: string;
  options: string[];
  onSelect?: (option: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const { present, leaving } = usePresence(open);
  return (
    <div className={styles.wrap}>
      <Button className={styles.main}>{label}</Button>
      <Button variant="primary" iconOnly aria-label="Meer acties" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <span className={styles.caret} data-open={open || undefined} aria-hidden="true">▾</span>
      </Button>
      {present ? (
        <div className={styles.menu} data-leaving={leaving || undefined} role="menu">
          {options.map((option) => (
            <button key={option} type="button" role="menuitem" className={styles.item} onClick={() => { onSelect?.(option); setOpen(false); }}>
              {option}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
