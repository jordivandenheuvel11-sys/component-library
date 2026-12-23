import styles from "./data-table.module.css";

const rows = [
  ["Haven Noord", "In behandeling", "12 sep"],
  ["Atelier Lijn", "Afgerond", "8 sep"],
  ["Studio Meer", "Concept", "3 sep"],
];

export function DataTable() {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead><tr><th>Project</th><th>Status</th><th>Bijgewerkt</th></tr></thead>
        <tbody>
          {rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}
