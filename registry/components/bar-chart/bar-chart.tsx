import type { CSSProperties } from "react";
import styles from "./bar-chart.module.css";
const data = [42, 68, 51, 80, 63, 74, 58];
const labels = ["ma", "di", "wo", "do", "vr", "za", "zo"];
export function BarChart() {
  return (
    <figure className={styles.chart}>
      <figcaption>Uren per dag</figcaption>
      <div className={styles.bars}>
        {data.map((value, index) => (
          <div key={labels[index]} className={styles.col}>
            <span className={styles.bar} style={{ "--bar-scale": String(value / 100) } as CSSProperties} />
            <span>{labels[index]}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
