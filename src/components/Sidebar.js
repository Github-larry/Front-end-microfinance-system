import React from "react";
import { NavLink } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Sidebar() {
  const menuItems = [
    { path: "/", name: "Dashboard", icon: "bi-speedometer2" },
    { path: "/clients", name: "Clients", icon: "bi-people" },
    { path: "/add", name: "Add Client", icon: "bi-person-plus" },
    { path: "/login", name: "Logout", icon: "bi-box-arrow-right" },
  ];

  return (
    <div
      className="d-flex flex-column p-3 text-white shadow-sm"
      style={{
        width: "250px",
        backgroundColor: "#003366",
        minHeight: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      {/* 🏦 Brand Name */}
      <div className="fs-4 fw-bold mb-4 text-center text-uppercase">
        Micro<span style={{ color: "#00b4d8" }}>Finance</span>
      </div>

      {/* 🔗 Menu Links */}
      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map((item, index) => (
          <li key={index} className="nav-item">
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `nav-link d-flex align-items-center text-white mb-2 ${
                  isActive ? "active" : ""
                }`
              }
              style={{
                backgroundColor: "transparent",
                borderRadius: "10px",
                padding: "10px 15px",
                transition: "all 0.3s ease",
              }}
            >
              <i className={`${item.icon} me-2 fs-5`}></i>
              <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      {/* ⚙️ Footer */}
      <div className="mt-auto text-center small text-secondary">
        <hr className="border-secondary" />
        © 2025 MicroFinance
      </div>
    </div>
  );
}

export default Sidebar;
