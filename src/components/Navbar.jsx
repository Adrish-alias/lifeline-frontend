import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // clears user + token
    navigate("/login");
  };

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

        {user?.role === "admin" && (
          <>
            <NavLink to="/admin/requests" className="navbar-link">
              Requests
            </NavLink>
            <NavLink to="/admin/accepted" className="navbar-link">
              Acepted
            </NavLink>
            <NavLink to="/admin/rejected" className="navbar-link">
              Rejected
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

        {/* LOGOUT */}
        {user && (
          <button className="navbar-link logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
