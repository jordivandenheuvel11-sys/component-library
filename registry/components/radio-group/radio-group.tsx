"use client";
import { useState } from "react";
import styles from "./radio-group.module.css";

export function RadioGroup({ label, options, defaultValue }: { label: string; options: string[]; defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue ?? options[0]);
  return (
    <fieldset className={styles.group}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option} className={styles.row}>
          <input type="radio" name={label} checked={value === option} onChange={() => setValue(option)} />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  );
}
