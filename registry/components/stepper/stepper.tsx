"use client";
import { useState } from "react";
import { Button } from "../button/button";
import styles from "./stepper.module.css";

const STEPS = ["Gegevens", "Toegang", "Klaar"];

export function Stepper() {
  const [step, setStep] = useState(0);
  return (
    <div className={styles.wrap}>
      <ol className={styles.list}>
        {STEPS.map((label, index) => (
          <li key={label} className={styles.step} data-state={index < step ? "done" : index === step ? "current" : "todo"}>
            <span>{index + 1}</span>{label}
          </li>
        ))}
      </ol>
      <p key={STEPS[step]} className={styles.copy}>{STEPS[step]} is de huidige stap.</p>
      <div className={styles.actions}>
        <Button variant="secondary" disabled={step === 0} onClick={() => setStep((value) => value - 1)}>Vorige stap</Button>
        <Button disabled={step === STEPS.length - 1} onClick={() => setStep((value) => value + 1)}>Volgende stap</Button>
      </div>
    </div>
  );
}
