import styles from "./GoalProgress.module.css";

export function GoalProgress({ completed, total, targetMinutes }) {
  const label =
    targetMinutes == null
      ? "No goal set for today"
      : `${completed} of ${total} members completed today's goal (${targetMinutes} min)`;
  return (
    <div className={styles.wrap}>
      <div className={styles.label}>{label}</div>
      {total > 0 && targetMinutes != null ? (
        <div className={styles.bar}>
          <div className={styles.fill} style={{ width: `${Math.min(100, Math.round((completed / total) * 100))}%` }} />
        </div>
      ) : null}
    </div>
  );
}
