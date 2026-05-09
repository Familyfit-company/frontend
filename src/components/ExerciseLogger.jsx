import { useState } from "react";
import styles from "./ExerciseLogger.module.css";

export function ExerciseLogger({ onSubmit, disabled }) {
  const [minutes, setMinutes] = useState("");
  const [notes, setNotes] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const m = Number(minutes);
    if (!Number.isFinite(m) || m < 0) return;
    await onSubmit({ minutes_logged: m, notes });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <label className={styles.label}>
          Minutes
          <input
            className={styles.input}
            type="number"
            min="0"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            required
          />
        </label>
      </div>
      <label className={styles.label}>
        Notes (optional)
        <textarea className={styles.textarea} value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} />
      </label>
      <button className={styles.button} type="submit" disabled={disabled}>
        Log today
      </button>
    </form>
  );
}
