import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getDashboard } from "../api/family.js";
import { useAuthContext } from "./AuthContext.jsx";

const FamilyContext = createContext(null);

export function FamilyProvider({ children }) {
  const { user } = useAuthContext();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(false);

  const refreshDashboard = useCallback(async () => {
    if (!user?.family) {
      setDashboard(null);
      return;
    }
    setLoading(true);
    try {
      const res = await getDashboard();
      if (!res.error) {
        setDashboard(res.data);
      } else {
        setDashboard(null);
      }
    } catch {
      setDashboard(null);
    } finally {
      setLoading(false);
    }
  }, [user?.family]);

  useEffect(() => {
    refreshDashboard();
  }, [refreshDashboard]);

  const value = useMemo(
    () => ({
      dashboard,
      loading,
      refreshDashboard,
    }),
    [dashboard, loading, refreshDashboard]
  );

  return <FamilyContext.Provider value={value}>{children}</FamilyContext.Provider>;
}

export function useFamilyContext() {
  const ctx = useContext(FamilyContext);
  if (!ctx) {
    throw new Error("FamilyContext missing");
  }
  return ctx;
}
