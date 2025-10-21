import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";
import About from "./components/About";

function App() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/clients")
      .then((res) => res.json())
      .then((data) => setClients(data));
  }, []);

  function addClient(newClient) {
    setClients([...clients, newClient]);
  }

  return (
    <Router>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<h2>Welcome to the Micro-Finance System</h2>} />
          <Route path="/clients" element={<ClientList clients={clients} />} />
          <Route path="/add-client" element={<ClientForm onAddClient={addClient} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

