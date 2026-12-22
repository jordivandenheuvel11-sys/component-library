import { Button } from "../../components/button/button";
import styles from "./pricing.module.css";

const plans = [
  { name: "Studio", price: "€0", note: "Voor één maker", action: "Begin gratis" },
  { name: "Team", price: "€18", note: "Per persoon, per maand", action: "Kies Team" },
];

export function PricingBlock() {
  return (
    <div className={styles.row}>
      {plans.map((plan) => (
        <article key={plan.name} className={styles.card}>
          <h3>{plan.name}</h3>
          <p className={styles.price}>{plan.price}</p>
          <p>{plan.note}</p>
          <Button variant={plan.name === "Team" ? "primary" : "secondary"}>{plan.action}</Button>
        </article>
      ))}
    </div>
  );
}
