import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../services/api";

// Sort by urgency: HIGH → MEDIUM → LOW
const urgencyOrder = {
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3
};

export default function ReferralQueue() {
  const navigate = useNavigate();
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchQueue() {
      try {
        const data = await apiRequest("/referrals", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        setQueue(data);
      } catch (err) {
        setError(err.message || "Failed to load referral queue");
      } finally {
        setLoading(false);
      }
    }

    fetchQueue();
  }, []);

  const sortedQueue = [...queue].sort(
    (a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]
  );

  if (loading) return <p>Loading referrals...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="page-container">
      <h2>Referral Queue</h2>

      {sortedQueue.length === 0 ? (
        <p>No pending referrals</p>
      ) : (
        <div className="referral-list">
          {sortedQueue.map(ref => (
            <div
              key={ref._id}
              className="referral-card"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/referral/${ref._id}`)}
            >
              <div className="referral-header">
                <strong>{ref.patientRef}</strong>
                <span className={`status ${ref.urgency.toLowerCase()}`}>
                  {ref.urgency}
                </span>
              </div>

              <div className="referral-meta">
                <div>Referral ID: {ref._id}</div>

                <div className="resource-list">
                  {ref.resources.map(r => (
                    <span key={r} className="resource-pill">
                      {r}
                    </span>
                  ))}
                </div>

                <div style={{ marginTop: "8px", fontSize: "13px", color: "#666" }}>
                  Created at: {new Date(ref.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
