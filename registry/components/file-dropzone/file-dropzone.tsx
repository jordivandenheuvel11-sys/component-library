"use client";
import { useState } from "react";
import styles from "./file-dropzone.module.css";

export function FileDropzone() {
  const [name, setName] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  return (
    <label
      className={styles.zone}
      data-over={over}
      onDragOver={(event) => { event.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => { event.preventDefault(); setOver(false); setName(event.dataTransfer.files[0]?.name ?? null); }}
    >
      <input type="file" className={styles.input} onChange={(event) => setName(event.target.files?.[0]?.name ?? null)} />
      <strong>{name ? name : "Sleep een bestand hierheen"}</strong>
      <span>{name ? "Kies een ander bestand" : "of klik om te kiezen"}</span>
    </label>
  );
}
