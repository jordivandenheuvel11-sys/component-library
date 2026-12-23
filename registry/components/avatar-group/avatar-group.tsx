import { Avatar } from "../avatar/avatar";
import styles from "./avatar-group.module.css";

export function AvatarGroup({ names }: { names: string[] }) {
  return (
    <div className={styles.group} aria-label={names.join(", ")}>
      {names.slice(0, 4).map((name) => <Avatar key={name} name={name} size="sm" />)}
      {names.length > 4 ? <span className={styles.more}>+{names.length - 4}</span> : null}
    </div>
  );
}
