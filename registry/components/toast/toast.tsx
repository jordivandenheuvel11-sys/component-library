"use client";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { Button } from "../button/button";
import { usePresence } from "../../lib/use-presence";
import styles from "./toast.module.css";

export function ToastDemo() {
  const [open, setOpen] = useState(false);
  const { present, leaving } = usePresence(open);
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 4000);
    return () => window.clearTimeout(timer);
  }, [open]);
  return (
    <div>
      <Button onClick={() => setOpen(true)}>Toon melding</Button>
      {present && typeof document !== "undefined" ? createPortal(
        <div className={styles.toast} data-leaving={leaving || undefined} role="status">
          <span>Wijzigingen opgeslagen</span>
          <button type="button" onClick={() => setOpen(false)}>Sluiten</button>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
