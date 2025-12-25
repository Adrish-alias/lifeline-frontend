import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../../services/api";

export default function HospitalSearch() {
  const { id } = useParams(); // referral id
  const navigate = useNavigate();

  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔹 Fetch referral details + hospitals
  useEffect(() => {
    async function fetchHospitals() {
      try {
        const referral = await apiRequest(`/referrals/${id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        const resources = referral.resources.join(",");

        const hospitals = await apiRequest(
          `/hospitals/search?resources=${resources}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );

        setHospitals(hospitals);
      } catch (err) {
        setError(err.message || "Failed to load hospitals");
      } finally {
        setLoading(false);
      }
    }

    fetchHospitals();
  }, [id]);

  // 🔹 Request hospital
  const handleRequest = async (hospitalId) => {
    try {
      await apiRequest(`/referrals/${id}/request`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ hospitalId })
      });

      setSuccess("Referral request sent successfully!");

      // Redirect after short delay
      setTimeout(() => {
        navigate("/referral");
      }, 1200);
    } catch (err) {
      alert(err.message || "Failed to request hospital");
    }
  };

  if (loading) return <p>Loading hospitals...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="page-container">
      <h2>Hospital Search</h2>

      {success && (
        <div className="success-box">
          {success}
        </div>
      )}

      {hospitals.length === 0 ? (
        <p>No hospitals available for required resources.</p>
      ) : (
        hospitals.map((hospital) => (
          <div key={hospital._id} className="hospital-card">
            <div className="hospital-header">
              <div className="hospital-name">{hospital.name}</div>
            </div>

            <div className="capacity-list">
              {Object.entries(hospital.capacities).map(([key, val]) => (
                <span key={key} className="capacity-pill">
                  {key}: {val}
                </span>
              ))}
            </div>

            <div style={{ marginTop: "12px" }}>
              <button onClick={() => handleRequest(hospital._id)}>
                Request Hospital
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
