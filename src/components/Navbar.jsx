import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-logo">LifeLine</div>

      <div className="navbar-links">
        {user?.role === "doctor" && (
          <>
            <NavLink to="/doctor/create" className="navbar-link">
              Create Referral
            </NavLink>
            <NavLink to="/doctor/my-referrals" className="navbar-link">
              My Referrals
            </NavLink>
          </>
        )}

        {user?.role === "referral_staff" && (
          <NavLink to="/referral/queue" className="navbar-link">
            Referral Queue
          </NavLink>
        )}

        {user?.role === "hospital_admin" && (
          <>
            <NavLink to="/admin/requests" className="navbar-link">
              Requests
            </NavLink>
            <NavLink to="/admin/capacity" className="navbar-link">
              Capacity
            </NavLink>
          </>
        )}

        {user?.role === "gov" && (
          <NavLink to="/gov/analytics" className="navbar-link">
            Analytics
          </NavLink>
        )}
      </div>
    </nav>
  );
}
