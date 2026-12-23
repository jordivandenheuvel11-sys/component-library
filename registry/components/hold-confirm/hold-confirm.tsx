"use client";
import { useRef, useState } from "react";
import styles from "./hold-confirm.module.css";

export function HoldConfirm({ label, onConfirm }: { label: string; onConfirm?: () => void }) {
  const [progress, setProgress] = useState(0);
  const frame = useRef<number | null>(null);
  const start = useRef(0);
  const stop = () => {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = null;
    setProgress(0);
  };
  const tick = (now: number) => {
    const next = Math.min(1, (now - start.current) / 900);
    setProgress(next);
    if (next >= 1) {
      stop();
      onConfirm?.();
      return;
    }
    frame.current = requestAnimationFrame(tick);
  };
  return (
    <button
      type="button"
      className={styles.hold}
      onPointerDown={() => { start.current = performance.now(); frame.current = requestAnimationFrame(tick); }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onConfirm?.(); } }}
    >
      <span className={styles.fill} style={{ transform: `scaleX(${progress})` }} />
      <span className={styles.text}>{label}</span>
    </button>
  );
}
