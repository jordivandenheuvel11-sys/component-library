"use client";
import { useState } from "react";
import { Calendar } from "../calendar/calendar";
import { Button } from "../button/button";
import { usePresence } from "../../lib/use-presence";
import styles from "./date-picker.module.css";

export function DatePicker() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(18);
  const { present, leaving } = usePresence(open);
  return (
    <div className={styles.wrap}>
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {day} september 2026
      </Button>
      {present ? <div className={styles.pop} data-leaving={leaving || undefined}><Calendar onSelect={(next) => { setDay(next); setOpen(false); }} /></div> : null}
    </div>
  );
}
