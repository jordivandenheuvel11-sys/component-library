"use client";
import { useState } from "react";
import { Avatar } from "../../components/avatar/avatar";
import styles from "./inbox.module.css";

const threads = [
  { from: "Noor Bakker", subject: "Schets voor de haven", preview: "Kun je naar de tweede variant kijken?", body: "Ik heb de navigatie smaller gemaakt. Laat weten of de tweede variant blijft." },
  { from: "Samir El Idrissi", subject: "Planning vrijdag", preview: "De review schuift naar 15:00.", body: "De ruimte is tot 16:00 vrij. Neem de laatste schets mee." },
  { from: "Lotte Visser", subject: "Export", preview: "Het bestand staat klaar.", body: "De export staat in de gedeelde map. Er ontbreken geen pagina's." },
];

export function InboxScreen() {
  const [active, setActive] = useState(threads[0].subject);
  const current = threads.find((thread) => thread.subject === active) ?? threads[0];
  return (
    <div className={styles.screen}>
      <ul>
        {threads.map((thread) => (
          <li key={thread.subject}>
            <button type="button" aria-current={thread.subject === active} onClick={() => setActive(thread.subject)}>
              <Avatar name={thread.from} size="sm" />
              <span className={styles.meta}><strong>{thread.from}</strong>{thread.subject}</span>
            </button>
          </li>
        ))}
      </ul>
      <article key={current.subject}>
        <h2>{current.subject}</h2>
        <p>{current.preview}</p>
        <p>{current.body}</p>
      </article>
    </div>
  );
}
