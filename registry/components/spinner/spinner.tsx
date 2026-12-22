import styles from "./spinner.module.css";

export function Spinner({ label = "Laden" }: { label?: string }) {
  return <span className={styles.spinner} role="status" aria-label={label} />;
}
