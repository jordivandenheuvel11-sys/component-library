import { Avatar } from "../../components/avatar/avatar";
import { SearchField } from "../../components/search-field/search-field";
import styles from "./contacts.module.css";

const people = [
  ["Noor Bakker", "Ontwerp"],
  ["Samir El Idrissi", "Product"],
  ["Lotte Visser", "Onderzoek"],
];

export function ContactsScreen() {
  return (
    <div className={styles.screen}>
      <h2>Contacten</h2>
      <SearchField placeholder="Zoek een persoon" />
      <ul>
        {people.map(([name, role]) => (
          <li key={name}><Avatar name={name} /><span className={styles.meta}><strong>{name}</strong>{role}</span></li>
        ))}
      </ul>
    </div>
  );
}
