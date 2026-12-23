import type { CSSProperties } from "react";
import styles from "./progress.module.css";

export function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.meta}><span>{label}</span><span>{value}%</span></div>
      <div className={styles.track} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <span className={styles.bar} style={{ "--progress": String(value / 100) } as CSSProperties} />
      </div>
    </div>
  );
}
