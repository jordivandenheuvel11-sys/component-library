import { Button } from "../../components/button/button";
import styles from "./hero.module.css";
export function HeroBlock() {
  return (
    <section className={styles.hero}>
      <h1>Maak de volgende pagina met stukken die al kloppen</h1>
      <p>Knoppen, kaarten en schermen die dezelfde maat, kleur en beweging delen.</p>
      <Button>Bekijk de bibliotheek</Button>
    </section>
  );
}
