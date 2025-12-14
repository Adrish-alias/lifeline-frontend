import { useParams, useNavigate } from "react-router-dom";

const fakeReferral = {
  id: "REF101",
  patientRef: "P-77821",
  resources: ["ICU", "VENTILATOR"],
  urgency: "HIGH",
  status: "PENDING",
  note: "Patient in critical condition, needs immediate ICU support",
  createdAt: "2025-01-11T10:30:00Z"
};

export default function ReferralDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Later: fetch referral by id
  const ref = fakeReferral;

  return (
    <div className="page-container">
      <h2>Referral Details</h2>

      <div className="referral-card">
        <div className="referral-header">
          <strong>{ref.patientRef}</strong>
          <span className={`status ${ref.urgency.toLowerCase()}`}>
            {ref.urgency}
          </span>
        </div>

        <div className="referral-meta">
          <div><strong>Referral ID:</strong> {id}</div>

          <div style={{ marginTop: "10px" }}>
            <strong>Required Resources:</strong>
            <div className="resource-list">
              {ref.resources.map(r => (
                <span key={r} className="resource-pill">
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "10px" }}>
            <strong>Notes:</strong>
            <div>{ref.note || "—"}</div>
          </div>

          <div style={{ marginTop: "10px", fontSize: "13px", color: "#666" }}>
            Created at: {new Date(ref.createdAt).toLocaleString()}
          </div>
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate(`/referral/${id}/search`)}>
          Find Hospital
        </button>
      </div>
    </div>
  );
}
