import styles from "./line-chart.module.css";
export function LineChart() {
  return (
    <figure className={styles.chart}>
      <figcaption>Aanmeldingen, september</figcaption>
      <div className={styles.plot}>
        <svg viewBox="0 0 320 120" role="img" aria-label="Lijn van 18 naar 46 aanmeldingen">
          <polyline fill="none" stroke="currentColor" strokeWidth="2" points="8,92 60,78 112,84 164,52 216,60 268,34 312,28" />
        </svg>
      </div>
    </figure>
  );
}
