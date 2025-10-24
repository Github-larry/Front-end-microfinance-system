// components/LoanApproval.js
import React, { useState } from "react";
import { Card, Button, Table } from "react-bootstrap";

function LoanApproval() {
  const [loans, setLoans] = useState([
    { id: 1, name: "Evelyn Cheptoo", amount: 1200, status: "Pending" },
    { id: 2, name: "Domnic Solanke", amount: 850, status: "Pending" },
    { id: 3, name: "Brian Otieno", amount: 500, status: "Approved" },
  ]);

  const handleApprove = (id) => {
    setLoans(
      loans.map((loan) =>
        loan.id === id ? { ...loan, status: "Approved" } : loan
      )
    );
  };

  return (
    <div className="container my-5">
      <Card className="shadow-sm border-0">
        <Card.Body>
          <h3 className="mb-4 fw-semibold text-secondary">Loan Approvals</h3>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Client Name</th>
                <th>Loan Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan.id}>
                  <td>{loan.name}</td>
                  <td>${loan.amount}</td>
                  <td>{loan.status}</td>
                  <td>
                    {loan.status === "Pending" ? (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleApprove(loan.id)}
                      >
                        Approve
                      </Button>
                    ) : (
                      <Button variant="secondary" size="sm" disabled>
                        Approved
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}

export default LoanApproval;
