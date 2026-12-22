"use client";
import { useMemo, useState } from "react";
import styles from "./command-palette.module.css";

const items = ["Nieuw project", "Open inbox", "Ga naar instellingen", "Nodig iemand uit"];

export function CommandPaletteBlock() {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => items.filter((item) => item.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <div className={styles.panel}>
      <input className={styles.input} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Zoek een actie" aria-label="Zoek een actie" />
      <ul>
        {matches.length ? matches.map((item) => <li key={item}><button type="button">{item}</button></li>) : <li className={styles.empty}>Geen actie gevonden</li>}
      </ul>
    </div>
  );
}
