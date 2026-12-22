"use client";
import { Button } from "../button/button";
import styles from "./drawer.module.css";

export function Drawer({ open, title, children, onClose }: { open: boolean; title: string; children: string; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className={styles.layer}>
      <button type="button" className={styles.scrim} aria-label="Sluit paneel" onClick={onClose} />
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        <p>{children}</p>
        <Button onClick={onClose}>Sluit paneel</Button>
      </aside>
    </div>
  );
}
