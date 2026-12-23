"use client";
import { useRef, useState } from "react";
import styles from "./otp-input.module.css";

export function OtpInput({ length = 6, onComplete }: { length?: number; onComplete?: (code: string) => void }) {
  const [digits, setDigits] = useState(() => Array.from({ length }, () => ""));
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const update = (index: number, raw: string) => {
    const value = raw.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    if (value && index < length - 1) refs.current[index + 1]?.focus();
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };
  return (
    <div className={styles.row} role="group" aria-label="Verificatiecode">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(node) => { refs.current[index] = node; }}
          className={styles.cell}
          data-filled={digit ? "true" : undefined}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          value={digit}
          aria-label={`Cijfer ${index + 1}`}
          onChange={(event) => update(index, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digits[index] && index > 0) refs.current[index - 1]?.focus();
          }}
        />
      ))}
    </div>
  );
}
