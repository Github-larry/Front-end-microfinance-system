import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LoanApproval from "./components/LoanApproval";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [clients, setClients] = useState([]);

  // Fetch clients from backend
  useEffect(() => {
    fetch("http://localhost:3001/clients")
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch((err) => console.error("Error loading clients:", err));
  }, []);

  // Add new client
  function addClient(newClient) {
    setClients([...clients, newClient]);
  }

  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          {/* Landing page (Hero section) */}
          <Route path="/" element={<Hero />} />

          {/* Dashboard & internal routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/clients" element={<ClientList clients={clients} />} />
          <Route path="/add" element={<ClientForm addClient={addClient} />} />

          {/* New loan approval feature */}
          <Route path="/loan-approval" element={<LoanApproval />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;



