import styles from "./metric-card.module.css";
export function MetricCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <article className={styles.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      <p className={styles.hint}>{hint}</p>
    </article>
  );
}
