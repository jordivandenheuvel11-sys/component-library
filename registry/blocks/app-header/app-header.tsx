import { Avatar } from "../../components/avatar/avatar";
import { SearchField } from "../../components/search-field/search-field";
import styles from "./app-header.module.css";

export function AppHeader() {
  return (
    <header className={styles.header}>
      <strong>Atelier</strong>
      <SearchField placeholder="Zoek projecten" />
      <Avatar name="Noor Bakker" />
    </header>
  );
}
