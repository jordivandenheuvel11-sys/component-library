import styles from "./status-dot.module.css";

export function StatusDot({ label, tone = "neutral" }: { label: string; tone?: "neutral" | "live" | "danger" }) {
  return (
    <span className={styles.row}>
      <span className={styles.dot} data-tone={tone} aria-hidden="true" />
      {label}
    </span>
  );
}
