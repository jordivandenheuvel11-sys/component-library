import styles from "./avatar.module.css";

export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return <span className={`${styles.avatar} ${styles[size]}`} aria-label={name}>{initials}</span>;
}
