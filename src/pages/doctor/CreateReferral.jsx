import { useState } from "react";
import { apiRequest } from "../../services/api";

export default function CreateReferral() {
  const [form, setForm] = useState({
    patientRef: "",
    resources: [],
    urgency: "HIGH",
    note: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function toggleResource(resource) {
    setForm(prev => ({
      ...prev,
      resources: prev.resources.includes(resource)
        ? prev.resources.filter(r => r !== resource)
        : [...prev.resources, resource]
    }));
  }

async function handleSubmit(e) {
  e.preventDefault();

  if (form.resources.length === 0) {
    alert("Select at least one required resource");
    return;
  }

  try {
    await apiRequest("/referrals", {
      method: "POST",
      body: JSON.stringify(form)
    });

    alert("Referral created successfully");

    setForm({
      patientRef: "",
      resources: [],
      urgency: "HIGH",
      note: ""
    });
  } catch (err) {
    alert(err.message || "Failed to create referral");
  }
}



  return (
    <div className="page-container">
      <h2>Create Referral</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Patient Reference ID</label>
          <input
            name="patientRef"
            value={form.patientRef}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Required Resources</label>
          <div style={{ display: "flex", gap: "16px" }}>
            {["ICU", "VENTILATOR", "OXYGEN"].map(res => (
              <label
                key={res}
                style={{ display: "flex", gap: "6px", alignItems: "center" }}
              >
                <input
                  type="checkbox"
                  checked={form.resources.includes(res)}
                  onChange={() => toggleResource(res)}
                />
                {res}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Urgency</label>
          <select
            name="urgency"
            value={form.urgency}
            onChange={handleChange}
          >
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>

        <div className="form-group">
          <label>Notes (optional)</label>
          <textarea
            name="note"
            rows="4"
            value={form.note}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Create Referral</button>
      </form>
    </div>
  );
}
