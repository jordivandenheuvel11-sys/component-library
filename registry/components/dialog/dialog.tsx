"use client";
import { useEffect, useId, useRef } from "react";
import { Button } from "../button/button";
import styles from "./dialog.module.css";

export function Dialog({
  open, title, children, onClose,   confirmLabel = "Bevestigen",
  confirmVariant = "primary",
}: {
  open: boolean;
  title: string;
  children: string;
  onClose: () => void;
  confirmLabel?: string;
  confirmVariant?: "primary" | "danger";
}) {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);
  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId}>{title}</h2>
      <p>{children}</p>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onClose}>Annuleren</Button>
        <Button variant={confirmVariant} onClick={onClose}>{confirmLabel}</Button>
      </div>
    </dialog>
  );
}
