"use client";
import { useMemo, useState } from "react";
import { Input } from "../input/input";
import { usePresence } from "../../lib/use-presence";
import styles from "./combobox.module.css";

export function Combobox({ label, options }: { label: string; options: string[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const { present, leaving } = usePresence(open);
  const matches = useMemo(() => options.filter((option) => option.toLowerCase().includes(query.toLowerCase())), [options, query]);
  return (
    <div className={styles.box}>
      <label className={styles.label} htmlFor="lumen-combo">{label}</label>
      <Input id="lumen-combo" role="combobox" aria-expanded={open} aria-controls="lumen-combo-list" value={query} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder="Typ om te filteren" />
      {present ? (
        <ul id="lumen-combo-list" className={styles.list} data-leaving={leaving || undefined} role="listbox">
          {matches.length ? matches.map((option) => (
            <li key={option}>
              <button type="button" role="option" aria-selected={query === option} className={styles.option} onClick={() => { setQuery(option); setOpen(false); }}>{option}</button>
            </li>
          )) : <li className={styles.empty}>Geen resultaat</li>}
        </ul>
      ) : null}
    </div>
  );
}
