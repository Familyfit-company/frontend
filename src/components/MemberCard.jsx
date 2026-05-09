import styles from "./MemberCard.module.css";

export function MemberCard({ name, role, metGoal }) {
  return (
    <div className={styles.card}>
      <div>
        <div className={styles.name}>{name}</div>
        <span className={styles.badge}>{role}</span>
      </div>
      <div className={metGoal ? styles.done : styles.pending}>{metGoal ? "✓ done" : "pending"}</div>
    </div>
  );
}
