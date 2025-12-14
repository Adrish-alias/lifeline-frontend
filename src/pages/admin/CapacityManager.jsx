import { useState } from "react";

const initialCapacity = {
  ICU: { total: 10, available: 3 },
  VENTILATOR: { total: 5, available: 1 },
  OXYGEN: { total: 20, available: 12 }
};

export default function CapacityManager() {
  const [capacity, setCapacity] = useState(initialCapacity);

  const handleChange = (resource, value) => {
    const numericValue = Number(value);

    setCapacity(prev => ({
      ...prev,
      [resource]: {
        ...prev[resource],
        available: numericValue
      }
    }));
  };

  return (
    <div className="page-container">
      <h2>Capacity Manager</h2>

      {/* simple wrapper to avoid layout issues */}
      <div>
        <table className="capacity-table">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Total</th>
              <th>Available</th>
            </tr>
          </thead>

          <tbody>
            {Object.entries(capacity).map(([resource, data]) => (
              <tr key={resource}>
                <td>{resource}</td>
                <td>{data.total}</td>
                <td>
                  <input
                    type="number"
                    min={0}
                    max={data.total}
                    value={data.available}
                    className="capacity-input"
                    onChange={e =>
                      handleChange(resource, e.target.value)
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button>Save Changes</button>
      </div>
    </div>
  );
}
