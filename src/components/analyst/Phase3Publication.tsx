import React from "react";

const Phase3Publication: React.FC = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2 style={{ marginBottom: "2rem" }}>Phase 3 Publication</h2>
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
          <li>Review the readiness of phase 3 workbook</li>
          <li>View and download the phase 3 workbook</li>
          <li>Publish or re-publish the phase 3 workbook</li>          
        </ul>
        <p style={{ marginTop: "2rem", fontWeight: "normal", textAlign: "center" }}>
          This feature is under construction.
        </p>
      </div>
    </div>
  );
};

export default Phase3Publication;
