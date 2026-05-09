import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { updateMe } from "../api/auth.js";
import { useAuth } from "../hooks/useAuth.js";
import styles from "./ProfilePage.module.css";

export function ProfilePage() {
  const { user, refreshUser, logout } = useAuth();
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.name ?? "");
    setDob(user.date_of_birth ?? "");
  }, [user]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await updateMe({ name, date_of_birth: dob });
      if (res.error) {
        setError(res.error);
        return;
      }
      await refreshUser();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.back} to="/dashboard">
          Back
        </Link>
        <button className={styles.linkButton} type="button" onClick={logout}>
          Sign out
        </button>
      </header>
      <main className={styles.main}>
        <h1 className={styles.title}>Profile</h1>
        <form className={styles.card} onSubmit={onSubmit}>
          <label className={styles.label}>
            Name
            <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className={styles.label}>
            Date of birth
            <input className={styles.input} type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
          </label>
          {error ? <div className={styles.error}>{error}</div> : null}
          <button className={styles.button} type="submit" disabled={busy}>
            Save
          </button>
        </form>
      </main>
    </div>
  );
}
