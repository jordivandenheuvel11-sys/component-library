"use client";
import { useState } from "react";
import styles from "./calendar.module.css";

const WEEK = ["ma", "di", "wo", "do", "vr", "za", "zo"];
// September 2026 starts on Tuesday. Fixed so prerender does not read the clock.
const DAYS = Array.from({ length: 30 }, (_, index) => index + 1);

export function Calendar({ onSelect }: { onSelect?: (day: number) => void }) {
  const [selected, setSelected] = useState(18);
  return (
    <div className={styles.cal}>
      <div className={styles.head}>
        <strong>september 2026</strong>
      </div>
      <div className={styles.week}>{WEEK.map((day) => <span key={day}>{day}</span>)}</div>
      <div className={styles.grid}>
        <span />
        {DAYS.map((day) => (
          <button
            key={day}
            type="button"
            className={styles.day}
            aria-pressed={selected === day}
            onClick={() => { setSelected(day); onSelect?.(day); }}
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}
