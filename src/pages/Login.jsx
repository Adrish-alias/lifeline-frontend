import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });

      // 🔐 Persist auth
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("hospitalId", data.user.hospitalId || "");
      localStorage.setItem("hospitalName", data.user.hospitalName || "");

      // 🔥 Update context (UI sync)
      login({
        role: data.user.role,
        hospitalId: data.user.hospitalId,
        hospitalName: data.user.hospitalName
      });

      // 🔁 Redirect based on role (MATCHES App.jsx)
      if (data.user.role === "doctor") {
        navigate("/doctor/create", { replace: true });
      } else if (data.user.role === "referral_staff") {
        navigate("/referral/queue", { replace: true });
      } else if (data.user.role === "admin") {
        navigate("/admin/requests", { replace: true });
      } else if (data.user.role === "gov") {
        navigate("/gov/analytics", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }

    } catch (err) {
      setError(err.message || "Login failed");
    }
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "400px" }}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
