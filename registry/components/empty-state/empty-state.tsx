import { Button } from "../button/button";
import styles from "./empty-state.module.css";

export function EmptyState({ title, body, action }: { title: string; body: string; action: string }) {
  return (
    <div className={styles.empty}>
      <h3>{title}</h3>
      <p>{body}</p>
      <Button>{action}</Button>
    </div>
  );
}
