// src/components/SummaryCard.js
import React from "react";
import { Card } from "react-bootstrap";

function SummaryCard({ title, value, icon }) {
  return (
    <Card className="text-center shadow-sm p-3">
      <Card.Body>
        <div style={{ fontSize: "2rem" }}>{icon}</div>
        <Card.Title>{title}</Card.Title>
        <Card.Text className="fs-4 fw-bold">{value}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default SummaryCard;
