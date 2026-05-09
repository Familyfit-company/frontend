import { Navigate, Route, Routes } from "react-router-dom";
import { PrivateOutlet } from "./components/PrivateOutlet.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { FamilySetupPage } from "./pages/FamilySetupPage.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { ProfilePage } from "./pages/ProfilePage.jsx";
import { RegisterPage } from "./pages/RegisterPage.jsx";
import { useAuth } from "./hooks/useAuth.js";

function HomeRoute() {
  const { user, loading } = useAuth();
  if (loading) {
    return <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", color: "#b7c5d8" }}>Loading</div>;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (user.family) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Navigate to="/setup" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRoute />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<PrivateOutlet />}>
        <Route path="/setup" element={<FamilySetupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
