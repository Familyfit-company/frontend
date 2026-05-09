import { Navigate, Outlet } from "react-router-dom";
import { FamilyProvider } from "../context/FamilyContext.jsx";
import { useAuth } from "../hooks/useAuth.js";
import styles from "./PrivateOutlet.module.css";

export function PrivateOutlet() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className={styles.loading}>
        <div>Loading</div>
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <FamilyProvider>
      <Outlet />
    </FamilyProvider>
  );
}
