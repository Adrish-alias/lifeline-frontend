import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";

export default function AcceptedRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAccepted() {
      try {
        const data = await apiRequest("/admin/requests/accepted", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        setRequests(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchAccepted();
  }, []);

  if (loading) return <p>Loading accepted requests...</p>;

  return (
    <div className="page-container">
      <h2>Accepted Referrals</h2>

      {requests.length === 0 ? (
        <p>No accepted referrals</p>
      ) : (
        <div className="referral-list">
          {requests.map(ref => (
            <div key={ref._id} className="referral-card">
              <div className="referral-header">
                <strong>{ref.patientRef}</strong>
                <span className="status accepted">ACCEPTED</span>
              </div>

              <div className="referral-meta">
                <div>Referral ID: {ref._id}</div>

                <div className="resource-list">
                  {ref.resources.map(r => (
                    <span key={r} className="resource-pill">{r}</span>
                  ))}
                </div>

                <div style={{ marginTop: "8px", fontSize: "13px" }}>
                  Accepted at: {new Date(ref.updatedAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
