import styles from "./timeline.module.css";
const items = [
  ["09:10", "Briefing vastgelegd"],
  ["11:40", "Eerste schets gedeeld"],
  ["16:05", "Review gepland"],
];
export function Timeline() {
  return (
    <ol className={styles.list}>
      {items.map(([time, label]) => (
        <li key={time}><time>{time}</time><span>{label}</span></li>
      ))}
    </ol>
  );
}
