import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../services/api";

// urgency priority
const urgencyOrder = {
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3
};

const TABS = ["PENDING", "REQUESTED", "ACCEPTED", "REJECTED"];

export default function ReferralQueue() {
  const navigate = useNavigate();

  const [queue, setQueue] = useState([]);
  const [activeTab, setActiveTab] = useState("PENDING");
  const [selectedReferral, setSelectedReferral] = useState(null);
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

  const filteredQueue = queue
    .filter(ref => ref.status === activeTab)
    .sort((a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]);

  const closeModal = () => setSelectedReferral(null);

  const handleRequestHospital = (referralId) => {
    navigate(`/referral/${referralId}/search`);
  };

  if (loading) return <p>Loading referrals...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="page-container">
      <h2>Referral Queue</h2>

      {/* TABS */}
      <div className="referral-tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* LIST */}
      {filteredQueue.length === 0 ? (
        <p>No referrals in this category</p>
      ) : (
        <div className="referral-list">
          {filteredQueue.map(ref => (
            <div
              key={ref._id}
              className="referral-card"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedReferral(ref)}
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

      {/* ================= MODAL ================= */}
      {selectedReferral && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Referral Details</h3>

            <p><strong>Patient Ref:</strong> {selectedReferral.patientRef}</p>
            <p><strong>Status:</strong> {selectedReferral.status}</p>
            <p><strong>Urgency:</strong> {selectedReferral.urgency}</p>

            <div style={{ marginTop: "10px" }}>
              <strong>Resources:</strong>
              <div className="resource-list">
                {selectedReferral.resources.map(r => (
                  <span key={r} className="resource-pill">
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {selectedReferral.rejectedBy?.length > 0 && (
              <div style={{ marginTop: "10px", color: "#b00020" }}>
                <strong>Rejected By:</strong>
                <ul>
                  {selectedReferral.rejectedBy.map(h => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ marginTop: "15px" }}>
              {selectedReferral.status === "PENDING" && (
                <button
                  onClick={() =>
                    handleRequestHospital(selectedReferral._id)
                  }
                >
                  Search Hospital
                </button>
              )}

              {selectedReferral.status === "REJECTED" && (
                <button
                  onClick={() =>
                    handleRequestHospital(selectedReferral._id)
                  }
                >
                  Retry Referral
                </button>
              )}

              <button
                style={{ marginLeft: "10px" }}
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
