import { useParams } from "react-router-dom";

const requiredResources = ["ICU", "VENTILATOR"];

const fakeHospitals = [
  {
    id: "HOSP001",
    name: "City Hospital",
    distanceKm: 4.2,
    capacity: {
      ICU: 2,
      VENTILATOR: 1,
      OXYGEN: 10
    }
  },
  {
    id: "HOSP002",
    name: "Green Valley Hospital",
    distanceKm: 7.8,
    capacity: {
      ICU: 0,
      VENTILATOR: 2,
      OXYGEN: 4
    }
  },
  {
    id: "HOSP003",
    name: "Metro Care Center",
    distanceKm: 3.1,
    capacity: {
      ICU: 1,
      VENTILATOR: 0,
      OXYGEN: 6
    }
  }
];

export default function HospitalSearch() {
  const { id } = useParams(); // referral id

  const eligibleHospitals = fakeHospitals.filter(hospital =>
    requiredResources.every(
      res => hospital.capacity[res] && hospital.capacity[res] > 0
    )
  );

  return (
    <div className="page-container">
      <h2>Hospital Search</h2>

      <div style={{ marginBottom: "20px" }}>
        <strong>Referral ID:</strong> {id}<br />
        <strong>Required Resources:</strong>{" "}
        {requiredResources.join(", ")}
      </div>

      {eligibleHospitals.length === 0 ? (
        <p>No hospitals currently meet all requirements.</p>
      ) : (
        eligibleHospitals.map(hospital => (
          <div key={hospital.id} className="hospital-card">
            <div className="hospital-header">
              <div className="hospital-name">{hospital.name}</div>
              <div className="distance">
                {hospital.distanceKm} km away
              </div>
            </div>

            <div className="capacity-list">
              {requiredResources.map(res => (
                <span key={res} className="capacity-pill">
                  {res}: {hospital.capacity[res]}
                </span>
              ))}
            </div>

            <div style={{ marginTop: "12px" }}>
              <button>Select Hospital</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
