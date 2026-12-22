"use client";
import { useState } from "react";
import { Calendar } from "../calendar/calendar";
import { Button } from "../button/button";
import styles from "./date-picker.module.css";

export function DatePicker() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(18);
  return (
    <div className={styles.wrap}>
      <Button variant="secondary" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {day} september 2026
      </Button>
      {open ? <div className={styles.pop}><Calendar onSelect={(next) => { setDay(next); setOpen(false); }} /></div> : null}
    </div>
  );
}
