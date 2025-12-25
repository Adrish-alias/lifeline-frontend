import { Navigate } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

export default function HomeRedirect() {
  const { user, loading } = useAuth();

  if (loading) return null; // or spinner

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case "doctor":
      return <Navigate to="/doctor" replace />;
    case "referral_staff":
      return <Navigate to="/referral" replace />;
    case "admin":
      return <Navigate to="/admin" replace />;
    case "gov":
      return <Navigate to="/gov" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}
