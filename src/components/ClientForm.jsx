import React, { useState } from "react";

function ClientForm({ addClient }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    loanAmount: "",
    loanTerm: ""
  });

  // Handle changes in input fields
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    // ✅ Create config for POST request
    const config = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        status: "active",
        balance: formData.loanAmount
      })
    };

    // ✅ Send data to backend
    fetch("http://localhost:3001/clients", config)
      .then((res) => res.json())
      .then((newClient) => {
        addClient(newClient); // update app state
        setFormData({
          name: "",
          email: "",
          phone: "",
          address: "",
          loanAmount: "",
          loanTerm: ""
        }); // clear form
        alert("✅ Client registered successfully!");
      })
      .catch((err) => console.error("Error adding client:", err));
  }

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-3">Register New Client</h3>
      <form className="card p-4 shadow-lg" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter client's full name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
            placeholder="client@email.com"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="form-control"
            placeholder="+2547..."
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="form-control"
            placeholder="City, Country"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Loan Amount (KES)</label>
          <input
            type="number"
            name="loanAmount"
            value={formData.loanAmount}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Loan Term (Months)</label>
          <input
            type="number"
            name="loanTerm"
            value={formData.loanTerm}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Register Client
        </button>
      </form>
    </div>
  );
}

export default ClientForm;
