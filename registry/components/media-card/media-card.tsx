import styles from "./media-card.module.css";
export function MediaCard({ title, meta }: { title: string; meta: string }) {
  return (
    <article className={styles.card}>
      <div className={styles.media} aria-hidden="true" />
      <div className={styles.body}>
        <h3>{title}</h3>
        <p>{meta}</p>
      </div>
    </article>
  );
}
