"use client";
import { useEffect, useId, useRef } from "react";
import { Button } from "../button/button";
import styles from "./dialog.module.css";

export function Dialog({
  open, title, children, onClose, confirmLabel = "Bevestigen",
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
    if (open && !node.open) {
      delete node.dataset.closing;
      node.showModal();
      return;
    }
    if (!open && node.open) {
      node.dataset.closing = "true";
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timer = window.setTimeout(() => {
        node.close();
        delete node.dataset.closing;
      }, reduced ? 1 : 140);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      <h2 id={titleId}>{title}</h2>
      <p>{children}</p>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onClose}>Annuleren</Button>
        <Button variant={confirmVariant} onClick={onClose}>{confirmLabel}</Button>
      </div>
    </dialog>
  );
}
