import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-5 p-5 bg-light rounded shadow">
      <h1 className="display-5 fw-bold text-primary">Welcome to MicroFinance Pro</h1>
      <p className="lead text-muted">
        Manage clients, disbursements, arrears, and approvals—all in one secure dashboard.
      </p>

      <div className="mt-4">
        <button
          className="btn btn-primary btn-lg me-3"
          onClick={() => navigate("/dashboard")}
        >
          Go to Dashboard
        </button>
        <button
          className="btn btn-outline-secondary btn-lg"
          onClick={() => navigate("/clients")}
        >
          View Clients
        </button>
      </div>

      <footer className="mt-5 text-muted small">
        © {new Date().getFullYear()} MicroFinance System — All Rights Reserved
      </footer>
    </div>
  );
}

export default Hero;
