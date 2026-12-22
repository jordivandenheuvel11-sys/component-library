import styles from "./breadcrumb.module.css";

export function Breadcrumb({ items }: { items: string[] }) {
  return (
    <nav aria-label="Kruimelpad">
      <ol className={styles.list}>
        {items.map((item, index) => (
          <li key={item}>
            {index < items.length - 1 ? <a href="#">{item}</a> : <span aria-current="page">{item}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
