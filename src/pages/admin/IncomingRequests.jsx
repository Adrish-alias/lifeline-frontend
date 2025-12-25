import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";

export default function IncomingRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch incoming referral requests
  useEffect(() => {
    async function fetchRequests() {
      try {
        const data = await apiRequest("/admin/requests", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        setRequests(data);
      } catch (err) {
        setError(err.message || "Failed to load requests");
      } finally {
        setLoading(false);
      }
    }

    fetchRequests();
  }, []);

  // Accept / Reject handler
  const handleDecision = async (id, decision) => {
    try {
      await apiRequest(
        `/admin/requests/${id}/${decision.toLowerCase()}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      // Update UI immediately
      setRequests(prev =>
        prev.map(req =>
          req._id === id
            ? { ...req, status: decision.toUpperCase() }
            : req
        )
      );
    } catch (err) {
      alert(err.message || "Failed to update request");
    }
  };

  if (loading) return <p>Loading incoming requests...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="page-container">
      <h2>Incoming Requests</h2>

      <div className="referral-list">
        {requests.length === 0 ? (
          <p>No pending requests</p>
        ) : (
          requests.map(req => (
            <div key={req._id} className="referral-card">
              <div className="referral-header">
                <strong>{req.patientRef}</strong>
                <span className={`status ${req.urgency.toLowerCase()}`}>
                  {req.urgency}
                </span>
              </div>

              <div className="referral-meta">
                <div>Referral ID: {req._id}</div>

                <div className="resource-list">
                  {req.resources.map(r => (
                    <span key={r} className="resource-pill">
                      {r}
                    </span>
                  ))}
                </div>

                {req.status === "REQUESTED" ? (
                  <div className="action-buttons">
                    <button
                      className="btn-accept"
                      onClick={() => handleDecision(req._id, "ACCEPT")}
                    >
                      Accept
                    </button>

                    <button
                      className="btn-reject"
                      onClick={() => handleDecision(req._id, "REJECT")}
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <div style={{ marginTop: "10px" }}>
                    <strong>Status:</strong>{" "}
                    <span className={`status ${req.status.toLowerCase()}`}>
                      {req.status}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
