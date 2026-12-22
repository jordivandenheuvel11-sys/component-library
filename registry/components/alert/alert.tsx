import styles from "./alert.module.css";

export function Alert({ title, children, tone = "info" }: { title: string; children: string; tone?: "info" | "success" | "danger" }) {
  return (
    <div className={styles.alert} data-tone={tone} role={tone === "danger" ? "alert" : "status"}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}
