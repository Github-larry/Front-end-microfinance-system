import React, { useState } from "react";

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
    // Send the data to parent (App)
    addClient(formData);

    // Clear form
    setFormData({ name: "", email: "", loanAmount: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="client-form">
      <h2>Add New Client</h2>

      <input
        type="text"
        name="name"
        placeholder="Client Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Client Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="loanAmount"
        placeholder="Loan Amount"
        value={formData.loanAmount}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Client</button>
    </form>
  );
}

export default ClientForm;
