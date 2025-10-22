import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clients" element={<ClientList />} />
        <Route path="/add" element={<ClientForm />} />
      </Routes>
    </Router>
  );
}

export default App;
