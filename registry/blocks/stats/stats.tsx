import { MetricCard } from "../../components/metric-card/metric-card";
import styles from "./stats.module.css";
export function StatsBlock() {
  return (
    <div className={styles.row}>
      <MetricCard label="Open taken" value="14" hint="3 verlopen vandaag" />
      <MetricCard label="Reacties" value="6" hint="Wachten op antwoord" />
      <MetricCard label="Afgerond" value="28" hint="Deze maand" />
    </div>
  );
}
