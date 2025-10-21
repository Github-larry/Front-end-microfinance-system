import React from "react";
import ClientCard from "./ClientCard";

function ClientList({ clients }) {
  return (
    <div className="client-list">
      <h2>Client Records</h2>
      {clients.length === 0 ? (
        <p>No clients yet. Add one using the form.</p>
      ) : (
        clients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))
      )}
    </div>
  );
}

export default ClientList;
