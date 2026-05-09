import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSuggestions, logExercise, setGoal } from "../api/exercises.js";
import { ExerciseLogger } from "../components/ExerciseLogger.jsx";
import { GoalProgress } from "../components/GoalProgress.jsx";
import { MemberCard } from "../components/MemberCard.jsx";
import { StreakBanner } from "../components/StreakBanner.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useFamily } from "../hooks/useFamily.js";
import { useStreak } from "../hooks/useStreak.js";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const { user, logout } = useAuth();
  const { dashboard, refreshDashboard } = useFamily();
  const streak = useStreak();
  const navigate = useNavigate();
  const [goalInput, setGoalInput] = useState("30");
  const [busy, setBusy] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await getSuggestions();
      if (!cancelled && !res.error && Array.isArray(res.data)) {
        setSuggestions(res.data);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!user?.family) {
      navigate("/setup", { replace: true });
    }
  }, [user?.family, navigate]);

  const members = dashboard?.members ?? [];
  const completed = useMemo(() => members.filter((m) => m.met_goal).length, [members]);
  const target = dashboard?.goal?.target_minutes ?? dashboard?.target_minutes ?? null;

  async function submitGoal(e) {
    e.preventDefault();
    const minutes = Number(goalInput);
    if (!Number.isFinite(minutes) || minutes <= 0) return;
    setBusy(true);
    try {
      const res = await setGoal({ target_minutes: minutes });
      if (!res.error) {
        await refreshDashboard();
      }
    } finally {
      setBusy(false);
    }
  }

  async function submitLog(payload) {
    setBusy(true);
    try {
      const res = await logExercise(payload);
      if (!res.error) {
        await refreshDashboard();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <div className={styles.brand}>FamilyFit</div>
          <div className={styles.sub}>Private family space</div>
        </div>
        <nav className={styles.nav}>
          <Link to="/profile">Profile</Link>
          <button className={styles.linkButton} type="button" onClick={logout}>
            Sign out
          </button>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <h1 className={styles.title}>{dashboard?.family?.name ?? "Family"}</h1>
          <div className={styles.meta}>Today's shared goal</div>
          {dashboard?.family?.invite_code ? (
            <div className={styles.invite}>Invite code: {dashboard.family.invite_code}</div>
          ) : null}
          {dashboard?.goal ? (
            <div className={styles.goalLine}>{dashboard.goal.target_minutes} minutes for everyone</div>
          ) : (
            <div className={styles.goalLine}>No goal set yet</div>
          )}
          {user?.role === "parent" ? (
            <form className={styles.goalForm} onSubmit={submitGoal}>
              <input
                className={styles.input}
                type="number"
                min="1"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
              />
              <button className={styles.button} type="submit" disabled={busy}>
                Set goal
              </button>
            </form>
          ) : null}
        </section>

        <StreakBanner days={streak.current} />

        <section className={styles.section}>
          <GoalProgress completed={completed} total={members.length} targetMinutes={target} />
          <div className={styles.grid}>
            {members.map((m) => (
              <MemberCard key={m.id} name={m.name} role={m.role} metGoal={m.met_goal} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.h2}>Log your activity</h2>
          <ExerciseLogger onSubmit={submitLog} disabled={busy} />
        </section>

        {suggestions.length ? (
          <section className={styles.section}>
            <h2 className={styles.h2}>Ideas for you</h2>
            <ul className={styles.list}>
              {suggestions.map((s) => (
                <li key={s.title} className={styles.listItem}>
                  <div className={styles.suggestionTitle}>{s.title}</div>
                  <div className={styles.suggestionMeta}>
                    {s.minutes} min · {s.intensity}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </div>
  );
}
