import styles from "./skeleton.module.css";

export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className={styles.stack} aria-hidden="true">
      {Array.from({ length: lines }, (_, index) => <span key={index} className={styles.line} style={{ width: `${100 - index * 12}%` }} />)}
    </div>
  );
}
