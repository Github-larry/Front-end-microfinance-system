import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "#0d6efd", padding: "10px" }}>
      <Link to="/" style={{ color: "white", margin: "10px" }}>Home</Link>
      <Link to="/clients" style={{ color: "white", margin: "10px" }}>Clients</Link>
      <Link to="/add-client" style={{ color: "white", margin: "10px" }}>Add Client</Link>
      <Link to="/about" style={{ color: "white", margin: "10px" }}>About</Link>
    </nav>
  );
}

export default Navbar;
