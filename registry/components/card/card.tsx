import type { ReactNode } from "react";
import styles from "./card.module.css";
export function Card({ title, children }: { title: string; children: ReactNode }) {
  return <article className={styles.card}><h3>{title}</h3><div>{children}</div></article>;
}
