"use client";
import { useState } from "react";
import styles from "./code-block.module.css";

export function CodeBlock({ code, language }: { code: string; language?: string }) {
  void language;
  const [copied, setCopied] = useState(false);
  return (
    <div className={styles.block}>
      <button type="button" className={styles.copy} onClick={async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1400);
      }}>{copied ? "Gekopieerd" : "Kopieer code"}</button>
      <pre><code>{code}</code></pre>
    </div>
  );
}
