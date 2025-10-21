import React, { useState } from "react";
import { Form, Button, Container } from "react-bootstrap";

function ClientForm({ addClient }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    loanAmount: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    addClient(formData);
    setFormData({ name: "", email: "", loanAmount: "" });
  }

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Add New Client</h2>
      <Form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
        <Form.Group className="mb-3">
          <Form.Label>Client Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter client name"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter client email"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Loan Amount ($)</Form.Label>
          <Form.Control
            type="number"
            name="loanAmount"
            value={formData.loanAmount}
            onChange={handleChange}
            placeholder="Enter loan amount"
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100">
          Add Client
        </Button>
      </Form>
    </Container>
  );
}

export default ClientForm;
