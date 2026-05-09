import styles from "./StreakBanner.module.css";

export function StreakBanner({ days }) {
  return (
    <div className={styles.banner}>
      <span className={styles.icon} aria-hidden="true">
        🔥
      </span>
      <div>
        <div className={styles.title}>Family streak</div>
        <div className={styles.value}>{days} day{days === 1 ? "" : "s"}</div>
      </div>
    </div>
  );
}
