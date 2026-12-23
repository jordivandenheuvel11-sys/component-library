import { Avatar } from "../avatar/avatar";
import { Button } from "../button/button";
import styles from "./profile-card.module.css";

export function ProfileCard({ name, role }: { name: string; role: string }) {
  return (
    <article className={styles.card}>
      <Avatar name={name} size="lg" />
      <div>
        <h3>{name}</h3>
        <p>{role}</p>
      </div>
      <Button variant="secondary">Bekijk profiel</Button>
    </article>
  );
}
