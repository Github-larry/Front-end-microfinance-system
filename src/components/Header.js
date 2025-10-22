import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any saved user session later (for now just redirect)
    navigate("/login");
  };

  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4 py-3 shadow-sm"
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
      }}
    >
      {/* 🧭 Left: Page Title */}
      <h4 className="fw-bold text-secondary m-0">Dashboard Overview</h4>

      {/* 🔔 Right: Icons + Profile */}
      <div className="d-flex align-items-center gap-4 position-relative">
        <i className="bi bi-bell fs-5 text-secondary" style={{ cursor: "pointer" }}></i>
        <i className="bi bi-gear fs-5 text-secondary" style={{ cursor: "pointer" }}></i>

        {/* 👤 Profile Image */}
        <div
          className="d-flex align-items-center"
          style={{ cursor: "pointer" }}
          onClick={() => setOpen(!open)}
        >
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="rounded-circle me-2"
            width="40"
            height="40"
          />
          <span className="fw-semibold text-secondary">Admin</span>
          <i className="bi bi-caret-down-fill ms-1"></i>
        </div>

        {/* 🔽 Dropdown Menu */}
        {open && (
          <div
            className="position-absolute end-0 mt-5 py-2 shadow rounded bg-white"
            style={{ width: "160px", zIndex: 100 }}
          >
            <button
              className="dropdown-item text-start px-3 py-2 w-100 border-0 bg-transparent"
              onClick={() => navigate("/profile")}
            >
              <i className="bi bi-person me-2"></i> Profile
            </button>
            <button
              className="dropdown-item text-start px-3 py-2 w-100 border-0 bg-transparent"
              onClick={() => navigate("/settings")}
            >
              <i className="bi bi-gear me-2"></i> Settings
            </button>
            <hr className="my-1" />
            <button
              className="dropdown-item text-start px-3 py-2 w-100 border-0 text-danger bg-transparent"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right me-2"></i> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Header;


