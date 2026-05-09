import { useFamily } from "./useFamily.js";

export function useStreak() {
  const { dashboard } = useFamily();
  const streak = dashboard?.streak;
  return {
    current: streak?.current ?? 0,
    longest: streak?.longest ?? 0,
    lastCompletedDate: streak?.last_completed_date ?? null,
  };
}
