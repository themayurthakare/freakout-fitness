import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="page-container">
      <h1>Dashboard</h1>
      <p>Welcome back, {user.username}!</p>
    </div>
  );
}
