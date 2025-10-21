import React from "react";
import ClientCard from "./ClientCard";

function ClientList({ clients }) {
  return (
    <div>
      <h2>All Clients</h2>
      <div>
        {clients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>
    </div>
  );
}

export default ClientList;
