import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";

export default function MyReferrals() {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMyReferrals() {
      try {
        const data = await apiRequest("/referrals/mine");
        setReferrals(data);
      } catch (err) {
        setError(err.message || "Failed to load referrals");
      } finally {
        setLoading(false);
      }
    }

    fetchMyReferrals();
  }, []);

  if (loading) {
    return <div className="page-container">Loading referrals...</div>;
  }

  if (error) {
    return <div className="page-container error">{error}</div>;
  }

  return (
    <div className="page-container">
      <h2>My Referrals</h2>

      {referrals.length === 0 ? (
        <p>No referrals created yet.</p>
      ) : (
        <div className="referral-list">
          {referrals.map(ref => (
            <div key={ref._id} className="referral-card">
              <div className="referral-header">
                <strong>{ref.patientRef}</strong>
                <span className={`status ${ref.status.toLowerCase()}`}>
                  {ref.status}
                </span>
              </div>

              <div className="referral-meta">
                <div>
                  <strong>Resources:</strong>{" "}
                  {ref.resources.join(", ")}
                </div>

                <div>
                  <strong>Urgency:</strong> {ref.urgency}
                </div>

                <div>
                  <strong>Hospital:</strong>{" "}
                  {ref.assignedHospital
                    ? ref.assignedHospital.name || "Assigned"
                    : "—"}
                </div>

                <div className="timestamp">
                  Created:{" "}
                  {new Date(ref.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
