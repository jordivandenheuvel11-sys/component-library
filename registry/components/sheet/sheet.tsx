"use client";
import { createPortal } from "react-dom";
import { Button } from "../button/button";
import { useOverlay } from "../../lib/use-overlay";
import { usePresence } from "../../lib/use-presence";
import styles from "./sheet.module.css";

export function Sheet({ open, title, onClose }: { open: boolean; title: string; onClose: () => void }) {
  const { present, leaving } = usePresence(open);
  useOverlay(open, onClose);
  if (!present || typeof document === "undefined") return null;
  return createPortal(
    <div className={styles.layer} data-leaving={leaving || undefined}>
      <button type="button" className={styles.scrim} aria-label="Sluit blad" onClick={onClose} />
      <div className={styles.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        <p>Kies wat je wilt meenemen naar de volgende stap.</p>
        <Button data-overlay-close="" onClick={onClose}>Sluit blad</Button>
      </div>
    </div>,
    document.body,
  );
}
