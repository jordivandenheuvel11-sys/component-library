import { Calendar } from "../../components/calendar/calendar";
import { Timeline } from "../../components/timeline/timeline";
import styles from "./agenda.module.css";

export function AgendaScreen() {
  return (
    <div className={styles.screen}>
      <h2>Agenda</h2>
      <div className={styles.row}>
        <Calendar />
        <Timeline />
      </div>
    </div>
  );
}
