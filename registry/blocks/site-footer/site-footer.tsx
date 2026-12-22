import styles from "./site-footer.module.css";
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <span>Lumen</span>
      <nav aria-label="Voettekst">
        <a href="#componenten">Componenten</a>
        <a href="#blokken">Blokken</a>
        <a href="#schermen">Schermen</a>
      </nav>
    </footer>
  );
}
