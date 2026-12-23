import styles from "./banner.module.css";

export function Banner({ children }: { children: string }) {
  return <div className={styles.banner} role="status">{children}</div>;
}
