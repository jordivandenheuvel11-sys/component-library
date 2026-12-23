"use client";
import { useState } from "react";
import styles from "./choice-card.module.css";

export function ChoiceCard({ options }: { options: Array<{ title: string; body: string }> }) {
  const [selected, setSelected] = useState(options[0]?.title);
  return (
    <div className={styles.list} role="radiogroup" aria-label="Keuze">
      {options.map((option) => (
        <button key={option.title} type="button" role="radio" aria-checked={selected === option.title} className={styles.card} onClick={() => setSelected(option.title)}>
          <strong>{option.title}</strong>
          <span>{option.body}</span>
        </button>
      ))}
    </div>
  );
}
