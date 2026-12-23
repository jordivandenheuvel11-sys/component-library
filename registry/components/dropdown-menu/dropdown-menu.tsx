"use client";
import { useState } from "react";
import { Button } from "../button/button";
import { usePresence } from "../../lib/use-presence";
import styles from "./dropdown-menu.module.css";

export function DropdownMenu({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string | null>(null);
  const { present, leaving } = usePresence(open);
  return (
    <div className={styles.wrap}>
      <Button variant="secondary" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>{chosen ?? label}</Button>
      {present ? (
        <div className={styles.menu} data-leaving={leaving || undefined} role="menu">
          {items.map((item) => (
            <button key={item} type="button" role="menuitem" className={styles.item} onClick={() => { setChosen(item); setOpen(false); }}>{item}</button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
