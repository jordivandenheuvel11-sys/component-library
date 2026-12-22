"use client";
import { useState } from "react";
import styles from "./accordion.module.css";

export function Accordion({ items }: { items: Array<{ title: string; body: string }> }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.title} className={styles.item}>
            <button type="button" className={styles.trigger} aria-expanded={expanded} onClick={() => setOpen(expanded ? -1 : index)}>
              {item.title}
              <span aria-hidden="true">{expanded ? "−" : "+"}</span>
            </button>
            <div className={styles.panel} data-open={expanded}>
              <p>{item.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
