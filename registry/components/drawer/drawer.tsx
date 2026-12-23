"use client";
import { createPortal } from "react-dom";
import { Button } from "../button/button";
import { useOverlay } from "../../lib/use-overlay";
import { usePresence } from "../../lib/use-presence";
import styles from "./drawer.module.css";

export function Drawer({ open, title, children, onClose }: { open: boolean; title: string; children: string; onClose: () => void }) {
  const { present, leaving } = usePresence(open);
  useOverlay(open, onClose);
  if (!present || typeof document === "undefined") return null;
  return createPortal(
    <div className={styles.layer} data-leaving={leaving || undefined}>
      <button type="button" className={styles.scrim} aria-label="Sluit paneel" onClick={onClose} />
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        <p>{children}</p>
        <Button data-overlay-close="" onClick={onClose}>Sluit paneel</Button>
      </aside>
    </div>,
    document.body,
  );
}
