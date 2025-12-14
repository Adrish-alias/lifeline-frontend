import { apiRequest } from "./api";

// POST /referrals
export function createReferral(data) {
  // mocked for now
  return Promise.resolve({
    id: "REF-MOCK-1",
    ...data,
    status: "PENDING",
    assignedHospital: null,
    createdAt: new Date().toISOString()
  });

  // Later:
  // return apiRequest("/referrals", {
  //   method: "POST",
  //   body: JSON.stringify(data)
  // });
}

// GET /referrals/mine
export function getMyReferrals() {
  // mocked for now
  return Promise.resolve([
    {
      id: "REF001",
      patientRef: "P-12345",
      resources: ["ICU", "VENTILATOR"],
      urgency: "HIGH",
      status: "PENDING",
      assignedHospital: null,
      createdAt: "2025-01-10T14:30:00Z"
    },
    {
      id: "REF002",
      patientRef: "P-54321",
      resources: ["VENTILATOR"],
      urgency: "MEDIUM",
      status: "CONFIRMED",
      assignedHospital: "City Hospital",
      createdAt: "2025-01-09T11:10:00Z"
    }
  ]);

  // Later:
  // return apiRequest("/referrals/mine");
}
