"use client";
import { useState } from "react";
import { Button } from "../button/button";
import styles from "./toast.module.css";

export function ToastDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button onClick={() => setOpen(true)}>Toon melding</Button>
      {open ? (
        <div className={styles.toast} role="status">
          <span>Wijzigingen opgeslagen</span>
          <button type="button" onClick={() => setOpen(false)}>Sluiten</button>
        </div>
      ) : null}
    </div>
  );
}
