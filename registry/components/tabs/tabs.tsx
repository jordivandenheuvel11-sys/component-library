"use client";
import { useState } from "react";
import styles from "./tabs.module.css";

export function Tabs({ items }: { items: Array<{ id: string; label: string; content: string }> }) {
  const [active, setActive] = useState(items[0]?.id);
  const current = items.find((item) => item.id === active) ?? items[0];
  return (
    <div className={styles.tabs}>
      <div className={styles.list} role="tablist">
        {items.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={item.id === current.id} className={styles.tab} onClick={() => setActive(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div key={current.id} className={styles.panel} role="tabpanel">{current.content}</div>
    </div>
  );
}
