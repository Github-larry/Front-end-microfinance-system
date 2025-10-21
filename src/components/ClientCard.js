import React from "react";
import { Card } from "react-bootstrap";

function ClientCard({ client }) {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>{client.name}</Card.Title>
        <Card.Text>Email: {client.email}</Card.Text>
        <Card.Text>Loan Amount: ${client.loanAmount}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ClientCard;

