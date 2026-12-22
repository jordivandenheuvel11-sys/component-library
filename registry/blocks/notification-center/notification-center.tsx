import styles from "./notification-center.module.css";
const notes = [
  ["Noor heeft een reactie geplaatst", "2 min"],
  ["Review staat op vrijdag", "1 uur"],
  ["Export is klaar", "gisteren"],
];
export function NotificationCenter() {
  return (
    <section className={styles.panel} aria-label="Meldingen">
      <h2>Meldingen</h2>
      <ul>
        {notes.map(([text, time]) => <li key={text}><span>{text}</span><time>{time}</time></li>)}
      </ul>
    </section>
  );
}
