import { AppHeader } from "../../blocks/app-header/app-header";
import { StatsBlock } from "../../blocks/stats/stats";
import { BarChart } from "../../components/bar-chart/bar-chart";
import { DataTable } from "../../components/data-table/data-table";
import { PageHeader } from "../../blocks/page-header/page-header";
import styles from "./dashboard.module.css";

export function DashboardScreen() {
  return (
    <div className={styles.screen}>
      <AppHeader />
      <PageHeader title="Overzicht" action="Nieuw project" />
      <StatsBlock />
      <BarChart />
      <DataTable />
    </div>
  );
}
