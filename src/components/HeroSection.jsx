// components/HeroSection.js
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

function HeroSection() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #007bff, #6610f2)",
        color: "white",
      }}
    >
      <motion.h1
        className="display-4 fw-bold mb-3"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Welcome to MicroFinance System 
      </motion.h1>

      <motion.p
        className="lead mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Manage clients, approve loans, and monitor financial activity seamlessly.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Link to="/dashboard" className="btn btn-light btn-lg mx-2">
          Go to Dashboard
        </Link>
        <Link to="/add-client" className="btn btn-outline-light btn-lg mx-2">
          Add New Client
        </Link>
      </motion.div>
    </div>
  );
}

export default HeroSection;
