import React, { useEffect, useState } from "react";
import { Table, Button, Spinner, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function ClientList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch clients from backend
  useEffect(() => {
    fetch("http://localhost:3000/clients")
      .then((res) => res.json())
      .then((data) => {
        setClients(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching clients:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading clients...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <Card className="shadow-sm p-3 mb-4 bg-white rounded">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="fw-bold text-primary">Registered Clients</h3>
          <Link to="/add">
            <Button variant="success">+ Add New Client</Button>
          </Link>
        </div>

        {clients.length === 0 ? (
          <p className="text-center text-muted">No clients found. Please add one.</p>
        ) : (
          <Table striped bordered hover responsive className="align-middle">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Loan Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client, index) => (
                <tr key={client.id}>
                  <td>{index + 1}</td>
                  <td>{client.name}</td>
                  <td>{client.email}</td>
                  <td>{client.phone}</td>
                  <td>
                    {client.loanStatus ? (
                      <span className="badge bg-success">Active</span>
                    ) : (
                      <span className="badge bg-secondary">None</span>
                    )}
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-primary"
                      className="me-2"
                    >
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-warning"
                      className="me-2"
                    >
                      Edit
                    </Button>
                    <Button size="sm" variant="outline-danger">
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  );
}

export default ClientList;
