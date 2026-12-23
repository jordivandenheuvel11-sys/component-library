"use client";
import { useState } from "react";
import styles from "./rating.module.css";

export function Rating({ label = "Beoordeling" }: { label?: string }) {
  const [value, setValue] = useState(3);
  return (
    <div className={styles.row} role="radiogroup" aria-label={label}>
      {[1, 2, 3, 4, 5].map((score) => (
        <button key={score} type="button" role="radio" aria-checked={value === score} aria-label={`${score} van 5`} className={styles.star} data-on={score <= value} onClick={() => setValue(score)}>
          ★
        </button>
      ))}
    </div>
  );
}
