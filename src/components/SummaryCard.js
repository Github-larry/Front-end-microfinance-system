import React from "react";

function SummaryCard({ title, value, icon, color }) {
  return (
    <div
      className="card shadow-sm border-0 rounded-3"
      style={{ minWidth: "250px", backgroundColor: "#fff" }}
    >
      <div className="card-body d-flex align-items-center justify-content-between">
        <div>
          <h6 className="card-title text-muted mb-2">{title}</h6>
          <h3 className="fw-bold text-dark">{value}</h3>
        </div>
        <div
          className="rounded-circle d-flex align-items-center justify-content-center"
          style={{
            width: "50px",
            height: "50px",
            backgroundColor: color || "#e9f2ff",
          }}
        >
          <i className={`bi ${icon} fs-4 text-primary`}></i>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;

