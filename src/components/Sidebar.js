// src/components/Sidebar.js
import React from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="d-flex flex-column bg-dark text-light vh-100 p-3"
      style={{ width: "240px", position: "fixed", top: 0, left: 0 }}
    >
      <h4 className="text-center mb-4">💰 MicroFinance Pro</h4>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/" className="text-light mb-2">🏠 Dashboard</Nav.Link>
        <Nav.Link as={Link} to="/clients" className="text-light mb-2">👥 Clients</Nav.Link>
        <Nav.Link as={Link} to="/loans" className="text-light mb-2">💳 Loans</Nav.Link>
        <Nav.Link as={Link} to="/reports" className="text-light mb-2">📊 Reports</Nav.Link>
        <Nav.Link as={Link} to="/settings" className="text-light mb-2">⚙️ Settings</Nav.Link>
      </Nav>
      <div className="mt-auto text-center small text-muted">
        © 2025 MicroFinance Pro
      </div>
    </div>
  );
}

export default Sidebar;
