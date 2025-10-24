// src/components/NewLoanForm.js
import React, { useState } from "react";

function NewLoanForm({ onCreated }) {
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!clientName.trim() || !amount.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const newLoan = {
      clientName,
      amount: Number(amount),
      status: "Pending",
      appliedAt: new Date().toISOString().slice(0, 10),
    };

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/loans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLoan),
      });

      if (!res.ok) throw new Error("Failed to create loan");
      const data = await res.json();

      if (onCreated) onCreated(data); // refresh loans in Dashboard
      setClientName("");
      setAmount("");
    } catch (err) {
      console.error(err);
      alert("Error creating loan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-4 shadow-sm mb-4">
      <h4 className="text-primary mb-3">Create New Loan Request</h4>
      <form onSubmit={handleSubmit} className="row g-3 align-items-end">
        <div className="col-md-5">
          <label className="form-label">Client Name</label>
          <input
            type="text"
            className="form-control"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="e.g. John Doe"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Loan Amount (Ksh)</label>
          <input
            type="number"
            className="form-control"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 5000"
          />
        </div>
        <div className="col-md-3">
          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NewLoanForm;

