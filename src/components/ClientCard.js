import React from "react";

function ClientCard({ client }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "10px",
      margin: "10px",
      boxShadow: "2px 2px 6px rgba(0,0,0,0.1)"
    }}>
      <h3>{client.name}</h3>
      <p>Email: {client.email}</p>
      <p>Loan Amount: ${client.loanAmount}</p>
      <p>Status: {client.status}</p>
    </div>
  );
}

export default ClientCard;
