import React from "react";

const Phase2Report: React.FC = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2 style={{ marginBottom: "2rem" }}>Phase 2 Report</h2>
      <div
        style={{
          margin: "0 auto",
          width: "50%",
          textAlign: "left",
          fontWeight: "bold"
        }}
      >
        <span>Analyst can use this section to:</span>
        <ul style={{ marginTop: "1rem" }}>
          <li>Review the readiness of phase 2 report</li>
          <li>Create or re-create the phase 2 report</li>
          <li>View and download the phase 2 report</li>
        </ul>
      </div>
    </div>
  );
};

export default Phase2Report;
