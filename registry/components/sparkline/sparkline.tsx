import styles from "./sparkline.module.css";
export function Sparkline({ label = "Omzet deze week" }: { label?: string }) {
  return (
    <span className={styles.wrap}>
      <span className={styles.plot}>
        <svg viewBox="0 0 96 28" aria-hidden="true"><polyline fill="none" stroke="currentColor" strokeWidth="1.5" points="1,20 16,16 32,18 48,10 64,12 80,6 95,8" /></svg>
      </span>
      <span>{label}</span>
    </span>
  );
}
