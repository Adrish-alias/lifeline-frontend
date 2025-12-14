const fakeStats = {
  referrals: {
    total: 128,
    accepted: 72,
    rejected: 19,
    pending: 37
  },
  resources: {
    ICU: { used: 82, total: 100 },
    VENTILATOR: { used: 46, total: 60 },
    OXYGEN: { used: 210, total: 300 }
  }
};

export default function Analytics() {
  const { referrals, resources } = fakeStats;

  return (
    <div className="page-container">
      <h2>Government Analytics</h2>

      {/* KPI SECTION */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div>Total Referrals</div>
          <div className="kpi-value">{referrals.total}</div>
        </div>

        <div className="kpi-card">
          <div>Accepted</div>
          <div className="kpi-value">{referrals.accepted}</div>
        </div>

        <div className="kpi-card">
          <div>Rejected</div>
          <div className="kpi-value">{referrals.rejected}</div>
        </div>

        <div className="kpi-card">
          <div>Pending</div>
          <div className="kpi-value">{referrals.pending}</div>
        </div>
      </div>

      {/* RESOURCE PRESSURE */}
      <h3 style={{ marginTop: "30px" }}>Resource Utilization</h3>

      {Object.entries(resources).map(([res, data]) => {
        const percent = Math.round((data.used / data.total) * 100);

        return (
          <div key={res} className="progress-container">
            <div style={{ marginBottom: "6px" }}>
              {res}: {data.used}/{data.total} ({percent}%)
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
