import { useState } from "react";

const fakeRequests = [
  {
    id: "REQ201",
    referralId: "REF101",
    patientRef: "P-77821",
    resources: ["ICU", "VENTILATOR"],
    urgency: "HIGH",
    status: "PENDING"
  },
  {
    id: "REQ202",
    referralId: "REF102",
    patientRef: "P-11456",
    resources: ["OXYGEN"],
    urgency: "MEDIUM",
    status: "PENDING"
  }
];

export default function IncomingRequests() {
  const [requests, setRequests] = useState(fakeRequests);

  function handleDecision(id, decision) {
    setRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: decision } : req
      )
    );
  }

  return (
    <div className="page-container">
      <h2>Incoming Requests</h2>

      <div className="referral-list">
        {requests.map(req => (
          <div key={req.id} className="referral-card">
            <div className="referral-header">
              <strong>{req.patientRef}</strong>
              <span className={`status ${req.urgency.toLowerCase()}`}>
                {req.urgency}
              </span>
            </div>

            <div className="referral-meta">
              <div>Referral ID: {req.referralId}</div>

              <div className="resource-list">
                {req.resources.map(r => (
                  <span key={r} className="resource-pill">
                    {r}
                  </span>
                ))}
              </div>

              {req.status === "PENDING" ? (
                <div className="action-buttons">
                  <button
                    className="btn-accept"
                    onClick={() => handleDecision(req.id, "ACCEPTED")}
                  >
                    Accept
                  </button>
                  <button
                    className="btn-reject"
                    onClick={() => handleDecision(req.id, "REJECTED")}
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
        ))}
      </div>
    </div>
  );
}
