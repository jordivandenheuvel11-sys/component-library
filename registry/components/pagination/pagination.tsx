"use client";
import { useState } from "react";
import styles from "./pagination.module.css";

export function Pagination({ pages = 5 }: { pages?: number }) {
  const [page, setPage] = useState(1);
  return (
    <nav className={styles.nav} aria-label="Paginering">
      <button type="button" className={styles.page} disabled={page === 1} onClick={() => setPage((value) => value - 1)}>Vorige</button>
      {Array.from({ length: pages }, (_, index) => index + 1).map((item) => (
        <button key={item} type="button" className={styles.page} aria-current={item === page ? "page" : undefined} onClick={() => setPage(item)}>{item}</button>
      ))}
      <button type="button" className={styles.page} disabled={page === pages} onClick={() => setPage((value) => value + 1)}>Volgende</button>
    </nav>
  );
}
