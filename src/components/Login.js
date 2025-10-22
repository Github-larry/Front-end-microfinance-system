// src/components/Login.js
import React, { useState } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Dummy users for now (later we’ll get them from db.json)
  const users = [
    { email: "admin@microfinance.com", password: "admin123", role: "admin" },
    { email: "officer@microfinance.com", password: "officer123", role: "officer" },
    { email: "client@microfinance.com", password: "client123", role: "client" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      // Navigate to different pages depending on role
      if (foundUser.role === "admin") navigate("/");
      if (foundUser.role === "officer") navigate("/clients");
      if (foundUser.role === "client") navigate("/my-loans");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
    >
      <Card className="p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">MicroFinance Login</h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Login
          </Button>
        </Form>
      </Card>
    </div>
  );
}

export default Login;


// admin@microfinance.com / admin123

// officer@microfinance.com / officer123

// client@microfinance.com / client123