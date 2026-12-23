import { Badge } from "../../components/badge/badge";
import styles from "./board.module.css";

const columns = [
  { title: "Te doen", cards: ["Briefing haven", "Kleuren vastleggen"] },
  { title: "Bezig", cards: ["Navigatie schetsen"] },
  { title: "Klaar", cards: ["Kick-off"] },
];

export function BoardScreen() {
  return (
    <div className={styles.board}>
      {columns.map((column) => (
        <section key={column.title}>
          <header><h2>{column.title}</h2><Badge>{String(column.cards.length)}</Badge></header>
          {column.cards.map((card) => <article key={card}>{card}</article>)}
        </section>
      ))}
    </div>
  );
}
