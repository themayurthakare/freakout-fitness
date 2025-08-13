import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";

export default function WorkoutPlanner() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="page-container">
      <h1>Workout Planner</h1>
      <p>Here you can plan your workouts (only visible after login).</p>
    </div>
  );
}
