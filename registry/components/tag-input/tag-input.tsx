"use client";
import { useState } from "react";
import styles from "./tag-input.module.css";

export function TagInput({ label = "Labels" }: { label?: string }) {
  const [tags, setTags] = useState(["Ontwerp", "Bibliotheek"]);
  const [draft, setDraft] = useState("");
  const add = () => {
    const value = draft.trim();
    if (!value || tags.includes(value)) return;
    setTags((current) => [...current, value]);
    setDraft("");
  };
  return (
    <div className={styles.box}>
      <span className={styles.label}>{label}</span>
      <div className={styles.tags}>
        {tags.map((tag) => (
          <button key={tag} type="button" className={styles.tag} onClick={() => setTags((current) => current.filter((item) => item !== tag))} aria-label={`Verwijder ${tag}`}>
            {tag}
          </button>
        ))}
        <input
          className={styles.input}
          value={draft}
          placeholder="Voeg een label toe"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); add(); } }}
        />
      </div>
    </div>
  );
}
