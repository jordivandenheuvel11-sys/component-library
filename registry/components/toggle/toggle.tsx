"use client";
import { useState } from "react";
import styles from "./toggle.module.css";

export function Toggle({ label, pressed, defaultPressed = false, onPressedChange }: {
  label: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}) {
  const [internal, setInternal] = useState(defaultPressed);
  const on = pressed ?? internal;
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-pressed={on}
      onClick={() => {
        const next = !on;
        setInternal(next);
        onPressedChange?.(next);
      }}
    >
      {label}
    </button>
  );
}
