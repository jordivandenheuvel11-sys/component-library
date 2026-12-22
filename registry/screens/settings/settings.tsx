import { SettingsForm } from "../../blocks/settings-form/settings-form";
import { Tabs } from "../../components/tabs/tabs";
import styles from "./settings.module.css";

export function SettingsScreen() {
  return (
    <div className={styles.screen}>
      <h2>Instellingen</h2>
      <Tabs items={[
        { id: "ruimte", label: "Werkruimte", content: "Naam, leden en meldingen." },
        { id: "factuur", label: "Facturen", content: "Nog geen facturen." },
      ]} />
      <SettingsForm />
    </div>
  );
}
