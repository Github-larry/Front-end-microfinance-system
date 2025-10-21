import React from "react";

function ClientCard({ client }) {
  return (
    <div className="client-card">
      <h3>{client.name}</h3>
      <p>Email: {client.email}</p>
      <p>Loan Amount: ${client.loanAmount}</p>
    </div>
  );
}

export default ClientCard;
