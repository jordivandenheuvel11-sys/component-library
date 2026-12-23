import { Button } from "../../components/button/button";
import styles from "./page-header.module.css";

export function PageHeader({ title, action }: { title: string; action: string }) {
  return (
    <header className={styles.header}>
      <h2>{title}</h2>
      <Button>{action}</Button>
    </header>
  );
}
