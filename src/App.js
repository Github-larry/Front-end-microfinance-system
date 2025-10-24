
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Dashboard from "./components/Dashboard";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";
import LoanApproval from "./components/LoanApproval";

function App() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/clients")
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch((err) => console.error("Error loading clients:", err));
  }, []);

  function addClient(newClient) {
    setClients([...clients, newClient]);
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<ClientList clients={clients} />} />
        <Route path="/add-client" element={<ClientForm addClient={addClient} />} />
        <Route path="/loan-approval" element={<LoanApproval />} />
      </Routes>
    </Router>
  );
}

export default App;
