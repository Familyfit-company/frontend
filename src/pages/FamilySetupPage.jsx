import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createFamily, joinFamily } from "../api/family.js";
import { useAuth } from "../hooks/useAuth.js";
import styles from "./FamilySetupPage.module.css";

export function FamilySetupPage() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [familyName, setFamilyName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.family) {
      navigate("/dashboard", { replace: true });
    }
  }, [user?.family, navigate]);

  async function onCreate(e) {
    e.preventDefault();
    setError("");
    const res = await createFamily({ name: familyName });
    if (res.error) {
      setError(res.error);
      return;
    }
    await refreshUser();
    navigate("/dashboard", { replace: true });
  }

  async function onJoin(e) {
    e.preventDefault();
    setError("");
    const res = await joinFamily({ invite_code: inviteCode });
    if (res.error) {
      setError(res.error);
      return;
    }
    await refreshUser();
    navigate("/dashboard", { replace: true });
  }

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <h1 className={styles.title}>Family setup</h1>
        <p className={styles.lead}>Create a new family or join with an invite code.</p>
        {error ? <div className={styles.error}>{error}</div> : null}
        {user?.role === "parent" ? (
          <form className={styles.card} onSubmit={onCreate}>
            <h2 className={styles.subtitle}>Create family</h2>
            <label className={styles.label}>
              Family name
              <input className={styles.input} value={familyName} onChange={(e) => setFamilyName(e.target.value)} required />
            </label>
            <button className={styles.button} type="submit">
              Create
            </button>
          </form>
        ) : (
          <div className={styles.note}>Only a parent account can create a family. Join with a code below.</div>
        )}
        <form className={styles.card} onSubmit={onJoin}>
          <h2 className={styles.subtitle}>Join family</h2>
          <label className={styles.label}>
            Invite code
            <input
              className={styles.input}
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              maxLength={8}
              required
            />
          </label>
          <button className={styles.buttonSecondary} type="submit">
            Join
          </button>
        </form>
      </div>
    </div>
  );
}
