"use client";
import type { ReactNode } from "react";
import styles from "./button-group.module.css";

export function ButtonGroup({ children, label }: { children: ReactNode; label: string }) {
  return <div className={styles.group} role="group" aria-label={label}>{children}</div>;
}
