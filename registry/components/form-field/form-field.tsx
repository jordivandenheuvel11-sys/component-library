"use client";
import { useId } from "react";
import type { ReactNode } from "react";
import styles from "./form-field.module.css";

export function FormField({
  label, hint, error, children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (ids: { id: string; describedBy?: string }) => ReactNode;
}) {
  const id = useId();
  const hintId = hint || error ? `${id}-hint` : undefined;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      {children({ id, describedBy: hintId })}
      {error || hint ? <p id={hintId} className={error ? styles.error : styles.hint} role={error ? "alert" : undefined}>{error || hint}</p> : null}
    </div>
  );
}
