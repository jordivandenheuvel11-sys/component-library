"use client";
import { Button } from "../button/button";
import styles from "./sheet.module.css";

export function Sheet({ open, title, onClose }: { open: boolean; title: string; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className={styles.layer}>
      <button type="button" className={styles.scrim} aria-label="Sluit blad" onClick={onClose} />
      <div className={styles.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        <p>Kies wat je wilt meenemen naar de volgende stap.</p>
        <Button onClick={onClose}>Sluit blad</Button>
      </div>
    </div>
  );
}
