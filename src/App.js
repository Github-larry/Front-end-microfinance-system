import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  const [clients, setClients] = useState([]);

  // 🎯 GET request: Fetch clients from JSON Server
  useEffect(() => {
    fetch("http://localhost:3001/clients")
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch((error) => console.error("Error fetching clients:", error));
  }, []);

  // 🎯 Function to add a new client (called from ClientForm)
  function addClient(newClient) {
    fetch("http://localhost:3001/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newClient),
    })
      .then((res) => res.json())
      .then((data) => setClients([...clients, data])); // update state immediately
  }

  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route
            path="/"
            element={<ClientList clients={clients} />}
          />
          <Route
            path="/add"
            element={<ClientForm addClient={addClient} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

