import React from "react";
import ClientCard from "./ClientCard";
import { Container } from "react-bootstrap";

function ClientList({ clients }) {
  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Client Records</h2>
      {clients.length === 0 ? (
        <p className="text-center text-muted">No clients yet. Add one using the form.</p>
      ) : (
        clients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))
      )}
    </Container>
  );
}

export default ClientList;
