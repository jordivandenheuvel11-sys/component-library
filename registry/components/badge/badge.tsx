import type { ReactNode } from "react";
import styles from "./badge.module.css";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "danger" }) {
  return <span className={styles.badge} data-tone={tone}>{children}</span>;
}
